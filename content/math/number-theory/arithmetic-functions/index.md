<script setup>
import ConvolutionLab from './components/ConvolutionLab.vue'
import HyperbolaLattice from './components/HyperbolaLattice.vue'
</script>

Many functions of number theory, such as the number of divisors $d(n)$, the sum of divisors $\sigma(n)$, Euler's $\varphi(n)$ and the Möbius function $\mu(n)$, are built from the divisors of $n$. **Summing over divisors is a multiplication, Dirichlet convolution. Arithmetic functions form a commutative ring under it, and the Möbius function is the inverse of the constant function $1$.** This one fact turns many identities into one-line computations, inverts sums over divisors, and counts the irreducible polynomials over a finite field. The same multiplication is the product of Dirichlet series $\sum f(n)n^{-s}$, which links arithmetic to the zeta function. The second half of the module studies how large these functions are on average. Dirichlet's hyperbola method shows that $d(n)$ is $\log n$ on average, with an error that is still not understood.

## Arithmetic functions and multiplicativity

::: definition
An **arithmetic function** is a function $f:\{1,2,3,\dots\}\to\C$. It is a **multiplicative function** if $f(1)=1$ and $f(mn)=f(m)f(n)$ whenever $\gcd(m,n)=1$. It is a **completely multiplicative function** if $f(1)=1$ and $f(mn)=f(m)f(n)$ for all $m,n$.
:::

A multiplicative function is determined by its values on prime powers: if $n=p_1^{k_1}\cdots p_r^{k_r}$ with distinct primes $p_i$, then $f(n)=f(p_1^{k_1})\cdots f(p_r^{k_r})$, by induction on $r$. A completely multiplicative function is even determined by its values on primes.

::: definition The classical functions
For $n\ge1$:
- $\mathbf 1(n)=1$, $\operatorname{id}(n)=n$, and the **unit function** $\varepsilon(n)$ is $1$ if $n=1$ and $0$ otherwise;
- the **divisor function** $d(n)$ is the number of positive divisors of $n$, and the **sum of divisors** $\sigma(n)$ is their sum;
- $\varphi(n)$ is Euler's function from the [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson) module;
- the **Möbius function** $\mu(n)$ is $(-1)^r$ if $n$ is a product of $r$ distinct primes (so $\mu(1)=1$), and $0$ if $p^2\mid n$ for some prime $p$;
- the **von Mangoldt function** $\Lambda(n)$ is $\log p$ if $n=p^k$ for a prime $p$ and some $k\ge1$, and $0$ otherwise;
- $\omega(n)$ is the number of distinct primes dividing $n$.
:::

The first values of $\mu$ are $1,-1,-1,0,-1,1,-1,0,0,1,-1,0,\dots$ For $n=360=2^3\cdot3^2\cdot5$: $d=24$, $\sigma=1170$, $\varphi=96$, $\mu=0$, $\Lambda=0$, $\omega=3$.

::: lemma Divisors of a coprime product
If $\gcd(m,n)=1$, then every divisor $e$ of $mn$ factors uniquely as $e=ab$ with $a\mid m$ and $b\mid n$, namely $a=\gcd(e,m)$ and $b=\gcd(e,n)$.
:::

::: proof
Compare exponents in the prime factorisations. Each prime dividing $mn$ divides exactly one of $m$ and $n$, so the part of $e$ at the primes of $m$ is $\gcd(e,m)$ and the rest is $\gcd(e,n)$. Conversely every product $ab$ with $a\mid m$, $b\mid n$ divides $mn$, and different pairs give different products because $a$ and $b$ have no prime in common.
:::

::: proposition Multiplicativity of the classical functions
$\mathbf 1$, $\operatorname{id}$ and $\varepsilon$ are completely multiplicative. $d$, $\sigma$, $\varphi$ and $\mu$ are multiplicative but not completely multiplicative, with
$$
d(p^k)=k+1,\qquad\sigma(p^k)=\frac{p^{k+1}-1}{p-1},\qquad\varphi(p^k)=p^k-p^{k-1},\qquad\mu(p)=-1,\ \mu(p^k)=0\ (k\ge2).
$$
$\Lambda$ and $\omega$ are not multiplicative.
:::

