<script setup>
import PSeriesBounds from './components/PSeriesBounds.vue'
import RearrangementLab from './components/RearrangementLab.vue'
</script>

An infinite sum is not a sum. It is the **limit of the sequence of partial sums**, and the familiar laws of addition survive the passage to the limit only under hypotheses. Associativity can fail: $1-1+1-1+\cdots$. Most strikingly, commutativity can fail too. **Whether the order of the terms matters is decided by absolute convergence.** Rearranging an absolutely convergent series never changes its sum. Rearranging a conditionally convergent one can make it converge to *any* prescribed number (Riemann). This module develops the convergence tests and proves both theorems.

## Series as limits

::: definition
Given real numbers $(a_n)_{n\ge1}$, the **series** $\sum a_n$ is the sequence of partial sums $S_N=\sum_{n=1}^Na_n$. It **converges** to $S$, written $\sum_{n=1}^\infty a_n=S$, if $S_N\to S$. Otherwise it diverges.
:::

::: proposition
1. (Term test) If $\sum a_n$ converges, then $a_n\to0$.
2. (Cauchy criterion) $\sum a_n$ converges if and only if $\forall\eps>0\ \exists N\ \forall m>n\ge N:\ \big|\sum_{k=n+1}^{m}a_k\big|<\eps$.
3. (Geometric series) For $|r|<1$, $\sum_{n\ge0}r^n=\frac1{1-r}$. For $|r|\ge1$ the series diverges.
:::

::: proof
(2) is the Cauchy criterion for $(S_N)$, since $S_m-S_n=\sum_{k=n+1}^ma_k$. (1) is the case $m=n+1$. (3): $S_N=\frac{1-r^{N+1}}{1-r}$, and $r^{N+1}\to0$ for $|r|<1$. For $|r|\ge1$ the term test fails.
:::

::: theorem Oresme
The harmonic series $\sum\frac1n$ diverges, although its terms tend to $0$.
:::

::: proof
Group the terms in blocks $[2^{j}+1,2^{j+1}]$. Each block has $2^j$ terms, each at least $2^{-(j+1)}$, so each block contributes at least $\frac12$. Hence $S_{2^k}\ge1+\frac k2\to\infty$.
:::

## Series of non-negative terms

If $a_n\ge0$, the partial sums increase. By monotone convergence, $\sum a_n$ converges **if and only if its partial sums are bounded**. Every test for non-negative series is a way of bounding the partial sums.

::: theorem Comparison tests
Let $0\le a_n\le b_n$ for all large $n$. If $\sum b_n$ converges, so does $\sum a_n$. If $\sum a_n$ diverges, so does $\sum b_n$. If $a_n,b_n>0$ and $a_n/b_n\to c\in(0,\infty)$, then the two series converge or diverge together.
:::

::: proof
The partial sums of $\sum a_n$ are bounded by those of $\sum b_n$, up to finitely many terms. For the limit form, eventually $\frac c2b_n\le a_n\le2cb_n$.
:::

::: theorem Cauchy condensation
If $a_n\ge0$ is decreasing, then $\sum a_n$ converges if and only if $\sum 2^ka_{2^k}$ converges.
:::

::: proof
Group the terms into blocks of indices $[2^k,2^{k+1})$, which have $2^k$ terms. Since $a$ is decreasing, each block lies between $2^ka_{2^{k+1}}$ and $2^ka_{2^k}$. Summing,
$$
\tfrac12\sum_{k\ge1}2^{k}a_{2^{k}}\le\sum_{n\ge1}a_n\le\sum_{k\ge0}2^ka_{2^k}.
$$
:::

::: corollary p-series
$\sum n^{-p}$ converges if and only if $p>1$.
:::

::: proof
For $p\le0$ the term test fails. For $p>0$, condensation gives $\sum2^k2^{-kp}=\sum(2^{1-p})^k$, a geometric series that converges iff $2^{1-p}<1$, i.e. $p>1$.
:::

<PSeriesBounds />

The figure shows the sharper quantitative picture given by the **integral test** (proved in the Riemann integral module): for decreasing $f\ge0$, $\int_1^{N+1}f\le\sum_{n\le N}f(n)\le f(1)+\int_1^Nf$. At $p=1$ the harmonic sums grow like $\log N$. That is unbounded, but so slowly that $S_{10^{4}}\approx9.79$.

::: theorem Root and ratio tests
Let $\rho=\limsup|a_n|^{1/n}$. If $\rho<1$, $\sum a_n$ converges absolutely. If $\rho>1$, it diverges. If $a_n\ne0$ and $\limsup\big|\frac{a_{n+1}}{a_n}\big|<1$, the series converges absolutely. If $\big|\frac{a_{n+1}}{a_n}\big|\ge1$ for all large $n$, it diverges.
:::

