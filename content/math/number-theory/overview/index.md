<script setup>
import PrimeStaircase from './components/PrimeStaircase.vue'
</script>

Number theory studies the integers $\Z$, and above all their multiplicative building blocks, the primes. **Its questions can be stated to a child — is there always another prime? which primes are a sum of two squares? — and their answers can take centuries and draw on algebra and complex analysis.** This page is the entry point to the subject. It shows the primes at two scales, tells how the subject grew from Euclid to modern cryptography, lists its main ideas without proofs, and maps the modules that prove them.

## The central question

A **prime** is an integer $p\ge2$ whose only positive divisors are $1$ and $p$. The list begins $2,3,5,7,11,13,17,19,23,29,\ldots$ and shows no obvious pattern. Count them instead: let $\pi(x)$ be the number of primes $\le x$. In the figure, start at $X=30$ and then zoom out.

<PrimeStaircase />

Up close, $\pi(x)$ is a staircase with irregular steps. Gaps between consecutive primes can be large (114 after the prime 492113), and pairs of primes that differ by $2$ keep appearing. From far away, the same staircase is a smooth curve, and it lies very close to
$$
\mathrm{Li}(x)=\int_2^x\frac{dt}{\log t}.
$$
This is the contrast at the heart of the subject: **the primes are unpredictable one at a time and highly regular in bulk.** The prime number theorem makes the regularity precise, $\pi(x)\sim x/\log x$ as $x\to\infty$. Whether there are infinitely many pairs $(p,p+2)$ is unknown.

::: intuition Probability as a heuristic
Near $x$, about one integer in $\log x$ is prime. Treating "$n$ is prime" as a coin toss with probability $1/\log n$ predicts $\pi(x)\approx\sum_{n\le x}\frac1{\log n}\approx\mathrm{Li}(x)$, which matches the figure. The heuristic is not a proof, and its failures are as instructive as its successes. Turning it into theorems is the work of analytic number theory.
:::

## A short history

**Euclid.** Books VII–IX of Euclid's *Elements* contain the first systematic number theory. Book VII, Proposition 2 finds the greatest common divisor of two numbers by repeated subtraction, the procedure now called the Euclidean algorithm. Book IX, Proposition 20 shows that there are more primes than any given finite collection: multiply the given primes, add $1$, and any prime factor of the result is a new prime.

**Fermat and Euler.** In the seventeenth century Pierre de Fermat posed problems and announced results in letters, usually without proofs. In a letter to Bernard Frénicle de Bessy dated 18 October 1640 he stated what is now called Fermat's little theorem: if $p$ is prime and $p\nmid a$, then $p$ divides $a^{p-1}-1$. The first published proof was Euler's, in 1736. Euler proved or extended many of Fermat's claims, and his work is the bridge to the modern subject.

**Gauss.** The *Disquisitiones Arithmeticae* of Carl Friedrich Gauss, written by 1798 and published in 1801, introduced the notation $a\equiv b\pmod m$ and organised the subject around arithmetic modulo $m$. Its fourth section contains the first complete proof of the law of quadratic reciprocity, which relates the question "is $p$ a square modulo $q$?" to the question "is $q$ a square modulo $p$?".

**Counting primes.** Adrien-Marie Legendre published in 1798 a conjecture that $\pi(x)$ is approximately $x/(A\log x+B)$. In a letter to Johann Encke of 24 December 1849, Gauss wrote that he had made the same kind of conjecture around 1792–93, from tables of primes. In 1837 Peter Gustav Lejeune Dirichlet proved that every arithmetic progression $a,a+q,a+2q,\ldots$ with $\gcd(a,q)=1$ contains infinitely many primes. To do so he introduced characters and the $L$-functions now named after him, and so founded analytic number theory. In 1859 Bernhard Riemann studied $\zeta(s)=\sum n^{-s}$ as a function of a complex variable and related $\pi(x)$ to its zeros. Following his programme, Jacques Hadamard and Charles-Jean de la Vallée Poussin independently proved the prime number theorem in 1896. The decisive step was to show that $\zeta$ has no zeros on the line $\Re s=1$.