::: proof
For $d$ and $\sigma$, the lemma gives a bijection between the divisors of $mn$ and the pairs (divisor of $m$, divisor of $n$), with $e=ab$. Counting the pairs gives $d(mn)=d(m)d(n)$, and summing $ab$ over them gives $\sigma(mn)=\sigma(m)\sigma(n)$. The divisors of $p^k$ are $1,p,\dots,p^k$. For $\varphi$ this is the Chinese remainder theorem, proved in [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson). For $\mu$: if $m,n$ are coprime and both squarefree, the primes of $mn$ are those of $m$ together with those of $n$, so the signs multiply. If one of them is not squarefree, neither is $mn$, and both sides are $0$. They are not completely multiplicative: $d(4)=3\ne d(2)^2$, and $\mu(4)=0\ne\mu(2)^2$. Finally, $\Lambda(1)=\omega(1)=0\ne1$.
:::

## Dirichlet convolution

::: definition
The **Dirichlet convolution** of arithmetic functions $f$ and $g$ is
$$
(f*g)(n)=\sum_{d\mid n}f(d)\,g\Big(\frac nd\Big)=\sum_{ab=n}f(a)\,g(b),
$$
the second sum running over the ordered pairs of positive integers with $ab=n$.
:::

Every sum over divisors is a convolution with $\mathbf 1$: $(f*\mathbf 1)(n)=\sum_{d\mid n}f(d)$. So $d=\mathbf 1*\mathbf 1$ and $\sigma=\operatorname{id}*\mathbf 1$, and the divisor sum of $\varphi$ proved in [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson) reads $\varphi*\mathbf 1=\operatorname{id}$.

::: theorem The ring of arithmetic functions
With pointwise addition and Dirichlet convolution, the arithmetic functions form a commutative ring with identity $\varepsilon$. An arithmetic function $f$ has an inverse for $*$ if and only if $f(1)\ne0$, and then the inverse is unique.
:::

::: proof
Commutativity: the sum over pairs $ab=n$ is symmetric in the two factors. Associativity: both $((f*g)*h)(n)$ and $(f*(g*h))(n)$ equal $\sum_{abc=n}f(a)g(b)h(c)$, the sum over ordered triples. Distributivity over addition is clear, and $(f*\varepsilon)(n)=f(n)\varepsilon(1)=f(n)$.
If $f*g=\varepsilon$, then $f(1)g(1)=\varepsilon(1)=1$, so $f(1)\ne0$. Conversely, if $f(1)\ne0$, the equations $(f*g)(n)=\varepsilon(n)$ are
$$
f(1)g(1)=1,\qquad f(1)g(n)+\sum_{d\mid n,\ d<n}f\Big(\frac nd\Big)g(d)=0\quad(n\ge2),
$$
and they determine $g(1),g(2),\dots$ one after the other, uniquely.
:::

::: proposition Convolution preserves multiplicativity
If $f$ and $g$ are multiplicative, so is $f*g$. If $f$ is multiplicative, so is its inverse.
:::

::: proof
Let $\gcd(m,n)=1$. By the lemma, the divisors of $mn$ are the products $ab$ with $a\mid m$, $b\mid n$, and then $\gcd(a,b)=\gcd(\frac ma,\frac nb)=1$. So
$$
(f*g)(mn)=\sum_{a\mid m}\sum_{b\mid n}f(ab)\,g\Big(\frac ma\cdot\frac nb\Big)=\sum_{a\mid m}f(a)g\Big(\frac ma\Big)\sum_{b\mid n}f(b)g\Big(\frac nb\Big)=(f*g)(m)\,(f*g)(n).
$$
For the inverse, let $h$ be the multiplicative function with $h(p^k)=g(p^k)$, where $g$ is the inverse of $f$. Then $f*h$ is multiplicative, and it agrees with $f*g=\varepsilon$ on prime powers, since $(f*h)(p^k)$ involves only values at powers of $p$. Two multiplicative functions that agree on prime powers are equal, so $f*h=\varepsilon$, and $h=g$ by uniqueness.
:::

Completely multiplicative functions are not closed under $*$: $\mathbf 1*\mathbf 1=d$ is not completely multiplicative.

::: theorem Möbius function is the inverse of 1
$\mu*\mathbf 1=\varepsilon$, that is, $\displaystyle\sum_{d\mid n}\mu(d)=0$ for every $n\ge2$.
:::

::: proof
Both sides are multiplicative, so it is enough to check prime powers. For $k\ge1$, $\sum_{d\mid p^k}\mu(d)=\mu(1)+\mu(p)=1-1=0$.
:::

