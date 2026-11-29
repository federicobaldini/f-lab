<script setup>
import ConvergenceLab from './components/ConvergenceLab.vue'
import PartialSumZeros from './components/PartialSumZeros.vue'
</script>

**A power series converges on an open disc, diverges outside its closure, and inside the disc it behaves like a polynomial: it can be differentiated term by term as often as we like.** This module proves these facts, uses them to give $\exp$, $\cos$, $\sin$ and $\Log$ their series, and shows that on the boundary circle anything can happen. The radius of the disc is decided by where the function stops being holomorphic. We prove part of this here and the rest in the Cauchy integral formula module.

## Convergence on discs

::: definition
A **power series** centred at $a\in\C$ is a series $\sum_{n\ge0}a_n(z-a)^n$ with coefficients $a_n\in\C$. A series of functions $\sum f_n$ on a set $E$ **converges normally** on $E$ if $\sum_n\sup_E|f_n|<\infty$.
:::

By the Weierstrass M-test (proved in the module on sequences and series of functions for real functions, with the same proof for complex-valued ones), a normally convergent series converges absolutely and uniformly on $E$. Since it converges absolutely, the order of its terms does not matter. We take $a=0$ from now on, as the general case follows by translation.

::: lemma Abel’s lemma
If the terms $a_nw^n$ are bounded for some $w\ne0$, then $\sum a_nz^n$ converges normally on every closed disc $\{|z|\le r\}$ with $r<|w|$.
:::

::: proof
Let $|a_nw^n|\le M$ for all $n$. For $|z|\le r$, $\;|a_nz^n|=|a_nw^n|\,|z/w|^n\le M(r/|w|)^n$. The right side is a convergent geometric series.
:::

So the set where the terms stay bounded is a disc, possibly with part of its boundary circle. The radius of that disc is read off from the coefficients:

::: theorem Cauchy–Hadamard
Let $R=1\big/\limsup_{n\to\infty}|a_n|^{1/n}$, with $1/0=\infty$ and $1/\infty=0$. Then:

1. $\sum a_nz^n$ converges absolutely for $|z|<R$, and normally on $\{|z|\le r\}$ for every $r<R$;
2. for $|z|>R$ the terms $a_nz^n$ are unbounded, so the series diverges.

$R$ is the **radius of convergence** and $D(0,R)$ the **disc of convergence**.
:::

::: proof
(1) Let $r<s<R$. Then $\limsup|a_n|^{1/n}<1/s$, so $|a_n|\le s^{-n}$ for all large $n$. Hence $|a_nz^n|\le(r/s)^n$ on $\{|z|\le r\}$ for large $n$, and the M-test applies.
(2) If $|z|>R$, then $|a_n|^{1/n}>1/|z|$ for infinitely many $n$, i.e. $|a_nz^n|>1$ infinitely often. More precisely, choosing $R<s<|z|$ gives $|a_nz^n|>(|z|/s)^n$ infinitely often, which is unbounded.
:::

When $\lim|a_n/a_{n+1}|$ exists, it equals $R$, by the comparison $\liminf\big|\frac{a_{n+1}}{a_n}\big|\le\liminf|a_n|^{1/n}\le\limsup|a_n|^{1/n}\le\limsup\big|\frac{a_{n+1}}{a_n}\big|$ from the series module. The ratio formula is convenient but often unavailable: for $\sum(-1)^kz^{2k}$ every other coefficient is $0$.

::: example Three radii
$\sum z^n/n!$ has $R=\infty$, because the ratio $\frac{1/n!}{1/(n+1)!}=n+1\to\infty$. The series $\sum n!\,z^n$ has $R=0$, because the ratio $\frac{n!}{(n+1)!}\to0$. The series $\sum(-1)^kz^{2k}$ has $|a_n|^{1/n}\in\{0,1\}$ with $\limsup=1$, so $R=1$, although its sum $1/(1+x^2)$ is smooth and bounded on all of $\R$.
:::

The lab draws a power series as a sequence of points: the partial sums $S_N(z)=\sum_{n\le N}a_nz^n$ in the $w$-plane.

<ConvergenceLab />

Things to try:

