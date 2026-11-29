<script setup>
import ZetaStrip from './components/ZetaStrip.vue'
import StirlingFigure from './components/StirlingFigure.vue'
import PrimesFigure from './components/PrimesFigure.vue'
</script>

**The distribution of the prime numbers is controlled by the zeros of a single meromorphic function, the Riemann zeta function $\zeta(s)=\sum n^{-s}$.** Euler's product links ζ to the primes. Analytic continuation, through the Gamma function and a functional equation, extends ζ to the whole plane. The fact that ζ has no zeros on the line $\Re s=1$ is exactly what is needed to prove the prime number theorem. This module develops Γ (continuation, reflection, Bohr–Mollerup, duplication, Stirling), then ζ (Euler product, continuation, functional equation), and ends with the proof of the prime number theorem along the route of Newman. It is the place where the whole course comes together: power series, residues, entire functions, continuation and Cauchy's theorem all appear.

## The Gamma function

::: definition
For $\Re s>0$, $\displaystyle\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,\d t$.
:::

The integral converges absolutely for $\Re s>0$, since $|t^{s-1}|=t^{\Re s-1}$. It is holomorphic there: the truncated integrals $\int_{1/n}^nt^{s-1}e^{-t}\,\d t$ are entire (differentiate under the integral) and converge locally uniformly, so the Weierstrass convergence theorem applies. Integration by parts gives $\Gamma(s+1)=s\Gamma(s)$, and $\Gamma(1)=1$, so $\Gamma(n+1)=n!$.

::: proposition Continuation
$\Gamma$ extends to a meromorphic function on $\C$ whose only poles are simple poles at $s=0,-1,-2,\dots$, with $\Res_{s=-n}\Gamma=\frac{(-1)^n}{n!}$.
:::

::: proof
For $\Re s>-N$, define $\Gamma(s)=\frac{\Gamma(s+N)}{s(s+1)\cdots(s+N-1)}$. Different choices of $N$ agree on overlaps, by the functional equation. Near $s=-n$, the only vanishing factor in the denominator is $s+n$. The residue is $\frac{\Gamma(1)}{(-n)(-n+1)\cdots(-1)}=\frac{(-1)^n}{n!}$.
:::

By the residue module (exercise 5), $\Gamma(s)\Gamma(1-s)=\frac\pi{\sin\pi s}$. The right side has no zeros, so **$\Gamma$ never vanishes**, and $1/\Gamma$ is entire, with simple zeros at $0,-1,-2,\dots$ It has order $1$, and its Hadamard product (entire-functions module) is $\frac1{\Gamma(s)}=se^{\gamma s}\prod_{n\ge1}\big(1+\frac sn\big)e^{-s/n}$, where $\gamma$ is Euler's constant. Two classical identities: $\Gamma(\frac12)=\sqrt\pi$ (put $s=\frac12$ in the reflection formula), and **Legendre's duplication formula** below.

### Characterising Γ by convexity

::: theorem Bohr–Mollerup
$\Gamma$ is the only function $f:(0,\infty)\to(0,\infty)$ with $f(1)=1$, $f(x+1)=xf(x)$, and $\log f$ convex.
:::

::: proof
*$\Gamma$ qualifies.* For $x,y>0$ and $\frac1p+\frac1q=1$, Hölder's inequality applied to $t^{x/p-1/p}e^{-t/p}\cdot t^{y/q-1/q}e^{-t/q}$ gives $\Gamma(\frac xp+\frac yq)\le\Gamma(x)^{1/p}\Gamma(y)^{1/q}$, which is log-convexity.

*Uniqueness.* Let $f$ be such a function, $n\ge1$, and $0<x\le1$. Log-convexity compares the slopes of $\log f$ on $[n,n+1]$, $[n+1,n+1+x]$ and $[n+1,n+2]$. Using $f(n+1)=n!$:
$$
\log n\le\frac{\log f(n+1+x)-\log n!}{x}\le\log(n+1).
$$
With $f(n+1+x)=(x+n)\cdots(x+1)x\,f(x)$, this squeezes $f(x)$:
$$
\frac{n!\,n^x}{x(x+1)\cdots(x+n)}\le f(x)\le\frac{n!\,(n+1)^x}{x(x+1)\cdots(x+n)} .
$$
The ratio of the bounds is $(1+\frac1n)^x\to1$. So $f(x)=\lim_n\frac{n!\,n^x}{x(x+1)\cdots(x+n)}$, the **Gauss limit formula**, which does not depend on $f$. The functional equation extends $f=\Gamma$ from $(0,1]$ to $(0,\infty)$.
:::

::: corollary Legendre’s duplication formula
$\Gamma(s)\Gamma(s+\tfrac12)=2^{1-2s}\sqrt\pi\,\Gamma(2s)$ for all $s\in\C$ (as meromorphic functions).
:::