<ConvolutionLab />

::: proposition The von Mangoldt function and the logarithm
$\Lambda*\mathbf 1=\log$, that is, $\displaystyle\sum_{d\mid n}\Lambda(d)=\log n$.
:::

::: proof
Write $n=\prod p^{k_p}$. The divisors $d$ of $n$ with $\Lambda(d)\ne0$ are the prime powers $p^j$ with $1\le j\le k_p$, and each contributes $\log p$. So the sum is $\sum_pk_p\log p=\log n$.
:::

This identity is unique factorisation written as a convolution. It is the form in which the primes enter analytic number theory: $\Lambda$ weights each prime $p$ by $\log p$, and the sum $\sum_{n\le x}\Lambda(n)$ is the Chebyshev function that the planned [Chebyshev and Mertens](/math/number-theory/chebyshev-and-mertens) module estimates.

### Dirichlet series

The name *convolution* comes from series. A **Dirichlet series** is a series $F(s)=\sum_{n\ge1}f(n)n^{-s}$. Multiplying two of them and collecting the terms with the same $n=ab$ gives $(ab)^{-s}=a^{-s}b^{-s}$, which is exactly the convolution.

::: proposition Products of Dirichlet series
Let $s$ be real, and suppose $\sum|f(n)|n^{-s}$ and $\sum|g(n)|n^{-s}$ converge. Then $\sum(f*g)(n)n^{-s}$ converges absolutely, and
$$
\sum_{n\ge1}\frac{f(n)}{n^s}\cdot\sum_{n\ge1}\frac{g(n)}{n^s}=\sum_{n\ge1}\frac{(f*g)(n)}{n^s}.
$$
:::

::: proof
The double series $\sum_{a,b}f(a)g(b)(ab)^{-s}$ converges absolutely, since its partial sums over $a,b\le M$ are bounded by the product of the two absolute sums. An absolutely convergent double series can be summed in any order, as for rearrangements in the [Series](/math/real-analysis/series) module. Summing first over the pairs with $ab=n$ and then over $n$ gives the right-hand side, and summing over $a$ and $b$ separately gives the left.
:::

With $\zeta(s)=\sum n^{-s}$ for $s>1$, the identities above become identities between functions: $\zeta(s)^2=\sum d(n)n^{-s}$, and $\mu*\mathbf 1=\varepsilon$ gives
$$
\sum_{n\ge1}\frac{\mu(n)}{n^s}=\frac1{\zeta(s)}\qquad(s>1).
$$ (1)
The same proposition holds for complex $s$, with $|n^{-s}|=n^{-\Re s}$ in the hypothesis.

## Möbius inversion

::: theorem Möbius inversion formula
Let $f$ and $g$ be arithmetic functions. Then
$$
g(n)=\sum_{d\mid n}f(d)\ \text{ for all }n\qquad\Longleftrightarrow\qquad f(n)=\sum_{d\mid n}\mu(d)\,g\Big(\frac nd\Big)\ \text{ for all }n .
$$
:::

::: proof
The left side says $g=f*\mathbf 1$. Convolving with $\mu$ gives $g*\mu=f*(\mathbf 1*\mu)=f*\varepsilon=f$, which is the right side. Conversely, convolving $f=g*\mu$ with $\mathbf 1$ gives back $f*\mathbf 1=g$.
:::

Möbius introduced the function $\mu$ and this inversion in 1832, in a paper on inverting series of the form $\sum a_nf(x^n)$. Applied to the identities above, inversion gives formulas for $\varphi$ and $\Lambda$:
$$
\varphi=\mu*\operatorname{id},\quad\text{so}\quad\varphi(n)=\sum_{d\mid n}\mu(d)\frac nd=n\prod_{p\mid n}\Big(1-\frac1p\Big),
$$
where the product comes from expanding $\prod_{p\mid n}(1-\frac1p)$ into the sum of $\mu(d)/d$ over the squarefree divisors $d$ of $n$. And
$$
\Lambda=\mu*\log,\quad\text{so}\quad\Lambda(n)=\sum_{d\mid n}\mu(d)\log\frac nd=-\sum_{d\mid n}\mu(d)\log d,
$$
using $\sum_{d\mid n}\mu(d)=0$ for $n\ge2$. These are the presets $\mu*\operatorname{id}$ and $\mu*\log$ of the figure.

### Counting irreducible polynomials