- **Geometric rate.** With $\sum z^n$ and $|z|<1$, the error $|S_N-f(z)|$ is a straight line on the log plot, parallel to $(|z|/R)^n$. Indeed $S_N-\frac1{1-z}=-\frac{z^{N+1}}{1-z}$ exactly. Move $z$ towards the circle: the line flattens.
- **The function exists, the series does not.** With $1/(1+z^2)$, put $z=1.1$ on the real axis. The function value $\approx0.452$ is perfectly finite (dashed ring), yet the terms $|a_nz^n|$ grow like $1.1^n$. The series cannot reach past the poles $\pm i$.
- **Abel's theorem at work.** With $\Log(1+z)$ at $z=1$, the partial sums alternate around $\log 2\approx0.693$, approaching it slowly with error at most $\frac1{N+1}$ (Leibniz). The section on the boundary explains why the limit is $\log2$ and not some other number.
- **$R=0$.** With $\sum n!\,z^n$, any $z\neq0$, however small, eventually gives growing terms. Increase $N$ and watch the term dots turn upward.

## Power series are holomorphic

::: theorem Term-by-term differentiation
Let $f(z)=\sum a_nz^n$ have radius $R>0$. Then $\sum na_nz^{n-1}$ also has radius $R$, $f$ is holomorphic on $D(0,R)$, and
$$
f'(z)=\sum_{n\ge1}na_nz^{n-1}\qquad(|z|<R).
$$
Consequently $f$ has complex derivatives of all orders on $D(0,R)$, all given by term-by-term differentiation, and
$$
a_n=\frac{f^{(n)}(0)}{n!}. \tag{1}
$$
:::

::: proof
*Radius.* $\sum na_nz^{n-1}$ and $\sum na_nz^n$ converge for the same $z$, and $\limsup(n|a_n|)^{1/n}=\limsup|a_n|^{1/n}$ because $n^{1/n}\to1$. Applying this twice, $\sum n(n-1)|a_n|r^{n-2}<\infty$ for every $r<R$.

*Derivative.* Fix $|z|<r<R$ and let $0<|h|<r-|z|$. Write $g(z)=\sum na_nz^{n-1}$. By the identity $\frac{(z+h)^n-z^n}{h}=\sum_{k=0}^{n-1}(z+h)^kz^{n-1-k}$,
$$
\frac{(z+h)^n-z^n}{h}-nz^{n-1}=\sum_{k=0}^{n-1}\big((z+h)^k-z^k\big)z^{n-1-k}.
$$
Both $z$ and $z+h$ lie in $\{|w|\le r\}$, so $|(z+h)^k-z^k|\le k|h|r^{k-1}$ (the same identity with $n=k$, each of the $k$ terms bounded by $r^{k-1}$). Hence the right side has modulus at most $|h|r^{n-2}\sum_{k<n}k=|h|\binom n2r^{n-2}$, and
$$
\left|\frac{f(z+h)-f(z)}h-g(z)\right|\le|h|\sum_{n\ge2}\binom n2|a_n|r^{n-2}\xrightarrow[h\to0]{}0,
$$
because the sum is finite by the first part. So $f'(z)=g(z)$. Applying the result to $g$, and then repeatedly, gives derivatives of all orders. Evaluating the $n$-th derivative at $0$, where only the term of index $n$ survives, gives (1).
:::

Formula (1) says the coefficients are determined by $f$ near $0$. In fact much less suffices:

::: corollary Identity theorem for power series
If $f(z)=\sum a_nz^n$ has $R>0$ and $f(z_k)=0$ for a sequence $z_k\to0$ with $z_k\ne0$, then $a_n=0$ for all $n$.
:::

::: proof
If not, let $m$ be the least index with $a_m\ne0$. Then $f(z)=z^mg(z)$ with $g(z)=\sum_{n\ge m}a_nz^{n-m}$, which has the same radius and is continuous, with $g(0)=a_m\ne0$. So $g\ne0$ near $0$, and $f(z_k)=z_k^mg(z_k)\ne0$ for large $k$, a contradiction.
:::

The proof shows more: if $f\not\equiv0$, then near $0$ we have $f(z)=z^mg(z)$ with $g(0)\ne0$. A zero of a power series is **isolated** and has a well-defined **order** $m$. This is the form assumed in the complex-functions module when reading orders off a phase portrait.

