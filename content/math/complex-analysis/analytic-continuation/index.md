<script setup>
import ContinuationLab from './components/ContinuationLab.vue'
</script>

**A holomorphic function is determined everywhere by its power series at one point, but "everywhere" depends on the path taken: continuing $\log z$ once around $0$ returns a different value.** This module makes continuation along paths precise and proves that the result depends only on the homotopy class of the path (the monodromy theorem). The multivaluedness of $\log$ and of $\sqrt z$ is then removed by building their Riemann surfaces, the domains on which they become single-valued. Natural boundaries, found in the power-series module, are the opposite case: there the continuation stops altogether.

## Continuation along paths

::: definition
A **function element** is a pair $(f,D)$ of a disc $D$ and a holomorphic $f$ on $D$. Two elements $(f_0,D_0)$, $(f_1,D_1)$ are **direct continuations** of each other if $D_0\cap D_1\ne\emptyset$ and $f_0=f_1$ on $D_0\cap D_1$. A **continuation along a path** $\gamma:[0,1]\to\C$ is a family of elements $(f_t,D_t)$ with $\gamma(t)\in D_t$, such that for every $t$ there is $\delta>0$ with $f_s=f_t$ on $D_s\cap D_t$ whenever $|s-t|<\delta$.
:::

By the identity theorem a direct continuation is unique if it exists: $D_0\cap D_1$ is convex, hence connected, and two holomorphic extensions of $f_0|_{D_0\cap D_1}$ to $D_1$ agree. The same argument along a path gives:

::: theorem Uniqueness
If $(f_t,D_t)$ and $(g_t,E_t)$ are continuations along the same path $\gamma$ with $f_0=g_0$ near $\gamma(0)$, then $f_1=g_1$ near $\gamma(1)$.
:::

::: proof
Let $T=\{t\in[0,1]: f_t=g_t \text{ near }\gamma(t)\}$. It contains $0$. It is open: if $f_t=g_t$ near $\gamma(t)$, then for $s$ close to $t$, $f_s=f_t=g_t=g_s$ on the nonempty open set $D_s\cap D_t\cap E_s\cap E_t$ around $\gamma(s)$, and hence on a neighbourhood of $\gamma(s)$ by the identity theorem. It is closed, by the same argument applied at a limit point $t$: $f_t$ and $g_t$ agree near $\gamma(s)$ for $s$ close to $t$ in $T$, hence near $\gamma(t)$. $[0,1]$ is connected, so $T=[0,1]$.
:::

So "the continuation of $f$ along $\gamma$" is well defined when it exists. In practice it is a finite chain of discs, each centred on the path and containing the centre of the next.

<ContinuationLab />

Things to try:

- **Logarithm.** With the default circle around $0$, slide the progress to the end. The disc chain returns to $z_0=1$, but the element there is $\log z+2\pi i$. With two or three loops it is $+4\pi i$ or $+6\pi i$. In the right panel the value climbs straight up: $\Re\log z=\log|z|=0$ stays fixed on the unit circle while $\Im\log z$ grows by $2\pi$ per loop.
- **Square and cube roots.** $\sqrt z$ returns as $-\sqrt z$ after one loop and as itself after two. $z^{1/3}$ needs three loops.
- **Two branch points.** For $\sqrt{(z-a)(z-b)}$, a loop around $a$ alone flips the sign, but a loop around both returns the original value. Each point contributes a factor $-1$.
- **No branch point inside.** Drag the centre of the path so that $0$ lies outside the circle. Then nothing changes, as the monodromy theorem below predicts.

### Numerical aside

The natural algorithm computes each new element from the previous one alone: sample the previous series on a circle around the next centre and read off Taylor coefficients by the trapezoidal rule. This is **unstable**. The coefficient $c_k$ computed from samples on a circle of radius $\rho$ carries a rounding error of size about $\eps M\rho^{-k}$. The next step evaluates the series slightly further out, at distance $s>\rho$, which multiplies that error by $(s/\rho)^k$. Over many steps, the high-order coefficients become pure noise that grows geometrically. Within a dozen steps around $0$ the error has grown by orders of magnitude, and after a full loop the values are wrong by many orders of magnitude. The test suite records this failure. The lab avoids it by tracking the branch continuously along the path, choosing at each point the value of the multivalued function closest to the previous one (this is path lifting, which for these functions is equivalent to continuation). It computes each element independently from that branch and checks that consecutive elements agree on their overlaps. Rigorous continuation of general power series is a real problem in computer algebra and needs exact or interval arithmetic.

