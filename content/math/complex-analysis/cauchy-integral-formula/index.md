<script setup>
import ReconstructionLab from './components/ReconstructionLab.vue'
import TaylorDisc from './components/TaylorDisc.vue'
</script>

**A holomorphic function is determined inside a disc by its values on the boundary circle, through an explicit integral.** Everything that makes complex analysis rigid follows from this formula. Holomorphic functions are infinitely differentiable and equal to their Taylor series. A bounded entire function is constant, so every polynomial has a root. Uniform limits of holomorphic functions are holomorphic. Zeros are isolated, so a holomorphic function on a domain is determined by its values on any set with an accumulation point. This module proves the formula on discs, derives these consequences, and then proves the general homology version stated in the contour-integrals module.

## The formula on a disc

::: theorem Cauchy’s integral formula
Let $f$ be holomorphic on an open set $\Omega$ containing the closed disc $\overline D(c,r)$, and let $C$ be the circle $|w-c|=r$, positively oriented. Then for every $a$ with $|a-c|<r$,
$$
f(a)=\frac1{2\pi i}\oint_C\frac{f(w)}{w-a}\,\d w. \tag{1}
$$
For $|a-c|>r$ the same integral is $0$.
:::

::: proof
The closed disc is compact, so it has positive distance from $\C\setminus\Omega$, and $\Omega$ contains a larger disc $D(c,r')$, $r'>r$. Define $g(w)=\frac{f(w)-f(a)}{w-a}$ for $w\ne a$ and $g(a)=f'(a)$. Then $g$ is continuous on $D(c,r')$ and holomorphic there except possibly at $a$. By the remark after the Cauchy–Goursat theorem, Goursat's argument still applies to such a function, so $g$ has a primitive on the convex set $D(c,r')$ and $\oint_Cg\,\d w=0$. Hence
$$
\oint_C\frac{f(w)}{w-a}\,\d w=f(a)\oint_C\frac{\d w}{w-a}=2\pi i\,n(C,a)\,f(a)=2\pi i f(a).
$$
If $|a-c|>r$, then $w\mapsto f(w)/(w-a)$ is holomorphic on a disc $D(c,r'')$ with $r<r''<|a-c|$, and Cauchy's theorem in a convex set gives $0$.
:::

With $w=c+re^{it}$ and $\d w=i(w-c)\,\d t$, formula (1) at the centre reads
$$
f(c)=\frac1{2\pi}\int_0^{2\pi}f(c+re^{it})\,\d t .
$$
**The value at the centre is the average over every circle around it.** This **mean value property** passes to $\Re f$ and $\Im f$. It is the starting point of the harmonic-functions and maximum-modulus modules.

The integral in (1) depends only on finitely many numbers once it is discretised. The $N$-point trapezoidal rule on $C$ replaces it by
$$
\frac1N\sum_{j=0}^{N-1}\frac{f(w_j)\,(w_j-c)}{w_j-a},\qquad w_j=c+re^{2\pi ij/N},
$$
and the lab adds these $N$ contributions tip to tail.

<ReconstructionLab />

Things to try:

- **Geometric convergence.** With $e^z$ and $r=1.2$ at the default $a$, each extra sample multiplies the error by about $|a|/r\approx0.47$: it is about $10^{-4}$ with $12$ samples and $10^{-10}$ with $32$. Move $a$ towards the circle: the nearest samples dominate (large dots), and the convergence slows down.
- **Outside, everything cancels.** Drag $a$ outside the circle. The same samples, with the new weights, add up to $0$ (up to the quadrature error).
- **Derivatives from the same data.** Raise $k$. The chain now ends on $f^{(k)}(a)$, as the derivative formula (3) below predicts. The values of $f$ on the circle determine all derivatives inside.
- **The hypothesis matters.** Choose $1/(z-p)$ and drag $p$ into the disc. The function is no longer holomorphic on the closed disc, and the integral stops reproducing $f(a)$. The exact value is now the sum of the contributions of the two poles of the integrand, which cancel: the integral is $0$.

### Numerical aside: why so few samples

