<script setup>
import ZoomFigure from './components/ZoomFigure.vue'
import DarbouxFigure from './components/DarbouxFigure.vue'
</script>

A function is differentiable at a point when its graph, **seen under a microscope, becomes a straight line**. The derivative is the slope of that line. This module makes the picture precise, proves the mean value theorems that turn local information about slopes into global information about functions, and maps the boundary of the notion. Derivatives need not be continuous, yet they cannot jump (Darboux). L'Hôpital's rule fails when its hypotheses are weakened. And there are continuous functions that are differentiable nowhere: under any microscope they stay as rough as they started.

## The derivative

::: definition
Let $f$ be defined on an open interval containing $a$. $f$ is **differentiable at** $a$ if
$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}
$$
exists in $\R$. Equivalently, $f(a+h)=f(a)+f'(a)h+o(h)$: the affine function $x\mapsto f(a)+f'(a)(x-a)$ approximates $f$ with an error that is small *compared with* $|x-a|$.
:::

<ZoomFigure />

::: lemma Carathéodory's form
$f$ is differentiable at $a$ if and only if there is a function $\varphi$, continuous at $a$, with $f(x)-f(a)=\varphi(x)(x-a)$ near $a$. Then $f'(a)=\varphi(a)$.
:::

::: proof
Set $\varphi(x)=\frac{f(x)-f(a)}{x-a}$ for $x\ne a$ and $\varphi(a)=f'(a)$. Continuity of $\varphi$ at $a$ is exactly the definition of the derivative.
:::

::: theorem Rules
Differentiability at $a$ implies continuity at $a$. Sums, products and quotients (where the denominator is nonzero) of differentiable functions are differentiable, with the usual formulas. If $f$ is differentiable at $a$ and $g$ at $f(a)$, then $(g\circ f)'(a)=g'(f(a))\,f'(a)$.
:::

::: proof
Continuity follows from $f(x)-f(a)=\varphi(x)(x-a)\to0$. For the chain rule, write $g(y)-g(f(a))=\psi(y)(y-f(a))$ with $\psi$ continuous at $f(a)$. Then
$$
g(f(x))-g(f(a))=\psi(f(x))\,\varphi(x)\,(x-a),
$$
and $\psi\circ f\cdot\varphi$ is continuous at $a$ with value $g'(f(a))f'(a)$. The naive proof, which divides by $f(x)-f(a)$, fails when $f(x)=f(a)$ for $x$ arbitrarily close to $a$. Carathéodory's form avoids the division.
:::

Since a differentiable function is continuous, discontinuous functions are not differentiable. The converse fails: $|x|$ at $0$ (a corner), $\sqrt[3]{x}$ at $0$ (a vertical tangent), and the functions in the last section, which fail everywhere.

## The mean value theorems

::: theorem Fermat
If $f$ has a local maximum or minimum at an interior point $c$ and is differentiable there, then $f'(c)=0$.
:::

::: proof
At a local maximum, $\frac{f(c+h)-f(c)}h\le0$ for small $h>0$ and $\ge0$ for small $h<0$. The limit is both $\le0$ and $\ge0$.
:::

::: theorem Rolle, Lagrange, Cauchy
Let $f,g$ be continuous on $[a,b]$ and differentiable on $(a,b)$.

1. (Rolle) If $f(a)=f(b)$, then $f'(\xi)=0$ for some $\xi\in(a,b)$.
2. (Mean value theorem) $f(b)-f(a)=f'(\xi)(b-a)$ for some $\xi\in(a,b)$.
3. (Cauchy) $\big(f(b)-f(a)\big)g'(\xi)=\big(g(b)-g(a)\big)f'(\xi)$ for some $\xi\in(a,b)$.
:::

::: proof
(1) By the extreme value theorem $f$ attains a maximum and a minimum on $[a,b]$. If both are attained at the endpoints, $f$ is constant and any $\xi$ works. Otherwise one of them is interior, and Fermat applies. (3) Apply Rolle to $h=(f(b)-f(a))g-(g(b)-g(a))f$, which satisfies $h(a)=h(b)$. (2) is (3) with $g(x)=x$.
:::

::: corollary
On an interval: $f'\equiv0$ implies $f$ is constant; $f'\ge0$ implies $f$ is increasing; $|f'|\le K$ implies $|f(x)-f(y)|\le K|x-y|$.
:::

The mean value theorem converts a *pointwise* hypothesis on $f'$ into a *global* conclusion about $f$. Every estimate in analysis that bounds a difference by a derivative goes through it, Taylor's theorem included.