::: definition Analytic function
$f:\Omega\to\C$ on an open set $\Omega$ is **analytic** if every $b\in\Omega$ has a disc $D(b,\rho)\subseteq\Omega$ on which $f(z)=\sum c_n(z-b)^n$ for some coefficients $c_n$.
:::

By the theorem above, analytic functions are holomorphic. The converse, that every holomorphic function is analytic, is the main consequence of the Cauchy integral formula. First we check that a power series is analytic on its whole disc, and not only near its centre.

::: theorem Re-expansion
Let $f(z)=\sum a_nz^n$ have radius $R>0$, and let $|b|<R$. Then for $|z-b|<R-|b|$,
$$
f(z)=\sum_{k\ge0}\frac{f^{(k)}(b)}{k!}(z-b)^k .
$$
:::

::: proof
Write $z^n=\big(b+(z-b)\big)^n=\sum_{k\le n}\binom nk b^{n-k}(z-b)^k$, so that $f(z)=\sum_n\sum_{k\le n}a_n\binom nkb^{n-k}(z-b)^k$. The double series converges absolutely, since
$$
\sum_n\sum_{k\le n}|a_n|\binom nk|b|^{n-k}|z-b|^k=\sum_n|a_n|\big(|b|+|z-b|\big)^n<\infty
$$
because $|b|+|z-b|<R$. For an absolutely convergent double series $\sum_{n,k}c_{nk}$ the two orders of summation give the same result. Indeed, by Dirichlet's rearrangement theorem the terms have a well-defined sum $S$ in any enumeration. The first $N$ rows differ from $S$ by at most $\sum_{n>N}\sum_k|c_{nk}|$, and the first $K$ columns by at most $\sum_{k>K}\sum_n|c_{nk}|$. Both bounds tend to $0$. Summing over $n$ first,
$$
f(z)=\sum_k\Big(\sum_{n\ge k}\binom nka_nb^{n-k}\Big)(z-b)^k,
$$
and the inner sum is $f^{(k)}(b)/k!$ by $k$-fold term-by-term differentiation.
:::

The re-expanded series may converge on a larger disc than $D(b,R-|b|)$. For $\frac1{1-z}=\sum z^n$ and $b=-\frac12$, the new series is $\sum\big(\tfrac23\big)^{k+1}\big(z+\tfrac12\big)^k$ with radius $\frac32$, reaching outside the unit disc. Then the original function has been continued beyond its disc of convergence. The analytic-continuation module builds on this.

## Exponential, trigonometric and logarithmic functions

The complex-functions module defined $e^z=e^x(\cos y+i\sin y)$ for $z=x+iy$, using the real functions $\exp$, $\cos$ and $\sin$. Now we show that the series agrees with it.

::: theorem
For every $z\in\C$,
$$
\sum_{n\ge0}\frac{z^n}{n!}=e^z .
$$
:::

::: proof
Let $E(z)=\sum z^n/n!$. It has $R=\infty$, and by term-by-term differentiation $E'=E$, with $E(0)=1$. The function $e^z$ is also entire with $(e^z)'=e^z$. Its real and imaginary parts $u=e^x\cos y$ and $v=e^x\sin y$ are $C^1$ and satisfy $u_x=e^x\cos y=v_y$ and $u_y=-e^x\sin y=-v_x$, so it is holomorphic with derivative $u_x+iv_x=e^z$ by the Cauchy–Riemann theorem. Let $h(z)=E(z)e^{-z}$. Then $h'(z)=E(z)e^{-z}-E(z)e^{-z}=0$ on the connected set $\C$, so $h$ is constant (holomorphy module, exercise 1) and equals $h(0)=1$. Since $e^{-z}e^z=1$, this gives $E(z)=e^z$.
:::

::: corollary
For all $z\in\C$, with $\cos z=\frac{e^{iz}+e^{-iz}}2$ and $\sin z=\frac{e^{iz}-e^{-iz}}{2i}$,
$$
\cos z=\sum_{k\ge0}\frac{(-1)^kz^{2k}}{(2k)!},\qquad \sin z=\sum_{k\ge0}\frac{(-1)^kz^{2k+1}}{(2k+1)!}.
$$
In particular, for real $\theta$, $e^{i\theta}=\cos\theta+i\sin\theta$ holds as an identity between these series.
:::