For the Laurent coefficients $c_n$ of a function holomorphic on an annulus containing the circle $|w-c|=r$ (Taylor coefficients, if $f$ is holomorphic on the disc), the trapezoidal approximation of $c_n=\frac1{2\pi i}\oint f(w)(w-c)^{-n-1}\d w$ is
$$
\hat c_n=\frac{r^{-n}}N\sum_{j=0}^{N-1}f(w_j)e^{-2\pi ijn/N}=\sum_{k\in\Z}c_{n+kN}\,r^{kN}. \tag{2}
$$
To see the identity, insert $f(w_j)=\sum_mc_mr^me^{2\pi ijm/N}$ and use $\frac1N\sum_je^{2\pi ij(m-n)/N}=1$ if $N\mid m-n$ and $0$ otherwise. The error $\hat c_n-c_n$ is **aliasing**: coefficients $N$ places away fold back onto $c_n$. They decay geometrically, so the error does too, at a rate set by the distance from the circle to the nearest singularity of the integrand. In the lab that singularity is $a$ itself, or the pole $p$. A survey of this phenomenon and its uses is Trefethen–Weideman (2014). The test suite checks (2) exactly for $1/(1-z)$.

## Holomorphic functions are analytic

::: lemma Differentiation under the integral
Let $\gamma$ be a path, $\varphi$ continuous on $\gamma^*$, and $m\ge1$. Then $F_m(a)=\int_\gamma\frac{\varphi(w)}{(w-a)^m}\,\d w$ is holomorphic on $\C\setminus\gamma^*$, with $F_m'=mF_{m+1}$.
:::

::: proof
Fix $a\notin\gamma^*$ with $\operatorname{dist}(a,\gamma^*)=2\delta$, and let $|h|<\delta$. With $u=w-a$, $\frac1h\big((u-h)^{-m}-u^{-m}\big)\to mu^{-m-1}$ as $h\to0$, uniformly for $|u|\ge2\delta$: the difference is a rational function of $(u,h)$ that is continuous on the compact set $\{2\delta\le|u|\le\operatorname{diam},\ |h|\le\delta\}$, vanishes at $h=0$, and is $O(|u|^{-m-2})$ for large $|u|$. Uniform convergence allows the limit inside the integral.
:::

::: theorem Taylor expansion
Let $f$ be holomorphic on an open set $\Omega$ and $D(c,\rho)\subseteq\Omega$. Then
$$
f(z)=\sum_{n\ge0}c_n(z-c)^n\quad(|z-c|<\rho),\qquad c_n=\frac{f^{(n)}(c)}{n!}=\frac1{2\pi i}\oint_{|w-c|=r}\frac{f(w)}{(w-c)^{n+1}}\,\d w
$$
for every $0<r<\rho$. In particular $f$ is analytic, $f'$ is again holomorphic, and $f$ has complex derivatives of all orders, with
$$
f^{(n)}(a)=\frac{n!}{2\pi i}\oint_{|w-c|=r}\frac{f(w)}{(w-a)^{n+1}}\,\d w\qquad(|a-c|<r). \tag{3}
$$
:::

::: proof
Fix $z$ with $|z-c|<r<\rho$. For $|w-c|=r$, expand the Cauchy kernel as a geometric series:
$$
\frac1{w-z}=\frac1{(w-c)\big(1-\frac{z-c}{w-c}\big)}=\sum_{n\ge0}\frac{(z-c)^n}{(w-c)^{n+1}},
$$
which converges uniformly on the circle, since the ratio has modulus $|z-c|/r<1$. Multiply by the bounded function $f(w)/(2\pi i)$ and integrate term by term. By (1) the left side gives $f(z)$, and the right side gives $\sum c_n(z-c)^n$ with $c_n$ as stated. The series converges at every $z\in D(c,\rho)$ (choose $r$ between $|z-c|$ and $\rho$), so its radius is at least $\rho$. By the power-series module, $c_n=f^{(n)}(c)/n!$, which does not depend on $r$. Formula (3) follows from (1) and $n$ applications of the lemma.
:::

So the radius of convergence of the Taylor series at $c$ is at least the distance from $c$ to the boundary of $\Omega$. Together with the power-series module this settles the radius exactly. **The Taylor series at $c$ converges on the largest disc around $c$ to which $f$ extends holomorphically.**

::: theorem
A power series with radius $0<R<\infty$ has at least one singular point on its circle of convergence.
:::

::: proof
Suppose every $\zeta$ with $|\zeta|=R$ is regular, with a disc $D_\zeta$ and $g_\zeta$ holomorphic on it, $g_\zeta=f$ on $D_\zeta\cap D(0,R)$. Finitely many of these discs cover the circle. If two of them meet, the segment between their centres runs inside $D(0,R)$ except for its endpoints, so their intersection is a convex (hence connected) open set meeting $D(0,R)$ in a nonempty open set. There $g_\zeta=f=g_\eta$, so $g_\zeta=g_\eta$ on the whole intersection by the identity theorem below. Hence $f$ and the $g_\zeta$ define one holomorphic function on an open set containing the closed disc $\overline D(0,R)$, which then contains some $D(0,R+\eps)$ by compactness. By the Taylor-expansion theorem, the Taylor series of $f$ at $0$ converges on $D(0,R+\eps)$, contradicting the definition of $R$.
:::