Möbius inversion also counts the "primes" of another ring. Let $p$ be prime and $\mathbb F_p=\Z/p\Z$. In the ring $\mathbb F_p[x]$ of polynomials over $\mathbb F_p$, the monic irreducible polynomials play the role of the primes: every monic polynomial factors uniquely into them. Let $I_n$ be the number of monic irreducible polynomials of degree $n$ over $\mathbb F_p$.

We use one fact from the theory of finite fields without proof: for $n\ge1$, the polynomial $x^{p^n}-x$ is the product of all the monic irreducible polynomials over $\mathbb F_p$ whose degree divides $n$, each appearing once. For the proof see Ireland and Rosen, Chapter 7. Comparing the degrees of both sides gives
$$
p^n=\sum_{d\mid n}d\,I_d .
$$

::: theorem Number of irreducible polynomials
For every prime $p$ and $n\ge1$, $\displaystyle I_n=\frac1n\sum_{d\mid n}\mu(d)\,p^{n/d}$. In particular $I_n\ge1$: there are irreducible polynomials of every degree over $\mathbb F_p$.
:::

::: proof
Apply Möbius inversion to $g(n)=p^n$ and $f(n)=nI_n$. For the lower bound, the term $d=1$ is $p^n$, and the other terms have absolute value at most $p^j$ for distinct $j\le\frac n2$. So, for $n\ge2$,
$$
nI_n\ge p^n-\sum_{j=1}^{\lfloor n/2\rfloor}p^j>p^n-p^{\lfloor n/2\rfloor+1}\ge0 ,
$$
using $\sum_{j=1}^mp^j=\frac{p^{m+1}-p}{p-1}<p^{m+1}$. For $n=1$, $I_1=p$.
:::

For example, over $\mathbb F_2$ there are $I_4=\frac14(2^4-2^2)=3$ irreducible quartics, namely $x^4+x+1$, $x^4+x^3+1$ and $x^4+x^3+x^2+x+1$. For a prime degree $\ell$, $I_\ell=\frac{p^\ell-p}\ell$, and the fact that this is an integer is Fermat's little theorem.

::: remark A prime number theorem for polynomials
The bound in the proof gives $I_n=\frac{p^n}n+O\big(\frac{p^{n/2}}n\big)$. A monic polynomial of degree $n$ has $p^n$ choices, so its "size" is $X=p^n$, and the number of irreducible ones is about $X/\log_pX$. This is the analogue of the prime number theorem $\pi(x)\sim x/\log x$, with an error term of the size $\sqrt X$ that the Riemann hypothesis predicts for the integers. Over $\mathbb F_p[x]$ it is a theorem, proved above in a few lines.
:::

## Average orders

::: intuition
The divisor function jumps around: $d(p)=2$ for every prime, while $d(840)=32$. Its graph is noise. Its running average is regular, and the right way to see it is geometric. A divisor $a$ of $n$ is a factorisation $n=ab$, that is, a lattice point $(a,b)$ on the hyperbola $ab=n$. So $d(1)+\dots+d(N)$ is the number of lattice points under the hyperbola $ab=N$, in the first quadrant.
:::

::: definition
The **divisor summatory function** is $D(x)=\sum_{n\le x}d(n)$ for real $x\ge1$. An arithmetic function $f$ has **average order** $g$, for a simple function $g$, if $\sum_{n\le x}f(n)\sim\sum_{n\le x}g(n)$ as $x\to\infty$.
:::

Counting the points column by column gives $D(x)=\sum_{a\le x}\lfloor x/a\rfloor$. Replacing $\lfloor x/a\rfloor$ by $x/a$ costs at most $1$ per column, so $D(x)=x\sum_{a\le x}\frac1a+O(x)$. This already shows that $d(n)$ has average order $\log n$, but it cannot see the second term, because the error from $x$ columns is of order $x$. Dirichlet's idea is to count only about $\sqrt x$ columns and $\sqrt x$ rows.

We need the harmonic sums $H(x)=\sum_{n\le x}\frac1n$ with an explicit error.

::: lemma Harmonic sums
The limit $\gamma=\lim_{N\to\infty}\big(H(N)-\log N\big)$ exists, and for every real $x\ge1$,
$$
\Big|H(x)-\log x-\gamma\Big|\le\frac1{\lfloor x\rfloor}\le\frac2x .
$$
:::