## The monodromy theorem

::: theorem Monodromy theorem
Let $\gamma_0,\gamma_1$ be paths from $a$ to $b$, and $H:[0,1]^2\to\C$ a homotopy between them with fixed endpoints: $H(\cdot,0)=\gamma_0$, $H(\cdot,1)=\gamma_1$, $H(0,s)=a$, $H(1,s)=b$. Suppose an element $(f,D)$ at $a$ can be continued along every path $H(\cdot,s)$. Then the continuations along $\gamma_0$ and $\gamma_1$ agree near $b$.
:::

::: proof
For each $s$ let $F(s)$ be the germ at $b$ obtained by continuation along $\gamma_s=H(\cdot,s)$. We show that $F$ is locally constant in $s$. Then it is constant on the connected set $[0,1]$.

Fix $s_0$ and a continuation $(f_t,D_t)$ along $\gamma_{s_0}$. By compactness of $[0,1]$ and the continuity condition, there are $0=t_0<t_1<\dots<t_n=1$ such that $\gamma_{s_0}([t_{k-1},t_k])\subset D_{t_k}$, and consecutive elements are direct continuations. By uniform continuity of $H$, there is $\eps>0$ with $\gamma_s([t_{k-1},t_k])\subset D_{t_k}$ for all $|s-s_0|<\eps$ and all $k$. The same chain of elements, restricted to these discs, is then a continuation along $\gamma_s$, and it ends with the element $f_{t_n}$ at $b$. By uniqueness, $F(s)=F(s_0)$.
:::

::: corollary
Let $\Omega$ be simply connected and let $(f,D)$, $D\subseteq\Omega$, be continuable along every path in $\Omega$ starting in $D$. Then there is a holomorphic $F$ on $\Omega$ with $F=f$ on $D$.
:::

::: proof
Define $F(z)$ as the value at $z$ of the continuation along any path from the centre of $D$ to $z$. Any two such paths are homotopic with fixed endpoints, since $\Omega$ is simply connected (homotopically, which for plane domains is equivalent to the homological condition used in the contour-integrals module). So by the monodromy theorem $F$ is well defined, and near each point it agrees with an element, so it is holomorphic.
:::

The corollary recovers the existence of $\log$ and $\sqrt{\ }$ on simply connected domains avoiding $0$. It also explains the lab: the circle around $0$ is not homotopic to a point in $\C\setminus\{0\}$, and the change it produces measures exactly that failure.

## Riemann surfaces

Instead of choosing a branch, one can enlarge the domain so that all branches live on it.

::: example The Riemann surface of the logarithm
Let $S_{\log}=\{(z,w)\in\C^2: e^w=z\}$. The map $w\mapsto(e^w,w)$ is a bijection $\C\to S_{\log}$, so $S_{\log}$ is a copy of the $w$-plane. On it, "$\log$" is the single-valued holomorphic function $(z,w)\mapsto w$. The projection $\pi(z,w)=z$ is the exponential map $\C\to\C\setminus\{0\}$: an infinite-sheeted covering. Going once around $0$ downstairs lifts to a path from $w$ to $w+2\pi i$ upstairs: one floor up a spiral staircase, as in the lab.
:::

::: example Roots and two branch points
For $\sqrt z$: $S=\{w^2=z\}\cong\C$ via $w$, with projection $w\mapsto w^2$, a two-sheeted covering of $\C\setminus\{0\}$ branched at $0$. For $\sqrt{(z-a)(z-b)}$: the curve $\{w^2=(z-a)(z-b)\}$ is two-sheeted over $\C$, branched at $a$ and $b$. Cutting the plane along the segment $[a,b]$ makes each sheet a domain carrying one single-valued branch, because a loop in $\C\setminus[a,b]$ winds equally around $a$ and $b$, so the sign changes cancel. Adding two points at infinity (one per sheet) gives a compact surface, topologically a sphere.
:::

