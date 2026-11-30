<script setup>
import BinomialPrimes from './components/BinomialPrimes.vue'
import ChebyshevBand from './components/ChebyshevBand.vue'
import MertensLab from './components/MertensLab.vue'
</script>

How many primes are there up to $x$? The prime number theorem answers $\pi(x)\sim x/\log x$, and its proof needs the zeta function as a function of a complex variable. Half a century before that proof, Chebyshev and Mertens showed how much can be extracted from unique factorisation alone. **One integer, the central binomial coefficient $\binom{2n}n$, is about $4^n$ and is built only from primes up to $2n$ in a controlled way. Its size traps $\pi(x)$ between two constant multiples of $x/\log x$, and its factorisation forces a prime between $n$ and $2n$.** The identity $\log=\Lambda*\mathbf 1$ from [Arithmetic Functions](/math/number-theory/arithmetic-functions) then gives Mertens' three theorems on $\sum\log p/p$, $\sum1/p$ and $\prod(1-1/p)$, the last with Euler's constant $\gamma$. The module ends with what these methods cannot prove.

Throughout, $p$ denotes a prime, sums and products over $p$ run over primes, and $\log$ is the natural logarithm.

## The Chebyshev functions

::: definition
For real $x$, the **prime-counting function** is $\pi(x)=\#\{p\le x\}$. The **Chebyshev functions** are
$$
\theta(x)=\sum_{p\le x}\log p,\qquad \psi(x)=\sum_{n\le x}\Lambda(n)=\sum_{p^k\le x,\ k\ge1}\log p ,
$$
where $\Lambda$ is the von Mangoldt function: $\Lambda(n)=\log p$ if $n=p^k$ with $k\ge1$, and $0$ otherwise.
:::

$\theta$ weighs each prime $p$ by $\log p$, and $\psi$ also counts the prime powers. The weight $\log p$ is natural for two reasons. First, $\log n=\sum_{d\mid n}\Lambda(d)$, which is unique factorisation written additively. Second, $\psi(x)=\log\operatorname{lcm}(1,2,\dots,\lfloor x\rfloor)$, because the exponent of $p$ in that least common multiple is the largest $k$ with $p^k\le x$, and that is the number of terms $\log p$ that $p$ contributes to $\psi(x)$. Grouping the terms of $\psi$ by the exponent $k$ gives
$$
\psi(x)=\sum_{k\ge1}\theta\big(x^{1/k}\big)=\theta(x)+\theta(\sqrt x)+\theta(\sqrt[3]x)+\cdots,
$$ (1)
a finite sum, since $\theta(y)=0$ for $y<2$.

::: proposition ψ and θ differ by O(√x log²x)
For $x\ge2$, $\displaystyle0\le\psi(x)-\theta(x)\le\frac{\sqrt x\,\log^2x}{2\log2}$.
:::

::: proof
Trivially $\theta(y)\le\pi(y)\log y\le y\log y$. In (1) the terms with $k\ge2$ are nonzero only for $2\le x^{1/k}$, that is for $k\le\log x/\log2$, and each is $\theta(x^{1/k})\le x^{1/k}\cdot\frac1k\log x\le\sqrt x\cdot\frac12\log x$.
:::

So $\theta$ and $\psi$ agree up to a term that is negligible against $x$. The next proposition says that $\pi(x)\log x$ also agrees with them to first order. For $x\ge2$ write
$$
\lambda_\pi(x)=\frac{\pi(x)\log x}x,\qquad\lambda_\theta(x)=\frac{\theta(x)}x,\qquad\lambda_\psi(x)=\frac{\psi(x)}x .
$$

::: proposition Three normalisations with the same limits
$\lambda_\pi$, $\lambda_\theta$ and $\lambda_\psi$ have the same $\liminf$ and the same $\limsup$ as $x\to\infty$ (in $[0,\infty]$). In particular
$$
\pi(x)\sim\frac x{\log x}\iff\theta(x)\sim x\iff\psi(x)\sim x .
$$
:::

::: proof
For $\theta$ and $\psi$: by the previous proposition $\lambda_\psi-\lambda_\theta\to0$.