::: proof
Recall $\log x=\int_1^x\frac{\d t}t$, from the [Elementary Functions](/math/real-analysis/elementary-functions) module. Let $a_n=\frac1n-\int_n^{n+1}\frac{\d t}t$. Since $\frac1{n+1}\le\frac1t\le\frac1n$ on $[n,n+1]$, we have $0\le a_n\le\frac1n-\frac1{n+1}$. So $\sum a_n$ converges by comparison with a telescoping series, and its tails satisfy $0\le\sum_{n\ge N}a_n\le\frac1N$. Let $N=\lfloor x\rfloor$. Then
$$
H(x)-\log x=\sum_{n=1}^{N-1}a_n+\frac1N-\int_N^x\frac{\d t}t .
$$
Put $\gamma=\sum_{n\ge1}a_n$, which is the limit in the statement, by the case $x=N$. Then $H(x)-\log x-\gamma=\frac1N-\sum_{n\ge N}a_n-\int_N^x\frac{\d t}t$. The last two terms lie in $[0,\frac1N]$ and $[0,\frac1N)$, so the total lies in $(-\frac1N,\frac1N]$. Finally $N>x-1$, and $N\ge1$, so $N\ge\frac x2$.
:::

The number $\gamma=0.5772156649\ldots$ is the **Euler–Mascheroni constant**. Whether it is rational is not known.

::: theorem Dirichlet's divisor theorem
For $x\ge1$,
$$
D(x)=\sum_{n\le x}d(n)=x\log x+(2\gamma-1)x+O(\sqrt x).
$$
:::

::: proof
$D(x)$ counts the lattice points $(a,b)$ with $a,b\ge1$ and $ab\le x$. Let $y=\sqrt x$ and $R=\lfloor y\rfloor$. Every such point has $a\le y$ or $b\le y$, because $ab\le x$. The points with $a\le y$ number $\sum_{a\le y}\lfloor x/a\rfloor$. By the symmetry $(a,b)\mapsto(b,a)$, so do the points with $b\le y$, and the points with both $a,b\le y$ form an $R\times R$ square, counted twice. So
$$
D(x)=2\sum_{a\le y}\Big\lfloor\frac xa\Big\rfloor-R^2 .
$$
Now $\lfloor x/a\rfloor=x/a+O(1)$, so the sum is $xH(y)+O(y)$, and by the lemma $xH(y)=x\log y+\gamma x+O(x/y)=\frac12x\log x+\gamma x+O(\sqrt x)$. Also $R=y-\theta$ with $0\le\theta<1$, so $R^2=x+O(\sqrt x)$. Together, $D(x)=x\log x+2\gamma x-x+O(\sqrt x)$.
:::

<HyperbolaLattice />

For $x=10^6$, $D(x)=13970034$, while $x\log x+(2\gamma-1)x=13969941.9\ldots$: the error is $92$, below $\sqrt x=1000$. The first term alone, $x\log x=13815510.6\ldots$, is off by more than $150000$.

::: remark The Dirichlet divisor problem (open problem)
Write $D(x)=x\log x+(2\gamma-1)x+\Delta(x)$. Dirichlet's argument (1849) gives $\Delta(x)=O(x^{1/2})$. What is the least $\theta$ with $\Delta(x)=O(x^{\theta+\epsilon})$ for every $\epsilon>0$? Voronoi proved $\Delta(x)=O(x^{1/3}\log x)$ in 1904. Hardy showed in 1916 that there is a constant $K>0$ with $\Delta(x)>Kx^{1/4}$ and $\Delta(x)<-Kx^{1/4}$ for arbitrarily large $x$, so $\theta\ge\frac14$. Huxley proved $\theta\le\frac{131}{416}\approx0.3149$ in 2003. The conjecture is $\theta=\frac14$, and it is open.
:::

### The average of Euler's function

::: theorem Average order of φ
For $x\ge2$,
$$
\sum_{n\le x}\varphi(n)=\frac3{\pi^2}x^2+O(x\log x).
$$
So $\varphi(n)$ has average order $\frac6{\pi^2}n$.
:::