::: remark
Positivity of $f'$ at a single point does *not* make $f$ increasing near that point. $f(x)=\frac x2+x^2\sin\frac1x$ (with $f(0)=0$) has $f'(0)=\frac12>0$, but $f'(x)=\frac12+2x\sin\frac1x-\cos\frac1x$ is negative at points arbitrarily close to $0$, so $f$ is monotone on no interval around $0$.
:::

## Derivatives cannot jump

$f(x)=x^2\sin(1/x)$, $f(0)=0$, is differentiable everywhere. At $0$, $|f(h)/h|\le|h|\to0$, so $f'(0)=0$. Elsewhere, $f'(x)=2x\sin\frac1x-\cos\frac1x$, which has no limit as $x\to0$. So **derivatives need not be continuous**. But they always satisfy the conclusion of the intermediate value theorem:

::: theorem Darboux
If $f$ is differentiable on $[a,b]$ (one-sided at the endpoints) and $c$ lies strictly between $f'(a)$ and $f'(b)$, then $f'(\xi)=c$ for some $\xi\in(a,b)$.
:::

::: proof
Say $f'(a)<c<f'(b)$, and let $g(x)=f(x)-cx$, so $g'(a)<0<g'(b)$. The continuous $g$ attains a minimum on $[a,b]$. It is not attained at $a$, because $g'(a)<0$ means $g(x)<g(a)$ for $x$ slightly larger than $a$, and similarly not at $b$. So the minimum is interior, and Fermat gives $g'(\xi)=0$, i.e. $f'(\xi)=c$.
:::

<DarbouxFigure />

::: corollary
A derivative has no jump discontinuities. For example, $\operatorname{sgn}x$ is not the derivative of any function on $\R$. Its discontinuities, if any, are essential, like that of $\cos(1/x)$ inside the derivative above.
:::

## L'Hôpital's rule and its hypotheses