For $\pi$ and $\theta$: on one side $\theta(x)\le\pi(x)\log x$, so $\lambda_\theta\le\lambda_\pi$. On the other side, for $2\le y\le x$, every prime in $(y,x]$ contributes at least $\log y$ to $\theta(x)$, so
$$
\theta(x)\ge\big(\pi(x)-\pi(y)\big)\log y\ge\big(\pi(x)-y\big)\log y .
$$
Take $y=x/\log^2x$, which is $\ge2$ for large $x$. Then $\pi(x)\le y+\theta(x)/\log y$, and multiplying by $\log x/x$,
$$
\lambda_\pi(x)\le\frac1{\log x}+\lambda_\theta(x)\,\frac{\log x}{\log x-2\log\log x} .
$$
The first term tends to $0$ and the fraction tends to $1$. So $\liminf\lambda_\pi\le\liminf\lambda_\theta$ and $\limsup\lambda_\pi\le\limsup\lambda_\theta$, and with $\lambda_\theta\le\lambda_\pi$ the limits agree.
:::

The prime number theorem in the form $\theta(x)\sim x$ is proved in [The Gamma and Zeta Functions](/math/complex-analysis/gamma-and-zeta). This module proves only that the common $\liminf$ and $\limsup$ lie in $[\log2,\log4]$. In practice $\theta$ and $\psi$ are the convenient functions to estimate, and $\pi$ follows from them.

## Chebyshev's bounds

::: intuition
$\binom{2n}n$ is the largest of the $2n+1$ binomial coefficients, which add up to $4^n$, so it is about $4^n$ up to a factor of order $n$. All its prime factors are at most $2n$, every prime in $(n,2n]$ divides it, and no prime power dividing it exceeds $2n$. The first fact bounds $\theta$ from above. The last bounds $\psi$ from below.
:::

::: lemma Size of the central binomial coefficient
For $n\ge1$, $\displaystyle\frac{4^n}{2n}\le\binom{2n}n\le4^n$.
:::

::: proof
The $2n+1$ terms of $(1+1)^{2n}=\sum_k\binom{2n}k$ are positive and sum to $4^n$, which gives the upper bound. Merge the two end terms $\binom{2n}0+\binom{2n}{2n}=2\le\binom{2n}n$ into one. This leaves $2n$ terms that sum to $4^n$, each at most $\binom{2n}n$.
:::

::: theorem Legendre's formula
For a prime $p$ and $n\ge1$, the exponent of $p$ in $n!$ is $\displaystyle v_p(n!)=\sum_{k\ge1}\Big\lfloor\frac n{p^k}\Big\rfloor$. Consequently, the exponent of $p$ in $\binom{2n}n$ is
$$
v_p=\sum_{k\ge1}\Big(\Big\lfloor\frac{2n}{p^k}\Big\rfloor-2\Big\lfloor\frac n{p^k}\Big\rfloor\Big),
$$
and every term of this sum is $0$ or $1$, and is $0$ when $p^k>2n$.
:::

::: proof
$v_p(n!)=\sum_{m\le n}v_p(m)$, and $v_p(m)$ is the number of $k\ge1$ with $p^k\mid m$. Exchanging the two counts, $v_p(n!)=\sum_{k\ge1}\#\{m\le n:p^k\mid m\}=\sum_k\lfloor n/p^k\rfloor$. Then $v_p\binom{2n}n=v_p((2n)!)-2v_p(n!)$. For real $y$, $\lfloor2y\rfloor-2\lfloor y\rfloor$ is $0$ or $1$, according as the fractional part of $y$ is below $\frac12$ or not. If $p^k>2n$, both floors are $0$.
:::

::: corollary The four groups of primes
Let $n\ge1$ and let $p\le2n$ be prime, with exponent $v_p$ in $\binom{2n}n$.

1. $p^{v_p}\le2n$.
2. If $p>\sqrt{2n}$, then $v_p\le1$.
3. If $n<p\le2n$, then $v_p=1$.
4. If $n\ge3$ and $\frac{2n}3<p\le n$, then $v_p=0$.
:::

::: proof
(1) Only the terms with $p^k\le2n$ can be nonzero, and each is at most $1$, so $v_p\le\max\{k:p^k\le2n\}$. (2) follows from (1), since $p^2>2n$. (3) $p$ divides $(2n)!$ once and does not divide $n!$. (4) Here $p>\frac{2n}3\ge2$, so $p\ge3$ and $p^2\ge3p>2n$. Only $k=1$ remains, and $2\le\frac{2n}p<3$, $1\le\frac np<\frac32$, so the term is $2-2\cdot1=0$.
:::

The figure in the next section plots these exponents. The upper bound for $\theta$ comes from a related binomial coefficient, by induction.

::: lemma Primorial bound
For every $x\ge1$, $\displaystyle\prod_{p\le x}p<4^x$, that is, $\theta(x)<x\log4$.
:::