In general, the **Riemann surface of a germ** is the set of all germs obtained from it by continuation along paths. Its topology comes from the discs of the elements, and the continued function becomes single-valued on it. This space is a connected one-dimensional complex manifold with a holomorphic projection to $\C$. The construction is done with the sheaf of germs of holomorphic functions (Conway, Ch. IX; Forster, Ch. 1). The way the sheets are permuted by loops around the branch points is the **monodromy group** of the function.

::: remark Algebraic curves and genus
For $w^2=p(z)$ with $p$ a polynomial with simple roots, the compact Riemann surface has genus $g$ when $\deg p\in\{2g+1,2g+2\}$: a sphere for degree $1$ or $2$, a torus for degree $3$ or $4$. On the torus $w^2=z^3-z$, the integral $\int\d z/w$ is multivalued with two independent periods, and inverting it produces doubly periodic (elliptic) functions. This was the historical route from analytic continuation to the theory of Riemann surfaces and abelian integrals.
:::

## Natural boundaries

Continuation can fail completely. The power-series module showed that $\sum_kz^{2^k}$ has the unit circle as a natural boundary. No element can be continued across any arc, so the disc is the whole Riemann surface. This is typical rather than exceptional. By Hadamard's gap theorem, any series whose nonzero coefficients have gaps $n_{k+1}/n_k\ge q>1$ behaves this way. For every domain $\Omega\subsetneq\C$ there are holomorphic functions on $\Omega$ that cannot be continued across any boundary point. One example is a Weierstrass product whose zeros accumulate at every boundary point; the entire-functions module constructs such products.

## Exercises

::: exercise
Continue the element $\sum_{n\ge1}\frac{z^n}n$ (which is $-\Log(1-z)$ near $0$) along the circle $|z-1|=1$, starting at $z=0$. What element do you obtain on return?
:::

::: solution
$-\Log(1-z)$ has a single branch point at $z=1$, the centre of the circle. Write the path as $z=1+e^{it}$, $t$ from $\pi$ to $3\pi$. Then $w=1-z=-e^{it}$ goes once counter-clockwise around $0$, so $\log(1-z)$ gains $2\pi i$ and $-\log(1-z)$ loses it. The returned element is $\sum\frac{z^n}n-2\pi i$.
:::

::: exercise Reading the lab
In the lab, choose $\sqrt{(z-a)(z-b)}$ and make the path enclose $a$ but not $b$. Predict the end value, then check. Then put $a$ and $b$ both inside, and explain why the value returns.
:::

::: solution
Around $a$ only, $\sqrt{z-a}$ changes sign and $\sqrt{z-b}$ does not, so the product changes sign: $f\mapsto-f$. Around both, each factor changes sign, so the product returns unchanged. The lab's readout shows the difference $-2f(z_0)$ in the first case and $0$ in the second.
:::

::: exercise
Show that $\sqrt{1-z^2}$ has a single-valued holomorphic branch on $\C\setminus[-1,1]$ but not on $\C\setminus\{\pm1\}$. Relate this to the complex-functions module's exercise about $\sqrt{z^2-1}$.
:::

::: solution
On $\C\setminus[-1,1]$ every loop winds the same number of times around $1$ and $-1$, so the two sign changes cancel, and the monodromy theorem (applied to the universal cover, or directly by continuation) gives a single-valued branch. In $\C\setminus\{\pm1\}$, a small loop around $1$ changes the sign, so there is no branch. $\sqrt{1-z^2}=\pm i\sqrt{z^2-1}$, so this is the same statement as in the earlier module.
:::

::: exercise
Let $f$ be entire and suppose $\sqrt f$ (meaning: some germ $g$ with $g^2=f$) can be continued along every path in $\C$. Show that every zero of $f$ has even order.
:::

::: solution
By the corollary of the monodromy theorem ($\C$ is simply connected), there is an entire $g$ with $g^2=f$. If $f$ has a zero of order $m$ at $a$, then $g$ has a zero of some order $k$ there, and $2k=m$.
:::