::: proof
In $\frac12(E(iz)\pm E(-iz))$ the terms with $(\pm i)^n$ cancel or double in pairs: only even $n$ survive in the sum, where $i^{2k}=(-1)^k$, and only odd $n$ in the difference. Adding the two series gives $\cos z+i\sin z=E(iz)$.
:::

::: remark The intrinsic route
One can run the argument in the other direction: *define* $\exp$, $\cos$ and $\sin$ by their series, prove $E(z+w)=E(z)E(w)$ by multiplying absolutely convergent series (exercise 5), define $\pi/2$ as the smallest positive zero of $\cos$, and derive all of trigonometry, including periodicity. This avoids any appeal to geometry and is the route taken in Rudin, *Principles of Mathematical Analysis*, Ch. 8.
:::

::: proposition Logarithm series
For $|z|<1$,
$$
\Log(1+z)=\sum_{n\ge1}\frac{(-1)^{n+1}}{n}z^n .
$$
:::

::: proof
For $|z|<1$, $1+z$ lies in the right half-plane, which is inside the slit plane $\C^-$, so the left side is holomorphic on $\D$ with derivative $\frac1{1+z}$ (holomorphy module, exercise 2). The right side $L(z)$ has radius $1$ and, by term-by-term differentiation, $L'(z)=\sum_{n\ge1}(-1)^{n+1}z^{n-1}=\frac1{1+z}$. The difference has zero derivative on the connected set $\D$ and vanishes at $0$.
:::

## On the circle of convergence

The Cauchy–Hadamard theorem says nothing about $|z|=R$. All behaviours occur, already for $R=1$:

::: example Every boundary behaviour
1. $\sum z^n$ diverges at **every** point of $|z|=1$, since $|z^n|=1$ does not tend to $0$.
2. $\sum z^n/n^2$ converges at **every** point of $|z|\le1$, and normally there, since $|z^n/n^2|\le1/n^2$.
3. $\sum z^n/n$ diverges at $z=1$ (harmonic series) and converges at every other point of $|z|=1$.
:::

::: proof
Only (3) needs an argument. Let $|z|=1$, $z\ne1$, and $B_n=\sum_{k=1}^nz^k=z\frac{1-z^n}{1-z}$, so that $|B_n|\le\frac2{|1-z|}$. Summation by parts gives
$$
\sum_{n=1}^N\frac{z^n}n=\frac{B_N}N+\sum_{n=1}^{N-1}B_n\Big(\frac1n-\frac1{n+1}\Big).
$$
The first term tends to $0$. The sum converges absolutely, since $\sum|B_n|\big(\frac1n-\frac1{n+1}\big)\le\frac2{|1-z|}\sum\big(\frac1n-\frac1{n+1}\big)<\infty$.
:::

When the series does converge at a boundary point, its value there is the one that continuity suggests, as long as one approaches it without becoming tangent to the circle.

::: theorem Abel’s limit theorem
Let $\sum a_n$ converge, with sum $s$, and let $f(z)=\sum a_nz^n$ for $|z|<1$. Then $f(z)\to s$ as $z\to1$ inside any **Stolz angle** $\{|z|<1,\ |1-z|\le M(1-|z|)\}$, $M\ge1$. In particular $f(x)\to s$ as $x\to1^-$ along the real axis.
:::

::: proof
Replacing $a_0$ by $a_0-s$ changes $f$ by the constant $s$, so we may assume $s=0$. Let $s_n=a_0+\dots+a_n$, so $s_n\to0$. For $|z|<1$, summation by parts gives $\sum_{n\le N}a_nz^n=s_Nz^N+(1-z)\sum_{n<N}s_nz^n$. Letting $N\to\infty$ (here $s_Nz^N\to0$),
$$
f(z)=(1-z)\sum_{n\ge0}s_nz^n .
$$
Given $\eps>0$, choose $m$ with $|s_n|<\eps$ for $n\ge m$. Then
$$
|f(z)|\le|1-z|\sum_{n<m}|s_n|+\eps\,|1-z|\sum_{n\ge m}|z|^n\le|1-z|\sum_{n<m}|s_n|+\eps\frac{|1-z|}{1-|z|}.
$$
In the Stolz angle the last term is at most $\eps M$, and the first tends to $0$ as $z\to1$. So $\limsup_{z\to1}|f(z)|\le\eps M$ for every $\eps$.
:::