::: theorem L'Hôpital
Let $f,g$ be differentiable on $(a,b)$ with $g'(x)\ne0$ there, and suppose $f(x),g(x)\to0$ as $x\to a^+$. If $\frac{f'(x)}{g'(x)}\to L\in[-\infty,\infty]$, then $\frac{f(x)}{g(x)}\to L$. The same holds if instead $|g(x)|\to\infty$, and also for $a=-\infty$ (or limits at $+\infty$).
:::

::: proof
For the $0/0$ case, extend $f(a)=g(a)=0$, which makes both continuous on $[a,x]$. Rolle and $g'\ne0$ give $g(x)\ne0$. Cauchy's mean value theorem gives $\xi_x\in(a,x)$ with $\frac{f(x)}{g(x)}=\frac{f'(\xi_x)}{g'(\xi_x)}$. As $x\to a^+$, $\xi_x\to a^+$, so the right side tends to $L$. The $\infty/\infty$ case uses the same theorem on $[x,y]$ with $y$ fixed and then $x\to a^+$. See Rudin, Thm. 5.13.
:::

The hypothesis $g'\ne0$ near the limit point is easy to overlook, and it is essential. Stolz's example: as $x\to\infty$, let
$$
f(x)=x+\sin x\cos x,\qquad g(x)=e^{\sin x}f(x).
$$
Then $f'(x)=2\cos^2x$ and $g'(x)=e^{\sin x}\cos x\,\big(f(x)+2\cos x\big)$. Hence
$$
\frac{f'(x)}{g'(x)}=\frac{2\cos x}{e^{\sin x}\,(f(x)+2\cos x)}\to0
$$
(cancelling $\cos x$ where it is nonzero), while $\frac{f(x)}{g(x)}=e^{-\sin x}$ oscillates between $e^{-1}$ and $e$. The rule fails because $g'$ vanishes at every zero of $\cos x$, arbitrarily far out. The tests check both formulas numerically. See Boas (1986) for a discussion of when the rule can be rescued.

## Continuous but nowhere differentiable

Weierstrass (1872) showed that $W(x)=\sum_{n\ge0}a^n\cos(b^n\pi x)$ is continuous and differentiable nowhere when $0<a<1$, $b$ is an odd integer and $ab>1+\frac32\pi$. Hardy (1916) extended this to all $0<a<1$, $b>1$ with $ab\ge1$. The proofs are delicate. The following example, due to Takagi, has a complete proof in a few lines.

::: definition Takagi's function
$T(x)=\sum_{m=0}^\infty\varphi_m(x)$, where $\varphi_m(x)=2^{-m}\operatorname{dist}(2^mx,\Z)$.
:::

Each $\varphi_m$ is a sawtooth: continuous, piecewise linear with slopes $\pm1$, with corners at the multiples of $2^{-m-1}$, and bounded by $2^{-m-1}$.

::: theorem
$T$ is continuous on $\R$ and differentiable at no point.
:::

::: proof
*Continuity.* Let $T_N=\sum_{m\le N}\varphi_m$, which is continuous. Then $|T-T_N|\le\sum_{m>N}2^{-m-1}=2^{-N-1}$ everywhere. Given $\eps$, choose $N$ with $2^{-N-1}<\eps/3$, then $\delta$ for the continuity of $T_N$ at $x$ with tolerance $\eps/3$. For $|y-x|<\delta$, $|T(y)-T(x)|\le|T(y)-T_N(y)|+|T_N(y)-T_N(x)|+|T_N(x)-T(x)|<\eps$.

*A lemma.* If $f$ is differentiable at $x$ and $u_n\le x\le v_n$ with $u_n<v_n$ and $v_n-u_n\to0$, then $\frac{f(v_n)-f(u_n)}{v_n-u_n}\to f'(x)$. Indeed, $f(v_n)-f(u_n)=f'(x)(v_n-u_n)+\eps_n(v_n-x)+\eps_n'(x-u_n)$ with $\eps_n,\eps_n'\to0$, and $\frac{v_n-x}{v_n-u_n},\frac{x-u_n}{v_n-u_n}\in[0,1]$.

*Nowhere differentiable.* Fix $x$ and let $[u_n,v_n]=[k2^{-n},(k+1)2^{-n}]$ be the dyadic intervals of level $n$ containing $x$. For $m\ge n$, $\varphi_m$ vanishes at $u_n$ and $v_n$, since $2^mu_n,2^mv_n\in\Z$. For $m<n$, $\varphi_m$ is linear on $[u_n,v_n]$ with slope $\pm1$, because its corners are at multiples of $2^{-m-1}$, a multiple of $2^{-n}$. Hence
$$
s_n:=\frac{T(v_n)-T(u_n)}{v_n-u_n}=\sum_{m<n}(\pm1),\qquad s_{n+1}-s_n=\pm1 .
$$
A sequence whose consecutive terms differ by exactly $1$ does not converge. By the lemma, $T'(x)$ does not exist.
:::

In the zoom figure, choose Takagi: the readout lists the dyadic slopes at the current scale, and they really do change by $\pm1$ at each level.

::: remark Most continuous functions are like this
In the complete metric space $C[0,1]$ with the sup norm, the functions that are differentiable at even one point form a set of first category (Banach 1931; Mazurkiewicz 1931). By the Baire category theorem (continuity module), "nowhere differentiable" is therefore the *typical* behaviour, and the smooth functions of calculus are the exception.
:::

## Exercises

::: exercise
Prove that $|\sin x-\sin y|\le|x-y|$ and $\sqrt{1+x}\le1+\frac x2$ for $x>-1$.
:::

::: solution
For the first, apply the mean value theorem with $|\cos\xi|\le1$. For the second, $g(x)=1+\frac x2-\sqrt{1+x}$ has $g(0)=0$ and $g'(x)=\frac12\big(1-\frac1{\sqrt{1+x}}\big)$, which has the sign of $x$. So $g$ has a minimum at $0$.
:::

::: exercise
Show that if $f$ is differentiable on an interval and $f'$ is bounded, then $f$ is uniformly continuous. Is the converse true?
:::

::: solution
The mean value theorem makes $f$ Lipschitz with constant $\sup|f'|$. The converse fails: $\sqrt x$ on $[0,1]$ is uniformly continuous with unbounded derivative.
:::

::: exercise
Show that $\operatorname{sgn}$ is not a derivative, and that $\mathbf 1_{[0,\infty)}$ is not either.
:::

::: solution
Both take only the values in $\{-1,0,1\}$ or $\{0,1\}$ and jump at $0$. By Darboux, a derivative taking the values $0$ and $1$ on an interval also takes the value $\frac12$ there.
:::

::: exercise
Compute $T(\frac13)$ exactly from the definition.
:::

::: solution
$2^m\cdot\frac13$ has distance $\frac13$ to $\Z$ for every $m$, since $2^m\equiv\pm1\pmod3$. So $T(\frac13)=\sum_{m\ge0}\frac13\cdot2^{-m}=\frac23$. The tests check this value.
:::

::: exercise
Let $f$ be differentiable on $(a,b)$ with $f'(x)\ne0$ everywhere. Show that $f$ is strictly monotone.
:::

::: solution
By Darboux, $f'$ has the intermediate value property. If it took both signs it would vanish somewhere. So $f'>0$ everywhere or $f'<0$ everywhere, and the mean value theorem gives strict monotonicity.
:::