::: proposition Cauchy estimates
If $f$ is holomorphic on a neighbourhood of $\overline D(c,r)$ and $|f|\le M$ on $|w-c|=r$, then
$$
|f^{(n)}(c)|\le\frac{n!\,M}{r^n}\qquad(n\ge0).
$$
:::

::: proof
Apply the ML inequality to (3) with $a=c$: the integrand is at most $M/r^{n+1}$ and the circle has length $2\pi r$.
:::

The estimates are what the next figure measures. If $f$ is holomorphic on $D(c,d)$, the coefficients obey $|c_n|\le M(r)r^{-n}$ for every $r<d$, so $\limsup|c_n|^{1/n}\le1/d$. If $f$ has a pole on $|z-c|=d$, the series cannot converge beyond it, and equality holds.

<TaylorDisc />

## Liouville, the fundamental theorem of algebra, Morera, Weierstrass

::: theorem Liouville
A bounded entire function is constant.
:::

::: proof
If $|f|\le M$ on $\C$, the Cauchy estimate on $|w-c|=r$ gives $|f'(c)|\le M/r$ for every $r>0$. So $f'\equiv0$ and $f$ is constant.
:::

::: theorem Fundamental theorem of algebra
Every nonconstant polynomial $p$ with complex coefficients has a root in $\C$.
:::

::: proof
If $p$ had no root, $1/p$ would be entire. Since $|p(z)|\to\infty$ as $|z|\to\infty$, $1/p$ is bounded outside some disc, and it is bounded on that disc by continuity. By Liouville, $1/p$ is constant, so $p$ is constant.
:::

Liouville's theorem is the reason $\sin$ and $\cos$ must be unbounded on $\C$, as observed in the complex-functions module. It also shows how far the real theory is from the complex one: $\sin x$ and $\frac1{1+x^2}$ are bounded, nonconstant and real-analytic on $\R$.

::: theorem Morera
Let $f$ be continuous on an open set $\Omega$ with $\oint_{\partial T}f\,\d z=0$ for every closed solid triangle $T\subset\Omega$. Then $f$ is holomorphic on $\Omega$.
:::

::: proof
On any disc $D\subseteq\Omega$, the construction in the proof of Cauchy's theorem in a convex set uses only the vanishing of triangle integrals. It gives a holomorphic $F$ on $D$ with $F'=f$. By the Taylor-expansion theorem, $F'$ is holomorphic, so $f$ is holomorphic on $D$.
:::

::: theorem Weierstrass convergence theorem
Let $f_n$ be holomorphic on an open set $\Omega$ and converge to $f$ uniformly on every compact subset of $\Omega$. Then $f$ is holomorphic, and $f_n^{(k)}\to f^{(k)}$ uniformly on compact subsets for every $k$.
:::

::: proof
$f$ is continuous as a locally uniform limit of continuous functions. For a triangle $T\subset\Omega$, uniform convergence on $\partial T$ gives $\oint_{\partial T}f=\lim\oint_{\partial T}f_n=0$, so $f$ is holomorphic by Morera. For the derivatives, if $\overline D(c,2r)\subset\Omega$, apply the Cauchy estimates to $f_n-f$ on circles of radius $r$ centred at points of $\overline D(c,r)$. This gives $\sup_{\overline D(c,r)}|f_n^{(k)}-f^{(k)}|\le k!\,r^{-k}\sup_{\overline D(c,2r)}|f_n-f|\to0$. Every compact set is covered by finitely many such discs.
:::

Compare the Weierstrass approximation module: on $[0,1]$, *every* continuous function, nowhere differentiable ones included, is a uniform limit of polynomials. On a disc in $\C$, uniform limits of polynomials are holomorphic. Uniform convergence is the same notion in both cases. Complex differentiability is what forces this rigidity.

## The identity theorem

::: theorem Identity theorem
Let $\Omega$ be a domain (open and connected) and $f$ holomorphic on $\Omega$. If the zero set of $f$ has an accumulation point in $\Omega$, then $f\equiv0$. Consequently, two holomorphic functions on $\Omega$ that agree on a set with an accumulation point in $\Omega$ agree everywhere.
:::