Applied to the logarithm series at $z=1$, which converges by the Leibniz test, Abel's theorem gives
$$
1-\frac12+\frac13-\frac14+\cdots=\lim_{x\to1^-}\Log(1+x)=\log2 .
$$

The converse fails. For $a_n=(-1)^n$ we have $f(x)=\frac1{1+x}\to\frac12$, but $\sum(-1)^n$ diverges. Theorems that recover convergence of $\sum a_n$ from the existence of $\lim_{x\to1^-}f(x)$, under an extra condition on the size of $a_n$, are called **Tauberian**.

::: remark Tauberian theorems
Tauber (1897) proved that if $\lim_{x\to1^-}f(x)=s$ and $na_n\to0$, then $\sum a_n=s$. Littlewood (1911) showed that the weaker hypothesis $na_n=O(1)$ suffices. That proof is much harder. Hardy and Littlewood went on to develop the subject and gave it its name. Wiener's Tauberian theorem places the subject in harmonic analysis, and a Tauberian theorem (Wiener–Ikehara) gives one of the standard proofs of the prime number theorem.
:::

### Singular points and natural boundaries

::: definition
Let $f(z)=\sum a_nz^n$ have radius $0<R<\infty$. A point $\zeta$ with $|\zeta|=R$ is **regular** if there are a disc $D(\zeta,\delta)$ and a holomorphic $g$ on it with $g=f$ on $D(\zeta,\delta)\cap D(0,R)$. Otherwise $\zeta$ is **singular**. If every point of the circle is singular, the circle is a **natural boundary** of $f$.
:::

::: theorem
Every power series with $0<R<\infty$ has at least one singular point on $|z|=R$.
:::

The proof needs one fact we do not have yet: a function holomorphic on a disc $D(0,\rho)$ is given by a single power series on the *whole* disc. It is proved in the Cauchy integral formula module, together with the consequence that the radius of convergence of the Taylor series at $a$ is the distance from $a$ to the nearest point where $f$ fails to be holomorphic. For series with nonnegative coefficients we can already locate a singular point.

::: theorem Vivanti–Pringsheim
Let $a_n\ge0$ and $0<R<\infty$. Then $z=R$ is a singular point of $f(z)=\sum a_nz^n$. More precisely, for $0<x<R$ the Taylor series of $f$ at $x$ has radius exactly $R-x$.
:::

::: proof
By the re-expansion theorem, the radius at $x$ is at least $R-x$. Suppose it were larger: then $\sum_k\frac{f^{(k)}(x)}{k!}h^k$ converges for some $h>R-x$. By term-by-term differentiation,
$$
\sum_k\frac{f^{(k)}(x)}{k!}h^k=\sum_k\sum_{n\ge k}\binom nka_nx^{n-k}h^k .
$$
All terms are nonnegative, so the order of summation may be exchanged freely. Summing over $k$ first gives $\sum_na_n(x+h)^n<\infty$ with $x+h>R$, contradicting the Cauchy–Hadamard theorem.

That $R$ is singular follows once we have the fact deferred above. If $R$ were regular, $f$ together with $g$ would define a holomorphic function on $D(0,R)\cup D(R,\delta)$. For $x$ close to $R$ this set contains a disc $D(x,\rho)$ with $\rho>R-x$, and the Taylor series at $x$ would converge on all of it, a contradiction.
:::

For $\sum z^n$ the singular point is $1$. For $\sum(-1)^kz^{2k}$ the coefficients have both signs, and indeed $1$ is regular. The singular points are $\pm i$.

::: proposition A natural boundary
$f(z)=\sum_{k\ge0}z^{2^k}$ has radius $1$, and the unit circle is a natural boundary.
:::

::: proof
The radius is $1$ since $\limsup|a_n|^{1/n}=1$. Let $\zeta$ satisfy $\zeta^{2^m}=1$ for some $m$. For $k\ge m$, $\zeta^{2^k}=1$, so for $0<r<1$
$$
f(r\zeta)=\sum_{k<m}(r\zeta)^{2^k}+\sum_{k\ge m}r^{2^k}.
$$
The first sum is bounded by $m$. The second is at least $\sum_{m\le k\le K}r^{2^k}$, which tends to $K-m+1$ as $r\to1$, for every $K$. So $|f(r\zeta)|\to\infty$. A regular point $\eta$ would have a neighbourhood on which $f$ extends continuously, hence stays bounded near $\eta$ inside the disc. But the points $\zeta$ with $\zeta^{2^m}=1$ for some $m$ are dense in the circle, so every neighbourhood of $\eta$ contains one of them, together with a radius along which $f$ is unbounded.
:::