::: proof
Root test: choose $r\in(\rho,1)$. By the characterisation of $\limsup$, $|a_n|^{1/n}<r$ eventually, so $|a_n|<r^n$, and we compare with a geometric series. If $\rho>1$, then $|a_n|>1$ infinitely often and the term test fails. Ratio test: eventually $|a_{n+1}|\le r|a_n|$, so $|a_n|\le Cr^n$. If the ratio is $\ge 1$ eventually, $|a_n|$ does not tend to $0$.
:::

::: remark
Both tests are inconclusive when the limit is $1$: every $p$-series has $\rho=1$ and ratio $\to1$. The root test is strictly stronger, because $\liminf\big|\frac{a_{n+1}}{a_n}\big|\le\liminf|a_n|^{1/n}\le\limsup|a_n|^{1/n}\le\limsup\big|\frac{a_{n+1}}{a_n}\big|$. The root test is also the one behind the radius of convergence of power series.
:::

## Alternating series

::: theorem Leibniz
If $a_n\ge0$ decreases to $0$, then $\sum(-1)^{n+1}a_n$ converges, and its sum $S$ satisfies $|S-S_N|\le a_{N+1}$, with $S$ lying between $S_N$ and $S_{N+1}$.
:::

::: proof
$S_{2n+2}-S_{2n}=a_{2n+1}-a_{2n+2}\ge0$ and $S_{2n+1}-S_{2n-1}=-a_{2n}+a_{2n+1}\le0$. Also $S_{2n}\le S_{2n+1}$. So the intervals $[S_{2n},S_{2n+1}]$ are nested, and their lengths $a_{2n+1}\to0$. The nested interval property gives a unique common point $S$, and both subsequences converge to it. Every $S_N$ is an endpoint of such an interval, so $|S-S_N|\le|S_{N+1}-S_N|=a_{N+1}$.
:::

So $1-\frac12+\frac13-\cdots$ converges. Its sum is $\log2$ (Taylor module). The convergence is slow: the error after $N$ terms is about $\frac1{2N}$.

## Absolute convergence and rearrangements

::: definition
$\sum a_n$ **converges absolutely** if $\sum|a_n|$ converges. It **converges conditionally** if it converges but not absolutely. A **rearrangement** of $\sum a_n$ is $\sum a_{\sigma(n)}$ for a bijection $\sigma:\N\to\N$.
:::

Absolute convergence implies convergence, by the Cauchy criterion and $\big|\sum_{n<k\le m}a_k\big|\le\sum_{n<k\le m}|a_k|$.

::: theorem Dirichlet
If $\sum a_n$ converges absolutely, then every rearrangement converges absolutely, with the same sum.
:::

::: proof
Let $S=\sum a_n$ and $\eps>0$. Choose $N$ with $\sum_{k>N}|a_k|<\eps$. Since $\sigma$ is a bijection, there is $M$ such that $\{1,\dots,N\}\subseteq\{\sigma(1),\dots,\sigma(M)\}$. For $m\ge M$, the difference $\sum_{n\le m}a_{\sigma(n)}-\sum_{k\le N}a_k$ consists only of terms $a_k$ with $k>N$, so its absolute value is less than $\eps$. Hence $\big|\sum_{n\le m}a_{\sigma(n)}-S\big|<2\eps$. The same argument applied to $|a_n|$ gives absolute convergence.
:::

::: lemma
Let $\sum a_n$ converge conditionally, and let $p_k$ and $q_k$ be its positive terms and the absolute values of its negative terms, each in order of appearance. Then $\sum p_k=\sum q_k=+\infty$, while $p_k,q_k\to0$.
:::

::: proof
If both $\sum p_k$ and $\sum q_k$ converged, then $\sum|a_n|=\sum p_k+\sum q_k$ would converge. If exactly one of them converged, then $\sum a_n=\sum p_k-\sum q_k$ would diverge to $\pm\infty$. Both $p_k$ and $q_k$ tend to $0$ because $a_n\to0$.
:::

::: theorem Riemann rearrangement theorem
If $\sum a_n$ converges conditionally, then for every $t\in[-\infty,+\infty]$ there is a rearrangement whose partial sums converge to $t$. There is also a rearrangement whose partial sums oscillate between any two prescribed values.
:::

