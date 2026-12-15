import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
    {
      path: '/graph',
      component: () => import('./graph/GraphShell.vue'),
      children: [
        { path: '', name: 'graph', component: () => import('./pages/GraphPage.vue') },
        { path: 'subjects', name: 'graph-subjects', component: () => import('./pages/SubjectMapPage.vue') },
      ],
    },
    { path: '/index', name: 'index', component: () => import('./pages/IndexPage.vue') },
    { path: '/book', name: 'book', component: () => import('./pages/BookPage.vue') },
    // Print sheet for the figures of the book, opened in a hidden frame (src/book/figures.ts).
    { path: '/book/figures', component: () => import('./pages/BookFiguresPage.vue') },
    { path: '/notes', name: 'notes', component: () => import('./pages/NotesPage.vue') },
    { path: '/:domain/:subject', name: 'subject', component: () => import('./pages/SubjectPage.vue'), props: true },
    { path: '/:domain/:subject/:topic', name: 'module', component: () => import('./pages/ModulePage.vue'), props: true },
    { path: '/:rest(.*)*', name: 'not-found', component: () => import('./pages/NotFoundPage.vue') },
  ],
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

/** Route location of a module or subject id ("math/complex-analysis[/topic]"). */
export const linkTo = (id: string) => `/${id}`