The same conclusion holds whenever the nonzero coefficients have gaps $n_{k+1}/n_k\ge q>1$ (Hadamard's gap theorem). Such series have no analytic continuation at all: the disc is the largest domain of the function.

### Where the partial sums vanish

The partial sums $S_N$ are polynomials of degree at most $N$, and their zeros show where the approximation breaks down.

<PartialSumZeros />

For $\sum z^n$ the zeros of $S_N=\frac{1-z^{N+1}}{1-z}$ are the $(N+1)$-st roots of unity other than $1$, which lie exactly on the circle. That this is not a coincidence is a theorem of Jentzsch (1916): if $0<R<\infty$, every point of $|z|=R$ is a limit of zeros of partial sums. Inside the disc, $S_N\to f$ uniformly on compact sets, so by Hurwitz's theorem (argument-principle module) zeros of $S_N$ can only accumulate at zeros of $f$. The zeros have nowhere to go except the boundary. For $e^z$, with $R=\infty$, the zeros of $S_N$ escape to infinity. Szegő (1924) showed that the rescaled zeros $z/N$ accumulate on the curve $\{|ze^{1-z}|=1,\ |z|\le1\}$, shown in the last preset.

## Exercises

::: exercise
Find the radius of convergence of (a) $\sum n^3z^n$; (b) $\sum z^n/n^n$; (c) $\sum 2^nz^{n^2}$; (d) $\sum\big(2+(-1)^n\big)^nz^n$.
:::

::: solution
(a) $(n^3)^{1/n}\to1$, so $R=1$. (b) $|a_n|^{1/n}=1/n\to0$, so $R=\infty$. (c) The nonzero coefficients are $a_{n^2}=2^n$, with $(2^n)^{1/n^2}=2^{1/n}\to1$, so $R=1$. (d) $|a_n|^{1/n}=2+(-1)^n$ takes the values $1$ and $3$, so the limsup is $3$ and $R=\frac13$. The ratio $|a_{n+1}/a_n|$ oscillates between $3^{n+1}$ and $3^{-n}$ and has no limit, so the ratio test cannot decide (d).
:::

::: exercise Reading the lab
In the lab, choose $1/(1+z^2)$ and $z=0.9$ on the real axis. Predict the $N$ needed for an error below $10^{-6}$, then check. Repeat for $z=0.9i$ and explain the difference. Why does the error never improve when $N$ goes from $2k$ to $2k+1$?
:::

::: solution
The error after the term $(-1)^Kz^{2K}$ is $\big|\frac{(-z^2)^{K+1}}{1+z^2}\big|=\frac{0.81^{K+1}}{|1+z^2|}$. At $z=0.9$, $1+z^2=1.81$, so we need $0.81^{K+1}<1.81\cdot10^{-6}$, i.e. $K+1\ge63$, about $N=124$. At $z=0.9i$ the error bound $0.81^{K+1}/|1+z^2|$ only changes through the denominator: there $|1+z^2|=0.19$, and we need $0.81^{K+1}<1.9\cdot10^{-7}$, i.e. $K+1\ge74$, about $N=146$. The rate $(|z|/R)^n$ is the same on the whole circle $|z|=0.9$, but the constant is not: $0.9i$ is closer to the pole $i$. In both cases the odd coefficients vanish, so $S_{2k+1}=S_{2k}$.
:::

::: exercise Leibniz’s series for π
Let $\arctan:\R\to(-\frac\pi2,\frac\pi2)$ be the inverse of $\tan$. Show that $\arctan x=\sum_{k\ge0}\frac{(-1)^kx^{2k+1}}{2k+1}$ for $|x|<1$. Deduce $1-\frac13+\frac15-\cdots=\frac\pi4$.
:::

::: solution
For $|x|<1$, $\arctan'x=\frac1{1+x^2}=\sum(-1)^kx^{2k}$. The series $A(x)=\sum\frac{(-1)^kx^{2k+1}}{2k+1}$ has radius $1$ and $A'=\frac1{1+x^2}$ by term-by-term differentiation. Both vanish at $0$, so they agree on $(-1,1)$. At $x=1$ the series converges by the Leibniz test, so Abel's theorem gives $\sum\frac{(-1)^k}{2k+1}=\lim_{x\to1^-}\arctan x=\arctan1=\frac\pi4$, using the continuity of $\arctan$.
:::

::: exercise The binomial series
Let $\alpha\in\C$ and $B(z)=\sum_n\binom\alpha nz^n$, where $\binom\alpha n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$. Show that $R\ge1$ (and $R=1$ unless $\alpha\in\N$), that $(1+z)B'(z)=\alpha B(z)$, and that $B(z)=(1+z)^\alpha:=e^{\alpha\Log(1+z)}$ on $\D$.
:::

::: solution
If $\alpha\notin\N$, no coefficient vanishes and $\big|\binom\alpha{n+1}\big/\binom\alpha n\big|=\frac{|\alpha-n|}{n+1}\to1$, so $R=1$. If $\alpha\in\N$, $B$ is a polynomial. Using $(n+1)\binom\alpha{n+1}=(\alpha-n)\binom\alpha n$, the coefficient of $z^n$ in $(1+z)B'$ is $(n+1)\binom\alpha{n+1}+n\binom\alpha n=\alpha\binom\alpha n$. Let $P(z)=(1+z)^\alpha$, holomorphic on $\D$ with $P'=\frac{\alpha}{1+z}P$ and $P\ne0$. Then $(B/P)'=\frac{B'P-BP'}{P^2}=\frac{P}{P^2}\Big(B'-\frac{\alpha B}{1+z}\Big)=0$, so $B/P$ is constant, equal to $B(0)/P(0)=1$.
:::