::: proof
Let $A=\{z\in\Omega: f^{(n)}(z)=0\text{ for all }n\ge0\}$. $A$ is closed in $\Omega$, as an intersection of zero sets of continuous functions. $A$ is open: if $z\in A$, the Taylor series at $z$ vanishes, so $f\equiv0$ on a disc around $z$, and so do all derivatives. $A$ is nonempty: if $z_k\to z_0\in\Omega$ with $f(z_k)=0$, $z_k\neq z_0$, then by the identity theorem for power series (power-series module) the Taylor series of $f$ at $z_0$ vanishes, i.e. $z_0\in A$. Since $\Omega$ is connected, $A=\Omega$.
:::

Both hypotheses are needed. On $\Omega=D(0,1)\cup D(3,1)$, the function equal to $0$ on one disc and $1$ on the other is holomorphic and vanishes on an open set. On $\C\setminus\{0\}$, $\sin(\pi/z)$ vanishes at every $1/n$, but these zeros accumulate only at $0\notin\Omega$. There is no real analogue: $x\mapsto e^{-1/x^2}$ (extended by $0$) is $C^\infty$ on $\R$, vanishes on $(-\infty,0]$, and is not identically zero.

::: corollary Isolated zeros
If $f\not\equiv0$ is holomorphic on a domain $\Omega$ and $f(a)=0$, there are a unique $m\ge1$ and a holomorphic $g$ on $\Omega$ with $g(a)\neq0$ and $f(z)=(z-a)^mg(z)$. In particular the zeros of $f$ are isolated, and the order $m$ is well defined.
:::