**The twentieth century.** In *A Mathematician's Apology* (1940) G. H. Hardy wrote that no one had yet discovered any warlike purpose to be served by the theory of numbers. In 1978 Ronald Rivest, Adi Shamir and Leonard Adleman published the RSA public-key cryptosystem, whose security rests on the difficulty of factoring large integers and whose correctness is Euler's theorem. In 1995 Andrew Wiles, completed by a joint paper with Richard Taylor, proved that semistable elliptic curves over $\Q$ are modular, and with it Fermat's last theorem: $x^n+y^n=z^n$ has no solutions in positive integers for $n\ge3$.

## The main ideas

This section states the central notions and results informally, or precisely with a pointer to the module that proves them.

**Divisibility and unique factorisation.** Division with remainder gives the Euclidean algorithm, and the algorithm gives Bézout's identity: $\gcd(a,b)=ax+by$ for some integers $x,y$. From this follows the key fact that a prime dividing a product divides one of the factors, and then:

::: theorem Fundamental theorem of arithmetic
Every integer $n\ge2$ is a product of primes, and the factorisation is unique up to the order of the factors.
:::

This and Euclid's theorem on the infinitude of primes are proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes).

**Congruences.** Arithmetic modulo $m$ forgets everything about an integer except its remainder.

::: definition
Let $m\ge1$. Integers $a$ and $b$ are **congruent modulo $m$**, written $a\equiv b\pmod m$, if $m$ divides $a-b$.
:::

Congruences can be added and multiplied, so the remainders modulo $m$ form a ring, $\Z/m\Z$. Its invertible elements form a group, and group theory then gives Fermat's little theorem and Euler's generalisation $a^{\varphi(m)}\equiv1\pmod m$ for $\gcd(a,m)=1$. For a prime $p$ this group is cyclic: there is a **primitive root** modulo $p$ whose powers run through all the nonzero remainders.

**Squares.** Which integers are squares modulo a prime $p$? Euler's criterion answers it for each $a$ separately, and the law of quadratic reciprocity connects the answers for different primes. For example, it decides whether $x^2\equiv 5\pmod p$ is solvable by looking only at $p$ modulo $5$.

**Arithmetic functions and approximation.** Functions such as the number of divisors $d(n)$ and Euler's $\varphi(n)$ are multiplicative, and Möbius inversion moves between a function and its sums over divisors. Continued fractions run the Euclidean algorithm on a real number and give its best rational approximations, and they solve Pell's equation $x^2-Dy^2=1$. Both are proved in [Continued Fractions](/math/number-theory/continued-fractions).