::: proof
It suffices to show $\prod_{p\le m}p\le4^{m-1}$ for integers $m\ge1$, then take $m=\lfloor x\rfloor$. For $m=1$ and $m=2$ this reads $1\le1$ and $2\le4$. For even $m>2$, $m$ is not prime and the claim follows from the case $m-1$. For odd $m=2k+1\ge3$: every prime $p$ with $k+1<p\le2k+1$ divides $\binom{2k+1}k=\frac{(2k+1)!}{k!\,(k+1)!}$, because it divides the numerator and not the denominator. And $\binom{2k+1}k=\binom{2k+1}{k+1}$ are two equal terms of $(1+1)^{2k+1}$, so $\binom{2k+1}k\le4^k$. With the induction hypothesis for $k+1$,
$$
\prod_{p\le2k+1}p\le\prod_{p\le k+1}p\cdot\binom{2k+1}k\le4^k\cdot4^k=4^{m-1}.
$$
:::

::: theorem Chebyshev bounds
For all $x\ge2$,
$$
\theta(x)<x\log4,\qquad\psi(x)\ge(x-2)\log2-\log x,
$$
$$
\frac{(x-2)\log2}{\log x}-1\le\pi(x)\le4\log2\,\frac x{\log x}+\sqrt x .
$$
Consequently, for each of $\lambda=\lambda_\pi,\lambda_\theta,\lambda_\psi$,
$$
\log2\le\liminf_{x\to\infty}\lambda(x)\le\limsup_{x\to\infty}\lambda(x)\le\log4 .
$$
:::

::: proof
The bound for $\theta$ is the lemma. For the lower bounds, let $n=\lfloor x/2\rfloor\ge1$, so $2n>x-2$. Write $\binom{2n}n=\prod_{p\le2n}p^{v_p}$. Since $p^{v_p}\le2n$, the exponent $v_p$ is at most the number of $k\ge1$ with $p^k\le2n$, and the sum of $\log p$ over those $k$ is the contribution of $p$ to $\psi(2n)$. With the size lemma,
$$
\psi(x)\ge\psi(2n)\ge\log\binom{2n}n\ge n\log4-\log(2n)>(x-2)\log2-\log x .
$$
Likewise each of the $\pi(2n)$ factors $p^{v_p}$ is at most $2n$, so $\frac{4^n}{2n}\le(2n)^{\pi(2n)}$, that is $\pi(x)\ge\pi(2n)\ge\frac{n\log4}{\log2n}-1\ge\frac{(x-2)\log2}{\log x}-1$.

For the upper bound on $\pi$, the primes in $(\sqrt x,x]$ contribute at least $\frac12\log x$ each to $\theta(x)$, so $\theta(x)\ge(\pi(x)-\sqrt x)\frac12\log x$, and $\pi(x)\le\frac{2\theta(x)}{\log x}+\sqrt x<\frac{2x\log4}{\log x}+\sqrt x$.

The limits: $\lambda_\theta<\log4$ gives $\limsup\lambda_\theta\le\log4$, and the bound for $\psi$ gives $\liminf\lambda_\psi\ge\log2$. By the proposition on the three normalisations, both bounds hold for all three.
:::

<ChebyshevBand />

The figure shows the band and how much room it leaves: all three ratios are visibly near $1$, and $\lambda_\pi$ approaches $1$ slowly from above. The proof loses a constant factor in each direction, $\log4\approx1.39$ above and $1/\log2\approx1.44$ below. The upper bound loses it because $\binom{2n}n$ also contains small primes to high powers, and the lower bound because a prime $p\le2n$ may divide $\binom{2n}n$ to a power far below $2n$, or not at all.

::: remark Chebyshev's constants
Chebyshev's *Mémoire sur les nombres premiers* (1852) replaced $\binom{2n}n$ by a finer combination of factorials and obtained $(A+o(1))\,\frac x{\log x}\le\pi(x)\le(\frac65A+o(1))\,\frac x{\log x}$, with
$$
A=\log\frac{2^{1/2}\,3^{1/3}\,5^{1/5}}{30^{1/30}}=0.92129\ldots,\qquad\frac65A=1.10555\ldots
$$
These are the dashed lines in the figure. In the same memoir he derived Bertrand's postulate from such bounds. Closing the band completely is the prime number theorem.
:::

## Bertrand's postulate

Joseph Bertrand conjectured in 1845 that for every $n>1$ there is a prime strictly between $n$ and $2n$, and Chebyshev proved it in 1852. The proof below is the one Erdős published in 1932. It uses the four groups of primes in $\binom{2n}n$: if no prime lay in $(n,2n]$, then $\binom{2n}n$ would be built only from primes up to $\frac{2n}3$, and it would be too small.