::: proof
$f(x)=\frac{2^{x-1}}{\sqrt\pi}\Gamma(\frac x2)\Gamma(\frac{x+1}2)$ is log-convex as a product of log-convex functions and exponentials. It satisfies $f(x+1)=\frac{2^x}{\sqrt\pi}\Gamma(\frac{x+1}2)\cdot\frac x2\Gamma(\frac x2)=xf(x)$, and $f(1)=\frac1{\sqrt\pi}\Gamma(\frac12)\Gamma(1)=1$. By Bohr–Mollerup, $f=\Gamma$ on $(0,\infty)$. Put $x=2s$, and extend from $s>0$ to $\C$ by the identity theorem.
:::

### Stirling's formula

As $x\to+\infty$,
$$
\log\Gamma(x)=\Big(x-\tfrac12\Big)\log x-x+\tfrac12\log2\pi+\sum_{k=1}^K\frac{B_{2k}}{2k(2k-1)x^{2k-1}}+O(x^{-2K-1}),
$$
with the Bernoulli numbers $B_2=\frac16$, $B_4=-\frac1{30}$, …. The formula follows from Euler–Maclaurin summation applied to $\log\Gamma(x+n)-\log\Gamma(x)=\sum_{j<n}\log(x+j)$. The series is **asymptotic, not convergent**: $|B_{2k}|$ grows like $(2k)!/(2\pi)^{2k}$, so for each fixed $x$ the terms eventually grow. The best approximation comes from stopping at the smallest term.

<StirlingFigure />

## The zeta function

::: proposition Euler product
For $\Re s>1$, $\displaystyle\zeta(s)=\sum_{n\ge1}n^{-s}=\prod_p\frac1{1-p^{-s}}$, the product over all primes, and $\zeta(s)\ne0$.
:::

::: proof
For $\Re s=\sigma>1$, $\sum|n^{-s}|=\sum n^{-\sigma}<\infty$. Each factor $\frac1{1-p^{-s}}=\sum_kp^{-ks}$ converges absolutely. Multiplying the factors for $p\le P$ and expanding gives $\sum n^{-s}$ over all $n$ whose prime factors are at most $P$, each exactly once by unique factorisation. The difference from $\zeta(s)$ is at most $\sum_{n>P}n^{-\sigma}\to0$. The product converges in the sense of the entire-functions module, since $\sum_p|p^{-s}|<\infty$, so it is nonzero.
:::

The Euler product is the analytic form of unique factorisation. All the arithmetic of the primes is encoded in ζ.

::: proposition Continuation to $\Re s>0$
For $\Re s>0$, $s\ne1$,
$$
\zeta(s)=\frac s{s-1}-s\int_1^\infty\frac{\{x\}}{x^{s+1}}\,\d x,
$$
where $\{x\}$ is the fractional part. So $\zeta$ is meromorphic on $\Re s>0$ with a single simple pole at $s=1$, of residue $1$.
:::

::: proof
For $\Re s>1$, write $n^{-s}=s\int_n^\infty x^{-s-1}\,\d x$ and sum: $\zeta(s)=s\int_1^\infty\lfloor x\rfloor x^{-s-1}\,\d x$. With $\lfloor x\rfloor=x-\{x\}$, the first part is $\frac s{s-1}$. The remaining integral converges absolutely for $\Re s>0$, because $0\le\{x\}<1$, and it is holomorphic there.
:::

::: theorem Functional equation
Let $\Lambda(s)=\pi^{-s/2}\Gamma(\tfrac s2)\zeta(s)$. Then $\Lambda$ extends meromorphically to $\C$, with simple poles only at $s=0$ and $s=1$, and
$$
\Lambda(s)=\Lambda(1-s).
$$
:::

::: proof
(Sketch, with the one non-trivial input stated.) Let $\theta(t)=\sum_{n\in\Z}e^{-\pi n^2t}$ for $t>0$. Poisson summation applied to the Gaussian, which is its own Fourier transform, gives the **theta transformation** $\theta(1/t)=\sqrt t\,\theta(t)$. Substituting $t\mapsto\pi n^2t$ in the Gamma integral gives, for $\Re s>1$,
$$
\Lambda(s)=\int_0^\infty\frac{\theta(t)-1}2\,t^{s/2}\,\frac{\d t}t .
$$
Split at $t=1$ and use the transformation on $(0,1)$:
$$
\Lambda(s)=\frac1{s-1}-\frac1s+\int_1^\infty\frac{\theta(t)-1}2\Big(t^{s/2}+t^{(1-s)/2}\Big)\frac{\d t}t .
$$
The integral converges for all $s$, since $\theta(t)-1$ decays like $e^{-\pi t}$, so it is entire. The whole expression is visibly symmetric under $s\leftrightarrow1-s$.
:::

Consequences:

- $\zeta(s)=\pi^{s/2}\Lambda(s)/\Gamma(\frac s2)$ is meromorphic on $\C$, with its only pole at $s=1$ (at $s=0$, the pole of $\Lambda$ is cancelled by the pole of $\Gamma(\frac s2)$).
- **Trivial zeros.** $1/\Gamma(\frac s2)$ vanishes at $s=-2,-4,-6,\dots$, and $\Lambda$ is finite there, so $\zeta(-2n)=0$.
- **The critical strip.** For $\Re s>1$, $\zeta\ne0$ by the Euler product, and for $\Re s<0$ the functional equation transfers this, apart from the trivial zeros. All other zeros, the **nontrivial zeros**, lie in $0\le\Re s\le1$, symmetric about the real axis and about the line $\Re s=\frac12$.
- The **Riemann hypothesis** asserts that they all lie on $\Re s=\frac12$. It is open.

<ZetaStrip />

## The prime number theorem

Let $\pi(x)$ be the number of primes $p\le x$, and $\theta(x)=\sum_{p\le x}\log p$.

::: theorem Prime number theorem
$\pi(x)\sim\frac x{\log x}$, equivalently $\theta(x)\sim x$, as $x\to\infty$.
:::

The equivalence is elementary: $\theta(x)\le\pi(x)\log x$, and $\theta(x)\ge\sum_{x^{1-\eps}<p\le x}\log p\ge(1-\eps)\log x\,\big(\pi(x)-x^{1-\eps}\big)$.

<PrimesFigure />

The analytic heart of the proof is a fact about ζ on the boundary of the region of absolute convergence:

::: theorem
$\zeta(1+it)\ne0$ for all real $t\ne0$.
:::

::: proof
For $\sigma>1$, the Euler product gives $\log\zeta(s)=\sum_p\sum_k\frac{p^{-ks}}k$, so $\log|\zeta(\sigma+it)|=\sum_{p,k}\frac{\cos(kt\log p)}{kp^{k\sigma}}$. Since $3+4\cos\phi+\cos2\phi=2(1+\cos\phi)^2\ge0$,
$$
3\log|\zeta(\sigma)|+4\log|\zeta(\sigma+it)|+\log|\zeta(\sigma+2it)|\ge0,\quad\text{i.e.}\quad|\zeta(\sigma)|^3|\zeta(\sigma+it)|^4|\zeta(\sigma+2it)|\ge1 .
$$
If $\zeta(1+it)=0$, then as $\sigma\to1^+$: $|\zeta(\sigma)|^3\sim(\sigma-1)^{-3}$ (simple pole), $|\zeta(\sigma+it)|^4=O((\sigma-1)^4)$ (zero), and $\zeta(\sigma+2it)$ stays bounded ($1+2it$ is not a pole). The product would tend to $0$, a contradiction.
:::

Newman (1980) found a short way from here to the prime number theorem. Zagier (1997) gave a three-page exposition. The steps are:

1. **Chebyshev's bound** $\theta(x)=O(x)$. This is elementary: $\prod_{n<p\le2n}p$ divides $\binom{2n}n\le4^n$, so $\theta(2n)-\theta(n)\le n\log4$.
2. **Analytic input.** Let $\Phi(s)=\sum_p\frac{\log p}{p^s}$. Then $-\frac{\zeta'}\zeta(s)=\Phi(s)+h(s)$, with $h$ holomorphic for $\Re s>\frac12$. By the previous theorem and the simple pole of ζ at $1$, $\Phi(s)-\frac1{s-1}$ extends holomorphically to a neighbourhood of $\Re s\ge1$.
3. **Newman's analytic theorem.** Let $f:[0,\infty)\to\C$ be bounded and locally integrable, and suppose $g(z)=\int_0^\infty f(t)e^{-zt}\,\d t$ ($\Re z>0$) extends holomorphically to a neighbourhood of $\Re z\ge0$. Then $\int_0^\infty f(t)\,\d t$ converges and equals $g(0)$. The proof applies Cauchy's integral formula to $g(z)e^{zT}\big(1+\frac{z^2}{R^2}\big)\frac1z$ on the boundary of the region $\{|z|\le R,\ \Re z\ge-\delta\}$, with $\delta>0$ small enough that $g$ is holomorphic there. The factor $1+\frac{z^2}{R^2}$ makes the contributions of the arc $|z|=R$ small, and they are then estimated separately in $\Re z>0$ and $\Re z<0$.
4. **Conclusion.** Apply it to $f(t)=\theta(e^t)e^{-t}-1$, which is bounded by step 1, and whose Laplace transform is $\frac{\Phi(z+1)}{z+1}-\frac1z$, holomorphic on $\Re z\ge0$ by step 2. So $\int_1^\infty\frac{\theta(x)-x}{x^2}\,\d x$ converges. If $\theta(x)\ge\lambda x$ for some $\lambda>1$ and arbitrarily large $x$, then since $\theta$ is increasing, the integral over $[x,\lambda x]$ is at least a fixed positive amount, which contradicts convergence. A symmetric argument handles $\lambda<1$. So $\theta(x)\sim x$.

::: remark Zeros and the error term
The figure shows $\pi(x)$ much closer to $\mathrm{Li}(x)=\int_2^x\frac{\d t}{\log t}$ than to $\frac x{\log x}$. The size of $\pi(x)-\mathrm{Li}(x)$ is governed by the real parts of the nontrivial zeros. Through Riemann's explicit formula, each zero $\rho$ contributes an oscillating term of size about $x^{\Re\rho}$. The Riemann hypothesis is equivalent to $\pi(x)=\mathrm{Li}(x)+O(\sqrt x\log x)$: the primes are as regular as the zeros allow, if and only if all the zeros are on the critical line.
:::

## Exercises

::: exercise
Show that $\Gamma(n+\frac12)=\frac{(2n)!}{4^nn!}\sqrt\pi$, and compute the residue of $\Gamma$ at $s=-3$.
:::

::: solution
By the functional equation, $\Gamma(n+\frac12)=(n-\frac12)(n-\frac32)\cdots\frac12\,\Gamma(\frac12)=\frac{(2n-1)(2n-3)\cdots1}{2^n}\sqrt\pi=\frac{(2n)!}{2^n\cdot2^nn!}\sqrt\pi$. The residue at $-3$ is $\frac{(-1)^3}{3!}=-\frac16$.
:::

::: exercise
Use the functional equation to show $\zeta(0)=-\frac12$.
:::

::: solution
Near $s=0$: $\Gamma(\frac s2)=\frac2s+O(1)$, so $\Lambda(s)\approx\frac2s\zeta(0)$. On the other side, $\Lambda(1-s)=\pi^{-(1-s)/2}\Gamma(\frac{1-s}2)\zeta(1-s)\approx\pi^{-1/2}\sqrt\pi\cdot\big(-\frac1s\big)=-\frac1s$, using $\zeta(1-s)\approx\frac1{(1-s)-1}=-\frac1s$. Equating, $2\zeta(0)=-1$.
:::

::: exercise Reading the figure
In the Stirling figure, set $x=1$. How many correction terms give the best approximation, and what happens beyond? Then increase $x$ to $3$ and explain why the best number of terms grows.
:::

::: solution
At $x=1$ the error is smallest after a few terms and then grows rapidly, because $|B_{2k}|/(2k(2k-1))$ grows like $(2k-2)!/(2\pi)^{2k}$ while $x^{1-2k}=1$ gives no damping. The terms keep shrinking as long as the ratio of consecutive terms, roughly $\frac{(2k)^2}{(2\pi x)^2}$, is below $1$, i.e. for $k\lesssim\pi x$. So the optimal number of terms grows linearly in $x$, and the smallest error decreases exponentially in $x$.
:::

::: exercise
Show that $\sum_p\frac1p$ diverges, using the Euler product.
:::

::: solution
For real $s>1$, $\log\zeta(s)=\sum_p\sum_k\frac{p^{-ks}}k=\sum_pp^{-s}+O(1)$, since $\sum_p\sum_{k\ge2}p^{-k}<\infty$. As $s\to1^+$, $\zeta(s)\to\infty$, so $\sum_pp^{-s}\to\infty$. Since $\sum_pp^{-s}\le\sum_pp^{-1}$, the latter diverges.
:::

::: exercise Research direction
Using the phase portrait, locate the first zero of ζ on the critical line and estimate its height. Then explain why the argument principle (with the functional equation and Stirling's formula for the Γ factor) lets one count exactly how many zeros lie in the critical strip up to height $T$, and why this count can be compared with the number found on the critical line. This comparison is how the Riemann hypothesis has been verified numerically for very many zeros.
:::

::: solution
The first zero is at height about $14.13$, the first ring in the figure. Let $N(T)$ be the number of zeros with $0<\Im\rho\le T$. Apply the argument principle to $\Lambda$ (or ξ) on the boundary of the rectangle $[-1,2]\times[0,T]$. By the functional equation the integral over the left half is determined by the right half. On the right half, $\arg\Gamma$ is given by Stirling's formula and $\arg\zeta$ by direct evaluation. The result is $N(T)=\frac T{2\pi}\log\frac T{2\pi e}+O(\log T)$, and the error term can be computed exactly for any given $T$ from values of $\zeta$ on the boundary. Zeros *on* the line are detected by sign changes of a real function $Z(t)$ with $|Z(t)|=|\zeta(\frac12+it)|$. If the number of sign changes up to $T$ equals $N(T)$, every zero up to height $T$ is on the line and simple.
:::