::: proof
Use $\varphi=\mu*\operatorname{id}$ and group the terms by $d$:
$$
\sum_{n\le x}\varphi(n)=\sum_{dm\le x}\mu(d)\,m=\sum_{d\le x}\mu(d)\sum_{m\le x/d}m .
$$
The inner sum is $\frac12\lfloor\frac xd\rfloor(\lfloor\frac xd\rfloor+1)=\frac{x^2}{2d^2}+O\big(\frac xd\big)$. Since $|\mu(d)|\le1$, the error terms add up to $O(xH(x))=O(x\log x)$. The main terms give $\frac{x^2}2\sum_{d\le x}\frac{\mu(d)}{d^2}$. By (1) with $s=2$, the full series is $\frac1{\zeta(2)}=\frac6{\pi^2}$, where $\zeta(2)=\frac{\pi^2}6$ is proved in the [Entire Functions](/math/complex-analysis/entire-functions) module. The tail is at most $\sum_{d>x}\frac1{d^2}\le\int_{\lfloor x\rfloor}^\infty\frac{\d t}{t^2}=\frac1{\lfloor x\rfloor}\le\frac2x$, which costs $O(x)$.
:::

This has a probabilistic reading. The pairs $(a,b)$ with $1\le a,b\le x$ and $\gcd(a,b)=1$ number $2\sum_{n\le x}\varphi(n)-1$: for $a<b$ they are counted by $\varphi(b)$, symmetrically for $a>b$, and $(1,1)$ is counted twice. Divided by $x^2$, this tends to $\frac6{\pi^2}\approx0.6079$. In this sense, two integers chosen at random are coprime with probability $\frac6{\pi^2}$.

## Euler products

Unique factorisation turns the Dirichlet series of a multiplicative function into a product over the primes.

::: theorem Euler product
Let $f$ be multiplicative with $\sum_{n\ge1}|f(n)|<\infty$. Then for each prime $p$ the series $\sum_{k\ge0}f(p^k)$ converges absolutely, and
$$
\sum_{n\ge1}f(n)=\prod_p\Big(1+f(p)+f(p^2)+\cdots\Big),
$$
the product over the primes in increasing order converging to the sum. If $f$ is completely multiplicative, the factors are $\frac1{1-f(p)}$.
:::

::: proof
Fix $P$, and let $p_1,\dots,p_r$ be the primes $\le P$. The product of the $r$ absolutely convergent series $\sum_kf(p_i^k)$ can be expanded into the sum of $f(p_1^{k_1})\cdots f(p_r^{k_r})=f(p_1^{k_1}\cdots p_r^{k_r})$ over all exponent tuples. By unique factorisation, each $n$ whose prime factors are all $\le P$ appears exactly once. So the partial product differs from $\sum_nf(n)$ only by terms with $n>P$, and the difference is at most $\sum_{n>P}|f(n)|$, which tends to $0$. For completely multiplicative $f$, the factor is the geometric series $\sum f(p)^k$, and $|f(p)|<1$ because $\sum_k|f(p)|^k\le\sum_n|f(n)|<\infty$.
:::