::: exercise Products of power series
Let $f=\sum a_nz^n$ and $g=\sum b_nz^n$ both converge for $|z|<R$. Show that $fg=\sum c_nz^n$ on $D(0,R)$, where $c_n=\sum_{k=0}^na_kb_{n-k}$. Deduce from the series alone that $E(z+w)=E(z)E(w)$ for $E(z)=\sum z^n/n!$.
:::

::: solution
For $|z|<R$ the double series $\sum_{k,m}a_kb_mz^{k+m}$ converges absolutely, with sum of absolute values $\sum|a_kz^k|\cdot\sum|b_mz^m|<\infty$. So it may be summed in any order. Summing along the diagonals $k+m=n$ gives $\sum c_nz^n$, and summing by rows gives $f(z)g(z)$. For the exponential, fix $w$ and apply this in the variable $t$ to $E(tz)E(tw)$ at $t=1$. The coefficient of $t^n$ is $\sum_k\frac{z^kw^{n-k}}{k!(n-k)!}=\frac{(z+w)^n}{n!}$ by the binomial theorem, which is the $t^n$ coefficient of $E(t(z+w))$.
:::

::: exercise Singular but continuous
Let $f(z)=\sum_{n\ge1}z^n/n^2$. Show that $f$ is continuous on $\overline\D$, that $z=1$ is nevertheless a singular point, and that $f'(x)\to\infty$ as $x\to1^-$. Which other points of the unit circle are singular?
:::

::: solution
The series converges normally on $\overline\D$, so $f$ is continuous there. The coefficients are positive and $R=1$, so $1$ is singular by the Vivanti–Pringsheim theorem. By term-by-term differentiation, $zf'(z)=\sum z^n/n=-\Log(1-z)$ on $\D$ (the logarithm series with $z$ replaced by $-z$). So $f'(x)=-\log(1-x)/x\to\infty$. A singular point need not be a point where $f$ blows up; here only $f'$ does. Every other $\zeta$ with $|\zeta|=1$ is regular: $-\Log(1-z)/z$ is holomorphic on $\C\setminus[1,\infty)$ (with the value $1$ at $0$), so $f$ is a primitive of it along segments from $0$ and extends holomorphically to a disc around $\zeta$ that avoids $[1,\infty)$. The proof of Cauchy's theorem in a convex set works verbatim on this star-shaped domain, so the primitive is holomorphic there.
:::
