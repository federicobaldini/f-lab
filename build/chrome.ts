/**
 * Minimal client for the Chrome DevTools Protocol, used to print the figures of the book.
 * It drives an installed Chrome or Chromium, so the project needs no browser-automation package.
 */
import { spawn } from 'node:child_process'
import { accessSync, constants, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'

const APPS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
]
const COMMANDS = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']

const runnable = (path: string) => {
  try {
    accessSync(path, constants.X_OK)
    return true
  } catch {
    return false
  }
}

/** Path of a command found on PATH. */
export function which(command: string): string | null {
  const names = process.platform === 'win32' ? [`${command}.exe`, command] : [command]
  for (const dir of (process.env.PATH ?? '').split(delimiter))
    for (const name of names) if (dir && runnable(join(dir, name))) return join(dir, name)
  return null
}

/** The browser to use: CHROME_PATH, or a usual install location. */
export function findChrome(): string | null {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  return APPS.find(runnable) ?? COMMANDS.map(which).find((p) => p !== null) ?? null
}

/** The browser went away in the middle of the work: worth another try. */
export class ChromeClosedError extends Error {}

type Send = <T>(method: string, params?: Record<string, unknown>) => Promise<T>

export interface ChromePage {
  send: Send
  /** Value of a JavaScript expression in the page (promises are awaited). */
  evaluate: <T>(expression: string) => Promise<T>
}

/** Open `url` in a headless browser, run `use`, then close the browser and delete its profile. */
export async function withPage<T>(chrome: string, url: string, use: (page: ChromePage) => Promise<T>): Promise<T> {
  const profile = mkdtempSync(join(tmpdir(), 'f-lab-chrome-'))
  const child = spawn(
    chrome,
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  const exited = new Promise<void>((resolve) => child.once('close', () => resolve()))
  let socket: WebSocket | undefined
  try {
    const endpoint = await new Promise<string>((resolve, reject) => {
      let log = ''
      const timer = setTimeout(() => reject(new Error(`Chrome did not start: ${log}`)), 30_000)
      const fail = (message: string) => {
        clearTimeout(timer)
        reject(new Error(message))
      }
      child.once('error', (e) => fail(`cannot run ${chrome}: ${e.message}`))
      child.once('close', () => fail(`Chrome stopped at start: ${log}`))
      child.stderr.on('data', (chunk: Buffer) => {
        log = (log + chunk.toString()).slice(-4000)
        const match = /DevTools listening on (ws:\S+)/.exec(log)
        if (!match) return
        clearTimeout(timer)
        resolve(match[1]!)
      })
    })

    const ws = (socket = new WebSocket(endpoint))
    await new Promise<void>((resolve, reject) => {
      ws.onopen = () => resolve()
      ws.onerror = () => reject(new Error('cannot connect to Chrome'))
    })
    const pending = new Map<number, { resolve: (v: never) => void; reject: (e: Error) => void }>()
    ws.onmessage = (event) => {
      const message = JSON.parse(String(event.data)) as { id?: number; result?: never; error?: { message: string } }
      const call = message.id === undefined ? undefined : pending.get(message.id)
      if (!call) return
      pending.delete(message.id!)
      if (message.error) call.reject(new Error(message.error.message))
      else call.resolve(message.result!)
    }
    ws.onclose = (event) => {
      const status = child.exitCode ?? child.signalCode ?? 'still running'
      const reason = `the connection to Chrome closed (code ${event.code} ${event.reason}; process: ${status})`
      for (const call of pending.values()) call.reject(new ChromeClosedError(reason))
      pending.clear()
    }
    let id = 0
    const command = <R>(method: string, params: Record<string, unknown> = {}, sessionId?: string) =>
      new Promise<R>((resolve, reject) => {
        pending.set(++id, { resolve, reject })
        ws.send(JSON.stringify({ id, method, params, sessionId }))
      })

    const { targetId } = await command<{ targetId: string }>('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await command<{ sessionId: string }>('Target.attachToTarget', { targetId, flatten: true })
    const send: Send = (method, params) => command(method, params, sessionId)
    const evaluate = async <R>(expression: string) => {
      const r = await send<{ result: { value: R }; exceptionDetails?: { text: string; exception?: { description?: string } } }>('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      })
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
      return r.result.value
    }
    // Twice the pixels, so that canvases stay sharp on paper.
    await send('Emulation.setDeviceMetricsOverride', { width: 1000, height: 1200, deviceScaleFactor: 2, mobile: false })
    await send('Page.navigate', { url })
    return await use({ send, evaluate })
  } finally {
    socket?.close()
    child.kill()
    await exited
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
}