::: proof
By the identity theorem not all $f^{(n)}(a)$ vanish. Let $m$ be the least $n$ with $f^{(n)}(a)\ne0$, and set $g(z)=f(z)/(z-a)^m$ for $z\ne a$ and $g(a)=f^{(m)}(a)/m!$. Near $a$, $g$ is the power series $\sum_{n\ge m}c_n(z-a)^{n-m}$, so $g$ is holomorphic. Uniqueness: if also $f=(z-a)^{m'}g_1$ with $m'>m$, then $g=(z-a)^{m'-m}g_1$ vanishes at $a$.
:::

This justifies the form $f=(z-a)^mg$ that the complex-functions module used to count colour cycles around a zero.

## The general formula

The contour-integrals module stated Cauchy's theorem for null-homologous cycles. With Liouville's theorem, the proof takes one page.

::: theorem Cauchy’s theorem and formula, homology version
Let $f$ be holomorphic on an open set $\Omega$ and $\Gamma$ a cycle in $\Omega$ with $n(\Gamma,a)=0$ for all $a\notin\Omega$. Then for $z\in\Omega\setminus\Gamma^*$ and $k\ge0$,
$$
n(\Gamma,z)\,f^{(k)}(z)=\frac{k!}{2\pi i}\oint_\Gamma\frac{f(w)}{(w-z)^{k+1}}\,\d w,\qquad\text{and}\qquad\oint_\Gamma f\,\d w=0 .
$$
:::

::: proof
This is Dixon's proof (1971).

*Step 1.* Define $g(z,w)=\frac{f(w)-f(z)}{w-z}$ for $w\ne z$ and $g(z,z)=f'(z)$. Then $g$ is continuous on $\Omega\times\Omega$. Away from the diagonal this is clear. Near a diagonal point $(z_0,z_0)$, take $z,w$ in a disc $D(z_0,\delta)\subseteq\Omega$. Then $g(z,w)=\int_0^1f'\big(z+t(w-z)\big)\,\d t$ (also for $w=z$), and $f'$ is continuous by the Taylor-expansion theorem.

*Step 2.* Let $h(z)=\frac1{2\pi i}\oint_\Gamma g(z,w)\,\d w$ for $z\in\Omega$. It is continuous, by uniform continuity of $g$ on compact sets of the form $\overline D(z_0,\delta)\times\Gamma^*$. For a triangle $T$ in a disc in $\Omega$, Fubini's theorem for continuous functions on a product of intervals gives
$$
\oint_{\partial T}h(z)\,\d z=\frac1{2\pi i}\oint_\Gamma\Big(\oint_{\partial T}g(z,w)\,\d z\Big)\d w=0,
$$
because $z\mapsto g(z,w)$ is continuous on the disc and holomorphic except possibly at $z=w$, so the Goursat remark applies. By Morera, $h$ is holomorphic on $\Omega$.

*Step 3.* Let $U=\{z\notin\Gamma^*: n(\Gamma,z)=0\}$, which is open since $n(\Gamma,\cdot)$ is locally constant. On $U$ set $h_1(z)=\frac1{2\pi i}\oint_\Gamma\frac{f(w)}{w-z}\,\d w$, which is holomorphic by the differentiation lemma. For $z\in\Omega\cap U$,
$$
h(z)=h_1(z)-f(z)\,n(\Gamma,z)=h_1(z).
$$
By hypothesis $\C\setminus\Omega\subseteq U$, so $\Omega\cup U=\C$, and $h$ and $h_1$ together define an entire function $H$.

*Step 4.* $U$ contains the unbounded component of $\C\setminus\Gamma^*$. For large $|z|$, the ML inequality gives $|H(z)|=|h_1(z)|\le\frac{L(\Gamma)\max_{\Gamma^*}|f|}{2\pi\operatorname{dist}(z,\Gamma^*)}\to0$. So $H$ is bounded, hence constant by Liouville, hence $0$. For $z\in\Omega\setminus\Gamma^*$, $h(z)=0$ is the formula with $k=0$. The cases $k\ge1$ follow by differentiating in $z$ (the lemma). Finally, choose $z\in\Omega\setminus\Gamma^*$ and apply the formula to $F(w)=(w-z)f(w)$, which vanishes at $z$: $\oint_\Gamma f\,\d w=2\pi i\,n(\Gamma,z)F(z)=0$.
:::

## Exercises

::: exercise
Compute $\oint_{|z|=2}\frac{e^z}{(z-1)^3}\,\d z$ and $\oint_{|z|=1}\frac{e^z}{z^{n+1}}\,\d z$ for $n\ge0$.
:::

::: solution
By (3) with $n=2$, the first is $\frac{2\pi i}{2!}(e^z)''\big|_{z=1}=\pi ie$. The second is $\frac{2\pi i}{n!}$, which is $2\pi i$ times the Taylor coefficient of $e^z$.
:::

::: exercise Reading the lab
In the lab, choose $e^z$, $r=1.2$, $k=0$, and put $a$ at the centre $0$ (button “a → centre”). Using (2), show that the trapezoidal error with $N$ samples is exactly $\sum_{m\ge1}\frac{r^{mN}}{(mN)!}$, and check the readout for $N=4$.
:::

::: solution
At $a=c=0$ the trapezoidal value of (1) is $\hat c_0$ for $f=e^z$, and by (2) $\hat c_0=\sum_{m\in\Z}c_{mN}r^{mN}$. Only $m\ge0$ contributes, since $c_n=0$ for $n<0$. Subtracting $c_0=f(0)=1$ leaves $\sum_{m\ge1}r^{mN}/(mN)!$. For $N=4$ this is $\frac{1.2^4}{24}+\frac{1.2^8}{8!}+\cdots\approx0.08640+0.00011=0.0865$, which is the reported error.
:::

::: exercise Polynomial growth
Let $f$ be entire with $|f(z)|\le C(1+|z|)^n$ for all $z$. Show that $f$ is a polynomial of degree at most $n$.
:::

::: solution
By the Cauchy estimates at $0$ on $|w|=r$, $|f^{(k)}(0)|\le k!\,C(1+r)^nr^{-k}\to0$ as $r\to\infty$ for $k>n$. So the Taylor series at $0$, which converges on all of $\C$, has no terms of degree above $n$.
:::

::: exercise
Let $f$ be entire with $\Re f\le M$ everywhere. Show that $f$ is constant. Is the same true if $\Re f\ge0$ only on a half-plane?
:::

::: solution
$g=e^f$ is entire with $|g|=e^{\Re f}\le e^M$, so $g$ is constant by Liouville. Then $g'=f'e^f=0$, and $e^f\ne0$, so $f'=0$. No: $f(z)=z$ has $\Re f\ge0$ on the right half-plane and is not constant. The hypothesis must hold on all of $\C$.
:::

::: exercise Where Weierstrass meets Runge
Show that $1/z$ is not a uniform limit of polynomials on the unit circle $\T$, although $\T$ is compact and $1/z$ is continuous there. Which part of the Weierstrass convergence theorem does not apply? (Runge's theorem shows that the obstruction is exactly that $\C\setminus\T$ is disconnected: on a compact set with connected complement, every function holomorphic on a neighbourhood of the set is a uniform limit of polynomials.)
:::

::: solution
For a polynomial $p$, $\oint_\T p\,\d z=0$, since $p$ has a primitive. If $p_n\to1/z$ uniformly on $\T$, then $\oint_\T p_n\,\d z\to\oint_\T\d z/z=2\pi i$, which is impossible. The Weierstrass theorem needs uniform convergence on compact subsets of an *open* set where all $p_n$ are holomorphic. $\T$ has empty interior. By the maximum principle (maximum-modulus module), uniform convergence of polynomials on $\T$ would force uniform convergence on $\overline\D$, and the limit would be holomorphic on $\D$, but $1/z$ is not.
:::