Applied to $f(n)n^{-s}$ for real $s>1$, the theorem gives
$$
\zeta(s)=\prod_p\frac1{1-p^{-s}},\qquad\frac1{\zeta(s)}=\sum_{n\ge1}\frac{\mu(n)}{n^s}=\prod_p\big(1-p^{-s}\big),\qquad\zeta(s)^2=\sum_{n\ge1}\frac{d(n)}{n^s}=\prod_p\frac1{(1-p^{-s})^2} .
$$
Differentiating $\log\zeta(s)=-\sum_p\log(1-p^{-s})$ term by term, which we do not justify here, gives $-\frac{\zeta'(s)}{\zeta(s)}=\sum_n\Lambda(n)n^{-s}$, the Dirichlet-series form of $\Lambda*\mathbf 1=\log$. The [Gamma and Zeta](/math/complex-analysis/gamma-and-zeta) module continues $\zeta$ to the complex plane and uses exactly this function to prove the prime number theorem. The planned [Primes in Arithmetic Progressions](/math/number-theory/dirichlet-theorem) module does the same with characters in place of $\mathbf 1$.

## Exercises

::: exercise
Show that $d(n)\le2\sqrt n$ for every $n\ge1$, and that $\sigma(n)=2n$ for $n=6,28,496$. These are the first three **perfect numbers**.
:::

::: solution
The divisors of $n$ come in pairs $(a,\frac na)$ with $a\le\sqrt n$, so there are at most $2\sqrt n$ of them. Using multiplicativity: $\sigma(6)=\sigma(2)\sigma(3)=3\cdot4=12$; $\sigma(28)=\sigma(4)\sigma(7)=7\cdot8=56$; $\sigma(496)=\sigma(16)\sigma(31)=31\cdot32=992$.
:::

::: exercise
Predict $(\mu*\mu)(12)$ from the values of $\mu*\mu$ on prime powers. Then select $f=g=\mu$ in the convolution figure and check.
:::

::: solution
$\mu*\mu$ is multiplicative. On prime powers: $(\mu*\mu)(p)=2\mu(p)=-2$, $(\mu*\mu)(p^2)=\mu(p)^2=1$, and $(\mu*\mu)(p^k)=0$ for $k\ge3$, since every pair $(p^i,p^{k-i})$ then has an exponent at least $2$. So $(\mu*\mu)(12)=(\mu*\mu)(4)\,(\mu*\mu)(3)=1\cdot(-2)=-2$. As a Dirichlet series, $\mu*\mu$ corresponds to $1/\zeta(s)^2$.
:::

::: exercise
Show that $\sum_{d\mid n}|\mu(d)|=2^{\omega(n)}$, and deduce $d(n)\ge2^{\omega(n)}$.
:::

::: solution
$|\mu|*\mathbf 1$ is multiplicative, and at $p^k$ it is $|\mu(1)|+|\mu(p)|=2$. So it is $2^{\omega(n)}$. It counts the squarefree divisors of $n$, which are among all $d(n)$ divisors.
:::

::: exercise
How many monic irreducible polynomials of degree $12$ are there over $\mathbb F_2$? Compare with $2^{12}/12$.
:::

::: solution
The squarefree divisors of $12$ are $1,2,3,6$, with $\mu=1,-1,-1,1$. So $I_{12}=\frac1{12}(2^{12}-2^6-2^4+2^2)=\frac{4096-64-16+4}{12}=\frac{4020}{12}=335$, against $\frac{4096}{12}\approx341.3$.
:::

::: exercise
A number is **squarefree** if no square $p^2$ divides it. Show that $\sum_{d^2\mid n}\mu(d)$ is $1$ if $n$ is squarefree and $0$ otherwise. Deduce that the number $Q(x)$ of squarefree $n\le x$ satisfies $Q(x)=\sum_{d\le\sqrt x}\mu(d)\lfloor x/d^2\rfloor=\frac6{\pi^2}x+O(\sqrt x)$.
:::

::: solution
Write $n=m^2k$ with $k$ squarefree, which is possible in exactly one way. Then $d^2\mid n$ iff $d\mid m$, so the sum is $\sum_{d\mid m}\mu(d)$, which is $1$ if $m=1$, that is if $n$ is squarefree, and $0$ otherwise. Summing over $n\le x$ and exchanging the sums: $Q(x)=\sum_{d}\mu(d)\#\{n\le x:d^2\mid n\}=\sum_{d\le\sqrt x}\mu(d)\lfloor x/d^2\rfloor$. Replacing $\lfloor x/d^2\rfloor$ by $x/d^2$ costs at most $\sqrt x$ in total, and $x\sum_{d\le\sqrt x}\mu(d)/d^2=x\big(\frac6{\pi^2}+O(1/\sqrt x)\big)$, as in the proof for $\varphi$. For $x=10^6$, $Q(x)=607926$ and $\frac6{\pi^2}x=607927.1\ldots$
:::

::: exercise
Show that $\varphi*\mathbf 1=\operatorname{id}$ gives the Dirichlet series $\sum\varphi(n)n^{-s}=\frac{\zeta(s-1)}{\zeta(s)}$ for real $s>2$. Then use the hyperbola picture to explain why Dirichlet's method gives a second main term for $D(x)$ but the column count does not.
:::

::: solution
For $s>2$, $\sum|\varphi(n)|n^{-s}\le\sum n^{1-s}<\infty$ and $\sum n\cdot n^{-s}=\zeta(s-1)$. By the product proposition, $\big(\sum\varphi(n)n^{-s}\big)\zeta(s)=\sum\operatorname{id}(n)n^{-s}=\zeta(s-1)$. For the second part: each column $a$ contributes $\lfloor x/a\rfloor$ instead of $x/a$, an error between $0$ and $1$. Counting all $x$ columns accumulates an error of order $x$, the same size as the term $(2\gamma-1)x$. The hyperbola method uses only $2\sqrt x$ columns and rows, so the rounding error is $O(\sqrt x)$, and the term of order $x$ becomes visible.
:::