<BinomialPrimes />

::: theorem Bertrand's postulate
For every integer $n\ge1$ there is a prime $p$ with $n<p\le2n$.
:::

::: proof
*Small $n$.* The numbers $2,3,5,7,13,23,43,83,163,317,631$ are primes, each less than twice the one before. Let $1\le n<631$, and let $q$ be the first number of this list that exceeds $n$. If $q=2$, then $n=1$ and $p=2$ works. Otherwise the number before $q$ is at most $n$, so $n<q<2n$.

*Large $n$.* Let $n\ge631$, and suppose there is no prime in $(n,2n]$. By the corollary, the primes in $(\frac{2n}3,n]$ do not divide $\binom{2n}n$ either. So $\binom{2n}n$ is a product of two parts:

- the primes $p\le\sqrt{2n}$: there are at most $\sqrt{2n}$ of them, and each factor $p^{v_p}$ is at most $2n$, so this part is at most $(2n)^{\sqrt{2n}}$;
- the primes $\sqrt{2n}<p\le\frac{2n}3$: each appears at most once, so this part is at most $\prod_{p\le2n/3}p<4^{2n/3}$, by the primorial bound.

With the size lemma, $\frac{4^n}{2n}<(2n)^{\sqrt{2n}}\,4^{2n/3}$, that is, $\frac n3\log4<\big(1+\sqrt{2n}\big)\log(2n)$. Put $t=\sqrt{2n}$, so $t\ge35$. The inequality becomes $g(t)<0$, where
$$
g(t)=t^2\log2-6(1+t)\log t .
$$
But $g(32)=1024\log2-198\log32>709-687>0$, and $g'(t)=2t\log2-6\log t-6-\frac6t$ is positive at $t=32$ (it is above $44-21-6-1>0$) and increasing for $t\ge9$, since $g''(t)=2\log2-\frac6t+\frac6{t^2}>0$ there. So $g>0$ for all $t\ge32$, a contradiction.
:::

The analytic step is crude: the figure shows that the inequality already fails from $n=468$ on, so the list of primes could stop earlier. The real content is the shaded zone of the figure. For $n\ge3$, no prime in $(\frac{2n}3,n]$ divides $\binom{2n}n$, so without primes in $(n,2n]$ all the large prime factors would have to be crowded into $(\sqrt{2n},\frac{2n}3]$, and there is not enough room for them there.

::: remark Sharpness
This argument gives the factor $2$ and no better, but $2$ is not the truth. The prime number theorem implies that for every $\epsilon>0$ there is a prime in $(n,(1+\epsilon)n]$ for all large $n$, since $\pi((1+\epsilon)x)-\pi(x)\sim\epsilon\,x/\log x\to\infty$. For a fixed $\epsilon$, small $n$ can fail: there is no prime in $(7,\frac32\cdot7]$. Erdős also proved in 1934 that for each $k$ there are at least $k$ primes in $(n,2n]$ for all large $n$. This also follows from Chebyshev's constants, since $2A>\frac65A$ makes $\pi(2n)-\pi(n)\ge(2A-\frac65A+o(1))\frac n{\log n}\to\infty$. In 1919 Ramanujan had given a simpler proof than Chebyshev's, using properties of the Gamma function.
:::

## Mertens' three theorems

The Chebyshev bounds say that the primes have density about $1/\log x$ near $x$, up to a constant factor. Mertens (1874) showed that this is enough to evaluate sums over primes weighted by $1/p$ with an error $O(1)$ or better, without knowing the constant. His starting point is $\log=\Lambda*\mathbf 1$ summed over $n\le x$.

::: lemma Logarithm of the factorial
For $x\ge2$: $\displaystyle\log\lfloor x\rfloor!=\sum_{n\le x}\log n=x\log x-x+O(\log x)$, and
$$
\log\lfloor x\rfloor!=\sum_{d\le x}\Lambda(d)\Big\lfloor\frac xd\Big\rfloor .
$$
:::

::: proof
Let $N=\lfloor x\rfloor$. Since $\log$ is increasing, $\int_{n-1}^n\log t\,\d t\le\log n\le\int_n^{n+1}\log t\,\d t$. Summing the left inequality over $2\le n\le N$ and the right one over $1\le n\le N-1$ gives
$$
\int_1^N\log t\,\d t\le\log N!\le\int_1^N\log t\,\d t+\log N ,
$$
with $\int_1^N\log t\,\d t=N\log N-N+1$. Replacing $N$ by $x$ changes $N\log N-N$ by at most $\log x+1$, since the derivative of $t\log t-t$ is $\log t$. For the second formula, $\log n=\sum_{d\mid n}\Lambda(d)$, and $d\le x$ divides exactly $\lfloor x/d\rfloor$ integers $n\le x$.
:::