**The distribution of primes.** Elementary methods already show that $\pi(x)$ lies between two constant multiples of $x/\log x$ (Chebyshev), and that there is always a prime between $n$ and $2n$ (Bertrand's postulate). Both are proved in [Chebyshev and Mertens](/math/number-theory/chebyshev-and-mertens). The full prime number theorem and Dirichlet's theorem need complex analysis. The key step of the prime number theorem, $\zeta(1+it)\ne0$, is proved in [The Gamma and Zeta Functions](/math/complex-analysis/gamma-and-zeta), which also outlines the rest of the proof.

## Map of the subject

Modules 1–8 are published. Module 9 is planned and will appear when it is written. The order below is a valid reading order, and each module lists its direct prerequisites at the top of its page.

**Foundations.**

1. [Divisibility and Primes](/math/number-theory/divisibility-and-primes): the Euclidean algorithm, Bézout's identity, unique factorisation, the sieve of Eratosthenes.

**Arithmetic modulo $m$.**

2. [Congruences](/math/number-theory/congruences): the ring $\Z/m\Z$, inverses, linear congruences and the Chinese remainder theorem.
3. [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson): the group of units, Fermat's little theorem, Euler's theorem, RSA.
4. [Primitive Roots](/math/number-theory/primitive-roots): the order of a unit, primitive roots modulo primes, the moduli whose group of units is cyclic, discrete logarithms and Diffie–Hellman.
5. [Quadratic Reciprocity](/math/number-theory/quadratic-reciprocity): squares modulo $p$, Euler's criterion, the reciprocity law by counting lattice points, the Jacobi symbol, and sums of two squares.

**Arithmetic functions and approximation.**

6. [Arithmetic Functions](/math/number-theory/arithmetic-functions): multiplicative functions, Dirichlet convolution, Möbius inversion, average orders by the hyperbola method, Euler products.
7. [Continued Fractions](/math/number-theory/continued-fractions): convergents as best rational approximations, Klein's lattice picture, periodic expansions of quadratic irrationals, and Pell's equation.

**The distribution of primes.**

8. [Chebyshev and Mertens](/math/number-theory/chebyshev-and-mertens): the order of magnitude of $\pi(x)$ from the central binomial coefficient, Bertrand's postulate, and Mertens' theorems on $\sum1/p$ and $\prod(1-1/p)$.
9. [Primes in Arithmetic Progressions](/math/number-theory/dirichlet-theorem): characters of $(\Z/q\Z)^\times$ and their orthogonality, Dirichlet $L$-functions, the reduction of Dirichlet's theorem to $L(1,\chi)\ne0$ and its proof, and Chebyshev's bias in prime races.

After the first module, the strands are largely independent. Continued fractions need only divisibility and sequences from real analysis. The last two modules use [Real Analysis](/math/real-analysis/overview) and, for Dirichlet's theorem, [Complex Analysis](/math/complex-analysis/overview).

## Where it leads

- **Cryptography and computation.** RSA, Diffie–Hellman key exchange and elliptic-curve cryptography all rest on arithmetic modulo $m$. Testing primality is fast, while no fast classical method of factoring large integers is known.
- **Algebraic number theory.** Unique factorisation fails in rings such as $\Z[\sqrt{-5}]$, where $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$. Repairing it with ideals leads to algebraic number theory and, through reciprocity laws, to class field theory.
- **Analytic number theory.** The Riemann hypothesis, that the nontrivial zeros of $\zeta$ lie on the line $\Re s=\frac12$, is equivalent to the error bound $\pi(x)=\mathrm{Li}(x)+O(\sqrt x\log x)$ in the prime number theorem, and it is open.
- **Open problems that a child can state.** The twin prime conjecture (infinitely many pairs $p,p+2$) and Goldbach's conjecture (every even integer greater than $2$ is a sum of two primes) are both unproved, although both have been checked numerically very far.

## Exercises

::: exercise
Apply Euclid's argument to the primes $2,3,5,7,11,13$: compute $N=2\cdot3\cdot5\cdot7\cdot11\cdot13+1$ and factor it. Is $N$ prime? Does the argument still work?
:::

::: solution
$N=30031=59\cdot509$, so $N$ is not prime. The argument does not claim that it is. It claims only that every prime factor of $N$ is missing from the list, since each listed prime leaves remainder $1$ when it divides $N$. Indeed $59$ and $509$ are new primes.
:::

::: exercise
Use the figure to compare $\pi(10^6)$ with $10^6/\log 10^6$ and with $\mathrm{Li}(10^6)$. Which approximation is better, and by roughly how much?
:::

::: solution
The figure gives $\pi(10^6)=78\,498$. Since $10^6/\log10^6\approx72\,382$, the ratio is about $1.084$: the approximation is $8\%$ too small. $\mathrm{Li}(10^6)\approx78\,627$, so the ratio is about $0.998$, within $0.2\%$. Both approximations satisfy $\pi(x)\sim$ approximation, but $\mathrm{Li}$ is far closer.
:::