::: proof
For finite $t$: take positive terms, in order, until the partial sum first exceeds $t$. Then take negative terms until it first drops to $t$ or below, then positive terms again, and so on. Each phase ends after finitely many terms, because $\sum p_k=\sum q_k=\infty$. So both kinds of terms are used infinitely often, every term is used exactly once, and the result is a rearrangement. After the first crossing, every partial sum lies within $\max(p_i,q_j)$ of $t$, where $p_i$ and $q_j$ are the last positive and negative terms used. These tend to $0$. For $t=+\infty$, use the targets $1,2,3,\dots$ in successive phases.
:::

<RearrangementLab />

Some things to try:

- **Any target.** With $\sum(-1)^{n+1}/n$, move $t$ anywhere in $[-2,3]$. The error plot falls roughly like $1/k$, as the proof predicts: the error is bounded by the size of the last term used.
- **Pringsheim's formula.** If a rearrangement of the alternating harmonic series uses positive and negative terms with asymptotic ratio $P/N$, its sum is $\log2+\frac12\log(P/N)$. The readout computes this from the counts and matches $t$. With two positives for every negative, $P/N=2$, one gets $\frac32\log2$.
- **The counter-case.** Switch to $\sum(-1)^{n+1}/n^2$ and choose $t=1.5$. The positive terms sum to only $\pi^2/8\approx1.234$, so the algorithm never crosses $t$, and the count of negative terms stops growing. The procedure no longer defines a rearrangement, as Dirichlet's theorem requires.

::: remark Lévy–Steinitz
In $\R^d$ the set of sums of all convergent rearrangements of a series is either empty or an affine subspace, a translate of a linear subspace (Lévy 1905, Steinitz 1913). For $d=1$ this gives the dichotomy above: a single point (absolute convergence) or all of $\R$ (conditional convergence). In infinite-dimensional Banach spaces the statement fails, and the structure of the set of rearrangement sums is a research topic of its own.
:::

## Exercises

::: exercise
Compute $\sum_{n\ge1}\frac1{n(n+1)}$ and $\sum_{n\ge1}\frac{n}{2^n}$.
:::

::: solution
The first telescopes: $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$, so $S_N=1-\frac1{N+1}\to1$. For the second, $\sum_n n x^n=\frac{x}{(1-x)^2}$ for $|x|<1$ (differentiate the geometric series, justified in the power series module), which gives $2$ at $x=\frac12$. Alternatively, write $S=\sum n2^{-n}$ and compute $S-\frac S2=\sum_{n\ge1}2^{-n}=1$.
:::

::: exercise
Decide the convergence of $\sum\frac1{n\log n}$ and $\sum\frac1{n(\log n)^2}$ (sums from $n=2$).
:::

::: solution
By condensation, $\sum2^k\frac1{2^k\,k\log2}=\frac1{\log2}\sum\frac1k$ diverges, and $\sum2^k\frac{1}{2^k(k\log2)^2}=\frac1{(\log2)^2}\sum\frac1{k^2}$ converges. The divergence of the first is even slower than that of the harmonic series: the partial sums grow like $\log\log N$.
:::

::: exercise
Show that if $\sum a_n$ converges absolutely then $\sum a_n^2$ converges. Show that this fails for conditional convergence.
:::

::: solution
Eventually $|a_n|\le1$, so $a_n^2\le|a_n|$. For $a_n=(-1)^n/\sqrt n$, which converges by Leibniz, $\sum a_n^2=\sum\frac1n$ diverges.
:::

::: exercise A classical rearrangement
Show that $1+\frac13-\frac12+\frac15+\frac17-\frac14+\cdots$ (two positive terms, then one negative) converges to $\frac32\log2$. You may use $\sum_{k\le n}\frac1k=\log n+\gamma+o(1)$.
:::

::: solution
After $3n$ terms the sum is $\sum_{k\le 2n}\frac1{2k-1}-\sum_{k\le n}\frac1{2k}=\big(H_{4n}-\tfrac12H_{2n}\big)-\tfrac12H_n$. With $H_m=\log m+\gamma+o(1)$ this equals $\log4n-\frac12\log2n-\frac12\log n+o(1)=\frac32\log2+o(1)$. The partial sums between multiples of $3$ differ from these by terms tending to $0$.
:::

::: exercise
Prove that the alternating series error bound is sharp in the sense that $|S-S_N|\ge a_{N+1}-a_{N+2}$.
:::

::: solution
$S$ lies between $S_{N+1}$ and $S_{N+2}$, so $|S-S_N|\ge\min(|S_{N+1}-S_N|,|S_{N+2}-S_N|)=\min(a_{N+1},a_{N+1}-a_{N+2})=a_{N+1}-a_{N+2}$.
:::