The second formula is Legendre's formula again, since $\sum_{p^k\le x}\lfloor x/p^k\rfloor\log p=\sum_pv_p(\lfloor x\rfloor!)\log p$.

::: theorem Mertens' first theorem
For $x\ge2$,
$$
\sum_{n\le x}\frac{\Lambda(n)}n=\log x+O(1),\qquad\sum_{p\le x}\frac{\log p}p=\log x+O(1).
$$
:::

::: proof
Write $\lfloor x/d\rfloor=x/d-\{x/d\}$ with $0\le\{x/d\}<1$. By the lemma,
$$
x\sum_{d\le x}\frac{\Lambda(d)}d=\log\lfloor x\rfloor!+\sum_{d\le x}\Lambda(d)\Big\{\frac xd\Big\}=x\log x-x+O(\log x)+O\big(\psi(x)\big).
$$
By the Chebyshev bounds and the comparison of $\psi$ with $\theta$, $\psi(x)=O(x)$. Dividing by $x$ gives the first formula. The two sums differ by the prime powers $p^k$ with $k\ge2$, which contribute at most
$$
\sum_p\log p\sum_{k\ge2}p^{-k}=\sum_p\frac{\log p}{p(p-1)}\le\sum_{n\ge2}\frac{\log n}{n(n-1)}<\infty .
$$
:::

The figure below plots $\sum_{p\le x}\log p/p-\log x$ (the preset *Mertens 1*): it stays between $-2$ and $0$ up to $10^7$. Mertens himself proved that its absolute value never exceeds $2$, at every integer $x\ge2$.

To pass from $\log p/p$ to $1/p$ we need summation by parts in integral form.

::: lemma Partial summation
Let $(a_n)_{n\ge1}$ be complex numbers, $A(t)=\sum_{n\le t}a_n$, and let $f$ be continuously differentiable on $[y,x]$, with $0<y<x$. Then
$$
\sum_{y<n\le x}a_nf(n)=A(x)f(x)-A(y)f(y)-\int_y^xA(t)f'(t)\,\d t .
$$
:::

::: proof
For $y<n\le x$, $f(n)=f(x)-\int_n^xf'(t)\,\d t$. Multiply by $a_n$ and sum. The finite sum and the integral can be exchanged, and $\sum_{y<n\le t}a_n=A(t)-A(y)$:
$$
\sum_{y<n\le x}a_nf(n)=\big(A(x)-A(y)\big)f(x)-\int_y^x\big(A(t)-A(y)\big)f'(t)\,\d t .
$$
Expanding $A(y)\int_y^xf'(t)\,\d t=A(y)\big(f(x)-f(y)\big)$ gives the formula.
:::

As a first use, here is a theorem of Chebyshev that makes the conjecture $\pi(x)\sim x/\log x$ the only possible asymptotic of this shape.

::: corollary If π(x) log x / x has a limit, the limit is 1
If $\theta(x)/x\to c$ as $x\to\infty$, then $c=1$. The same holds for $\pi(x)\log x/x$ and for $\psi(x)/x$.
:::

::: proof
Apply partial summation with $a_n=\log n$ if $n$ is prime and $0$ otherwise (so $A=\theta$), $f(t)=1/t$, $y=1$:
$$
\sum_{p\le x}\frac{\log p}p=\frac{\theta(x)}x+\int_1^x\frac{\theta(t)}{t^2}\,\d t .
$$
Given $\epsilon>0$, choose $T$ with $|\theta(t)/t-c|<\epsilon$ for $t\ge T$. Then $\int_T^x\frac{\theta(t)}{t^2}\d t$ lies within $\epsilon\log x$ of $c\log(x/T)$, and $\int_1^T$ is a constant. So the right side is $c\log x+o(\log x)$, while Mertens' first theorem says that the left side is $\log x+O(1)$. Hence $c=1$. By the proposition on the three normalisations, a limit of $\pi(x)\log x/x$ or of $\psi(x)/x$ is also a limit of $\theta(x)/x$.
:::

::: theorem Mertens' second theorem
There is a constant $M$ such that, for $x\ge2$,
$$
\sum_{p\le x}\frac1p=\log\log x+M+O\Big(\frac1{\log x}\Big).
$$
With $R(t)=\sum_{p\le t}\frac{\log p}p-\log t$, the constant is $M=1-\log\log2+\int_2^\infty\frac{R(t)}{t\log^2t}\,\d t$.
:::

::: proof
Let $a_n=\log n/n$ if $n$ is prime and $0$ otherwise, so $A(t)=\log t+R(t)$ for $t\ge2$, $A(t)=0$ for $t<2$, and $|R(t)|\le K$ by the first theorem. Partial summation with $f(t)=1/\log t$ on $[\frac32,x]$ gives
$$
\sum_{p\le x}\frac1p=\frac{A(x)}{\log x}+\int_2^x\frac{A(t)}{t\log^2t}\,\d t=1+\frac{R(x)}{\log x}+\int_2^x\frac{\d t}{t\log t}+\int_2^x\frac{R(t)}{t\log^2t}\,\d t .
$$
The first integral is $\log\log x-\log\log2$. The second converges absolutely as $x\to\infty$, since $|R(t)|/(t\log^2t)\le K/(t\log^2t)$, and its tail is $\int_x^\infty\le K/\log x$. Together with $|R(x)|/\log x\le K/\log x$, this is the statement.
:::

The number $M=0.2614972128\ldots$ is the **Meissel–Mertens constant**. In particular $\sum1/p$ diverges, like $\log\log x$: extremely slowly, since $\log\log10^{7}\approx2.78$.

<MertensLab />

### The product and Euler's constant

Taking logarithms turns the product $\prod(1-1/p)$ into $-\sum1/p$ plus a convergent correction, so the second theorem determines the product up to a constant factor. That the factor is exactly $e^{-\gamma}$ is the surprise of the third theorem.

::: theorem Mertens' third theorem
For $x\ge2$,
$$
\prod_{p\le x}\Big(1-\frac1p\Big)=\frac{e^{-\gamma}}{\log x}\Big(1+O\Big(\frac1{\log x}\Big)\Big),
$$
where $\gamma=0.5772\ldots$ is the Euler–Mascheroni constant. Equivalently, $M=\gamma+\sum_p\big(\log(1-\frac1p)+\frac1p\big)$.
:::

The proof has two steps. The first gives the form of the result with an unknown constant. The second identifies the constant by looking at $\zeta(s)$ as $s\to1^+$. We use one fact about the Gamma function:
$$
\int_0^\infty e^{-u}\log u\,\d u=\Gamma'(1)=-\gamma .
$$ (2)
Differentiating $\Gamma(s)=\int_0^\infty e^{-u}u^{s-1}\,\d u$ under the integral gives the integral. The value follows from the logarithmic derivative of the product $\frac1{\Gamma(s)}=se^{\gamma s}\prod_{n\ge1}(1+\frac sn)e^{-s/n}$ quoted in [The Gamma and Zeta Functions](/math/complex-analysis/gamma-and-zeta): at $s=1$, $-\frac{\Gamma'(1)}{\Gamma(1)}=1+\gamma+\sum_{n\ge1}\big(\frac1{n+1}-\frac1n\big)=\gamma$.

::: proof
*Step 1: the form.* For $0<u\le\frac12$, $-\log(1-u)=u+c(u)$ with $c(u)=\sum_{k\ge2}u^k/k$ and $0\le c(u)\le u^2$. Let $C=\sum_pc(1/p)$, a convergent series of positive terms, whose tail over $p>x$ is at most $\sum_{n>x}\frac1{n^2}\le\frac2x$. Then by the second theorem
$$
-\log\prod_{p\le x}\Big(1-\frac1p\Big)=\sum_{p\le x}\frac1p+C-\sum_{p>x}c(1/p)=\log\log x+M+C+O\Big(\frac1{\log x}\Big).
$$
Exponentiating, $\prod_{p\le x}(1-\frac1p)=\frac{e^{-(M+C)}}{\log x}\big(1+O(\frac1{\log x})\big)$, because $e^{h}=1+O(h)$ for bounded $h$. It remains to show $M+C=\gamma$.

*Step 2: the constant.* Let $\delta>0$. We evaluate $\sum_pp^{-1-\delta}$ in two ways and let $\delta\to0^+$.

(a) *Through $\zeta$.* Comparing the sum with the integral of the decreasing function $t^{-1-\delta}$ gives $\frac1\delta\le\zeta(1+\delta)\le1+\frac1\delta$. By the Euler product, proved in [Arithmetic Functions](/math/number-theory/arithmetic-functions),
$$
\log\zeta(1+\delta)=\sum_p-\log\big(1-p^{-1-\delta}\big)=\sum_pp^{-1-\delta}+\sum_pc\big(p^{-1-\delta}\big).
$$
Since $c$ is increasing, the last series increases to $C$ as $\delta\to0^+$, by monotone convergence for series of positive terms. And $\log\zeta(1+\delta)=\log\frac1\delta+O(\delta)$. So
$$
\sum_pp^{-1-\delta}=\log\frac1\delta-C+o(1).
$$

(b) *Through Mertens' second theorem.* Write $S(t)=\sum_{p\le t}\frac1p=\log\log t+M+E(t)$, with $|E(t)|\le K/\log t$ for $t\ge2$. Partial summation with $a_p=1/p$ and $f(t)=t^{-\delta}$, and then $x\to\infty$ (note $S(x)x^{-\delta}\to0$), gives
$$
\sum_pp^{-1-\delta}=\delta\int_2^\infty S(t)\,t^{-1-\delta}\,\d t .
$$
Substitute $t=e^{u/\delta}$, so that $t^{-\delta}=e^{-u}$, $\frac{\d t}t=\frac{\d u}\delta$ and $\log t=\frac u\delta$, with $u$ running from $a=\delta\log2$ to $\infty$. The three parts of $S$ give:

- $\log\log t$: $\displaystyle\int_a^\infty\log\frac u\delta\,e^{-u}\,\d u=2^{-\delta}\log\frac1\delta+\int_a^\infty e^{-u}\log u\,\d u=\log\frac1\delta-\gamma+o(1)$, by (2), since $2^{-\delta}\log\frac1\delta=\log\frac1\delta+o(1)$;
- $M$: $M\int_a^\infty e^{-u}\,\d u=M2^{-\delta}=M+o(1)$;
- $E$: at most $\displaystyle K\int_a^\infty\frac\delta ue^{-u}\,\d u\le K\delta\Big(\log\frac1a+1\Big)\to0$.

So $\sum_pp^{-1-\delta}=\log\frac1\delta-\gamma+M+o(1)$. Comparing with (a), $-C=-\gamma+M$, that is, $M+C=\gamma$.
:::

The equivalent form $M=\gamma+\sum_p(\log(1-\frac1p)+\frac1p)$ is how the figure computes $M$: the series converges fast, and its tail beyond $P$ is below $1/P$.

::: remark The sieve heuristic fails by a factor e^γ/2
An integer $n\le x$ is prime (for $n>\sqrt x$) if and only if no prime $p\le\sqrt x$ divides it. If these events were independent with probabilities $1-\frac1p$, the number of primes up to $x$ would be about $x\prod_{p\le\sqrt x}(1-\frac1p)$. By the third theorem with $\sqrt x$ in place of $x$, this is about $2e^{-\gamma}x/\log x\approx1.123\,x/\log x$, while the prime number theorem says $\pi(x)\sim x/\log x$. The heuristic overestimates by the factor $2e^{-\gamma}$. The divisibility events are not independent for so many primes at this scale: the inclusion–exclusion count behind them has $2^{\pi(\sqrt x)}$ terms, each with a rounding error, and these errors are not negligible. The preset *Sieve heuristic* of the figure shows the ratio drifting from above $1$ to below it, on its slow way to $e^\gamma/2\approx0.891$. Sieve theory is the study of exactly these errors.
:::

## What elementary methods cannot reach

Everything above uses only unique factorisation, binomial coefficients and calculus, and it falls short of the prime number theorem in precise ways.

- **The band does not close.** The bounds give $\log2\le\liminf\lambda\le\limsup\lambda\le\log4$, and Chebyshev's corollary says that *if* $\lim\lambda$ exists, it is $1$. The existence of the limit is the whole difficulty. It is proved in [The Gamma and Zeta Functions](/math/complex-analysis/gamma-and-zeta), through the non-vanishing of $\zeta(1+it)$.
- **Mertens' first remainder.** The first theorem gives $\sum_{p\le x}\log p/p-\log x=O(1)$. The prime number theorem implies that this difference converges to a constant, and the figure shows it settling near $-1.33$. Partial summation alone cannot decide that it converges.
- **Signs.** On the range of the figure, $\sum_{p\le x}\frac1p-\log\log x-M$ is positive and $e^\gamma\log x\prod_{p\le x}(1-\frac1p)$ is below $1$. Guy Robin proved in 1983 that both differences change sign infinitely often. As with many questions about primes, numerical evidence up to $10^7$ says little about the truth for all $x$.

::: remark Elementary proofs of the prime number theorem
"Elementary" here means without complex analysis, not easy. In 1949 Atle Selberg and Paul Erdős found proofs of the prime number theorem of this kind, starting from an elementary asymptotic formula proved by Selberg. They need ideas well beyond this module. The analytic method extends with characters to primes in arithmetic progressions, the subject of the planned [Primes in Arithmetic Progressions](/math/number-theory/dirichlet-theorem) module.
:::

## Exercises

::: exercise
Use Legendre's formula to factor $\binom{20}{10}=184756$. Sort its prime factors into the four groups of the corollary for $n=10$, and check with the preset $n=10$ of the binomial figure.
:::

::: solution
$v_2=(10+5+2+1)-2(5+2+1)=2$, $v_3=(6+2)-2(3+1)=0$, $v_5=4-2\cdot2=0$, $v_7=2-2\cdot1=0$, and $v_p=1$ for $p=11,13,17,19$. So $\binom{20}{10}=2^2\cdot11\cdot13\cdot17\cdot19$. Here $\sqrt{20}\approx4.47$ and $\frac{20}3\approx6.67$: the small primes are $2,3$ (exponents $2,0$, and $2^2=4\le20$), the middle group is $\{5\}$ (exponent $0$), the empty zone $(6.67,10]$ contains $7$ (exponent $0$, as the corollary requires), and the large primes are $11,13,17,19$, each to the first power.
:::

::: exercise
In the Chebyshev figure, the curve $\pi(x)\log x/x$ is highest near the left edge. Its maximum over all $x\ge2$ is $1.25506\ldots$, attained at $x=113$, where $\pi(113)=30$. Why does this not contradict Chebyshev's upper constant $1.10555$?
:::

::: solution
Chebyshev's constants bound $\pi(x)\log x/x$ only for large $x$, up to an $o(1)$ term: they are bounds for the $\liminf$ and $\limsup$, not for every $x$. Near $x=113$ the ratio is $30\log113/113\approx1.255$, and the figure shows it decreasing towards $1$ afterwards. Our own explicit bound $\pi(x)\le4\log2\,x/\log x+\sqrt x$ holds for all $x\ge2$, and it is far above the curve.
:::

::: exercise
Show that $n!$ is not a perfect square for any $n\ge2$.
:::

::: solution
By Bertrand's postulate applied to $\lfloor n/2\rfloor$ (for $n\ge2$), there is a prime $p$ with $\lfloor n/2\rfloor<p\le2\lfloor n/2\rfloor\le n$. Then $2p>n$, so $p$ is the only multiple of $p$ in $\{1,\dots,n\}$, and $v_p(n!)=1$ is odd.
:::

::: exercise
Show that $\displaystyle\prod_{p\le x}\Big(1-\frac1p\Big)^{-1}\ge\sum_{n\le x}\frac1n\ge\log x$ for $x\ge1$, and deduce $\sum_{p\le x}\frac1p\ge\log\log x-1$ for $x\ge2$. How does the first bound compare with the third theorem?
:::

::: solution
Each factor is $\sum_{k\ge0}p^{-k}$. Expanding the finite product of these series gives $\sum1/n$ over all $n$ whose prime factors are all $\le x$, by unique factorisation, and this includes every $n\le x$. And $\sum_{n\le x}\frac1n\ge\int_1^{\lfloor x\rfloor+1}\frac{\d t}t\ge\log x$. Taking logarithms, $\log\log x\le\sum_{p\le x}-\log(1-\frac1p)=\sum_{p\le x}\frac1p+\sum_{p\le x}c(1/p)$, and $\sum_pc(1/p)\le\sum_p\frac1{p^2}<\sum_{n\ge2}\frac1{n(n-1)}=1$. The third theorem says that the product is asymptotic to $e^\gamma\log x\approx1.781\log x$, so the elementary bound is off only by the constant factor $e^\gamma$.
:::

::: exercise
Assume the prime number theorem. Show that $\displaystyle\frac{\pi(x)}{x\prod_{p\le\sqrt x}(1-1/p)}\to\frac{e^\gamma}2$, and check the trend in the preset *Sieve heuristic* of the Mertens figure.
:::

::: solution
By the third theorem at $\sqrt x$, $x\prod_{p\le\sqrt x}(1-\frac1p)\sim\frac{e^{-\gamma}x}{\log\sqrt x}=\frac{2e^{-\gamma}x}{\log x}$. Dividing $\pi(x)\sim\frac x{\log x}$ by it gives $\frac{e^\gamma}2\approx0.8905$. The figure shows the ratio about $0.99$ at $10^5$, $0.97$ at $10^6$ and $0.95$ at $10^7$. It converges slowly, because $\pi(x)\log x/x$ itself approaches $1$ only like $1+1/\log x$.
:::
