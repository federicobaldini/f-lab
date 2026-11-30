<script setup>
import EuclidTiling from './components/EuclidTiling.vue'
import BezoutLattice from './components/BezoutLattice.vue'
import SieveFigure from './components/SieveFigure.vue'
</script>

Every integer greater than $1$ is a product of primes in essentially one way. The existence of such a factorisation is easy. **Uniqueness rests on an algorithm.** Euclid's algorithm computes the greatest common divisor of two integers and writes it as a combination $ax+by$. That linear fact gives Euclid's lemma ($p\mid ab\Rightarrow p\mid a$ or $p\mid b$), and Euclid's lemma gives uniqueness. This module builds that chain: the division theorem, the Euclidean algorithm and its running time, Bézout's identity and linear Diophantine equations, unique factorisation, and the infinitude of primes. Along the way it gives a number system in which factorisations exist but are *not* unique, to show which link of the chain is doing the work. The next module, on congruences, turns divisibility into arithmetic in $\Z/n\Z$.

## Divisibility and the division theorem

Throughout, letters denote integers unless stated otherwise. We use the **well-ordering principle**: every nonempty set of nonnegative integers has a least element. It is equivalent to induction.

::: definition Divisibility
Let $a,b\in\Z$. We say $a$ **divides** $b$, written $a\mid b$, if $b=ak$ for some $k\in\Z$. Then $a$ is a **divisor** of $b$ and $b$ is a **multiple** of $a$.
:::

Directly from the definition: $a\mid b$ and $b\mid c$ imply $a\mid c$. If $a\mid b$ and $a\mid c$, then $a\mid bx+cy$ for all $x,y$. If $a\mid b$ and $b\neq0$, then $|a|\le|b|$. Every $a$ divides $0$, and $0$ divides only $0$.

::: theorem Division theorem
For all $a\in\Z$ and $b\neq0$ there are unique integers $q,r$ with
$$
a=qb+r,\qquad 0\le r<|b|.
$$
$q$ is the **quotient** and $r$ the **remainder** of $a$ divided by $b$.
:::

::: proof
*Existence.* The set $S=\{a-kb : k\in\Z\}\cap\Z_{\ge0}$ is nonempty: take $k=-|a|\cdot\operatorname{sgn}b$, which gives $a+|a||b|\ge0$. Let $r=a-qb$ be its least element. If $r\ge|b|$, then $r-|b|=a-(q\pm1)b$ is a smaller element of $S$, a contradiction. So $0\le r<|b|$.

*Uniqueness.* If $qb+r=q'b+r'$ with both remainders in $[0,|b|)$, then $|b|$ divides $r-r'$, and $|r-r'|<|b|$. Hence $r=r'$, and then $q=q'$.
:::

::: definition Greatest common divisor
Let $a,b$ be integers, not both $0$. The **greatest common divisor** $\gcd(a,b)$ is the largest integer that divides both. Since $1$ is a common divisor and every common divisor is at most $\max(|a|,|b|)$, it exists and is $\ge1$. We set $\gcd(0,0)=0$. If $\gcd(a,b)=1$, then $a$ and $b$ are **coprime** (or *relatively prime*).
:::

## The Euclidean algorithm

The definition of the gcd asks us to search through divisors. The algorithm avoids that search, using one observation.

::: lemma
If $a=qb+r$, then $a,b$ and $b,r$ have the same common divisors. In particular $\gcd(a,b)=\gcd(b,r)$.
:::

::: proof
If $c\mid a$ and $c\mid b$, then $c\mid a-qb=r$. If $c\mid b$ and $c\mid r$, then $c\mid qb+r=a$.
:::

::: definition Euclidean algorithm
Let $a\ge b\ge1$. Put $r_{-1}=a$ and $r_0=b$. While $r_{k-1}\neq0$, divide:
$$
r_{k-2}=q_k\,r_{k-1}+r_k,\qquad 0\le r_k<r_{k-1}\qquad (k=1,2,\dots).
$$
The remainders strictly decrease and are nonnegative, so some $r_n=0$. The **Euclidean algorithm** outputs $r_{n-1}$. We call $n$ the number of **division steps**.
:::

By the lemma, $\gcd(a,b)=\gcd(r_0,r_1)=\dots=\gcd(r_{n-1},0)=r_{n-1}$. So **the last nonzero remainder is the gcd.**

::: example The gcd of 1071 and 462
For $a=1071$ and $b=462$:
$$
1071=2\cdot462+147,\qquad 462=3\cdot147+21,\qquad 147=7\cdot21+0,
$$
so $\gcd(1071,462)=21$ after $n=3$ steps.
:::

::: intuition Cutting squares off a rectangle
Draw an $a\times b$ rectangle and cut off as many $b\times b$ squares as fit. There are $q_1$ of them, and the leftover rectangle is $b\times r_1$. Repeat on the leftover. A square of side $s$ tiles a $u\times v$ rectangle exactly when $s$ divides both $u$ and $v$. The last squares have side $r_{n-1}$ and tile the last rectangle, and working backwards they tile every earlier one. So the whole rectangle is tiled by $\gcd(a,b)\times\gcd(a,b)$ squares, and by no larger square.
:::

<EuclidTiling />

### How fast is it?

The remainders at least halve every two steps: if $r_k>r_{k-1}/2$, then $q_{k+1}=1$ and $r_{k+1}=r_{k-1}-r_k<r_{k-1}/2$. This gives a logarithmic bound. The exact worst case comes from the Fibonacci numbers $F_0=0$, $F_1=1$, $F_{k+1}=F_k+F_{k-1}$.

::: theorem Fibonacci bound for the Euclidean algorithm
If $a>b\ge1$ and the Euclidean algorithm takes $n$ division steps, then
$$
b\ge F_{n+1}\qquad\text{and}\qquad a\ge F_{n+2}.
$$
The bound is attained: on $(F_{n+2},F_{n+1})$ the algorithm takes exactly $n$ steps.
:::

::: proof
We show $r_{n-1-j}\ge F_{j+2}$ for $j=0,1,\dots,n$, by induction on $j$. For $j=0$: $r_{n-1}\ge1=F_2$. For $j=1$: $r_{n-2}=q_nr_{n-1}$ with $r_{n-2}>r_{n-1}$ (for $n=1$ this is $a>b$), so $q_n\ge2$ and $r_{n-2}\ge2=F_3$. For $j\ge2$ put $k=n+1-j$. Then $r_{k-2}=q_kr_{k-1}+r_k$ with $q_k\ge1$, because $r_{k-2}>r_{k-1}$. Hence
$$
r_{n-1-j}=r_{k-2}\ge r_{k-1}+r_k\ge F_{j+1}+F_j=F_{j+2}.
$$
The cases $j=n-1$ and $j=n$ are the claims about $b=r_0$ and $a=r_{-1}$.

For sharpness, $F_{k+2}=1\cdot F_{k+1}+F_k$ with $0<F_k<F_{k+1}$ for $k\ge2$, so the algorithm on $(F_{n+2},F_{n+1})$ runs through $(F_{n+1},F_n),\dots,(F_3,F_2)=(2,1)$. That is $n-1$ steps with quotient $1$ and a final step $2=2\cdot1+0$.
:::

::: corollary Lamé's bound
If $a>b\ge1$ and $b$ has $k$ decimal digits, the Euclidean algorithm takes at most $5k$ division steps.
:::

::: proof
Let $\varphi=\frac{1+\sqrt5}2$, so that $\varphi^2=\varphi+1$. By induction, $F_{m+1}\ge\varphi^{m-1}$ for $m\ge1$: we have $F_2=1=\varphi^0$ and $F_3=2\ge\varphi$, and $F_{m+2}=F_{m+1}+F_m\ge\varphi^{m-1}+\varphi^{m-2}=\varphi^m$. With the theorem, $10^k>b\ge F_{n+1}\ge\varphi^{n-1}$, so
$$
n<1+k\,\frac{\ln10}{\ln\varphi}=1+4.784\ldots\,k<1+5k.
$$
Since $n$ is an integer, $n\le5k$.
:::

Load the Fibonacci preset in the figure: $(233,144)=(F_{13},F_{12})$ takes $11$ steps, with every quotient equal to $1$ except the last. The rectangle cuts into squares of sides $144, 89, 55,\dots,1,1$, the golden-ratio spiral of squares. In bit operations the algorithm is therefore polynomial in the *length* of the input. Searching through divisors would be exponential in it.

::: remark Quotients and continued fractions
The quotients are the digits of the continued fraction of $a/b$:
$$
\frac{1071}{462}=2+\cfrac{1}{3+\cfrac17}.
$$
The Fibonacci pairs, all of whose quotients are $1$, give the convergents of $[1;1,1,\dots]=\varphi$, the continued fraction with the smallest possible quotients. The module on [continued fractions](/math/number-theory/continued-fractions) develops this.
:::

## Bézout's identity

Running the algorithm backwards writes the gcd as a combination of $a$ and $b$. In the example above, $21=462-3\cdot147=462-3(1071-2\cdot462)=7\cdot462-3\cdot1071$. The structural reason is the following theorem.

::: theorem Bézout's identity
Let $a,b$ be integers, not both $0$, and $d=\gcd(a,b)$. Then
$$
\{ax+by : x,y\in\Z\}=d\Z.
$$
In particular there are integers $x,y$ (**Bézout coefficients**) with $ax+by=d$. Moreover $d$ is the least positive integer of the form $ax+by$, and every common divisor of $a$ and $b$ divides $d$.
:::

::: proof
Let $I=\{ax+by\}$. It contains $|a|+|b|>0$. Let $e$ be its least positive element (well-ordering), say $e=ax_0+by_0$. Take any $m\in I$ and divide: $m=qe+r$ with $0\le r<e$. Then $r=m-qe\in I$, because $I$ is closed under subtraction and integer multiples. By minimality of $e$, $r=0$. Hence $I=e\Z$.

Since $a,b\in I$, $e$ is a common divisor, so $e\le d$. Since $d$ divides $a$ and $b$, it divides every element of $I$, in particular $e$, so $d\le e$. Thus $e=d$. A common divisor $c$ divides $ax_0+by_0=d$.
:::

::: lemma Coprime divisibility
If $a\mid bc$ and $\gcd(a,b)=1$, then $a\mid c$.
:::

::: proof
Write $ax+by=1$. Then $c=acx+bcy$. Both terms are divisible by $a$.
:::

The proof of Bézout's identity is not constructive, but the algorithm is. The **extended Euclidean algorithm** carries pairs $(x_k,y_k)$ with $ax_k+by_k=r_k$. It starts from $(1,0)$ and $(0,1)$ and updates them by the same rule $x_k=x_{k-2}-q_kx_{k-1}$ as the remainders. It returns Bézout coefficients at no extra cost in steps.

::: theorem Linear Diophantine equations
Let $a,b$ be integers, not both $0$, $d=\gcd(a,b)$, and $n\in\Z$. The equation $ax+by=n$ has an integer solution if and only if $d\mid n$. If $(x_0,y_0)$ is one solution, the solutions are exactly
$$
x=x_0+\frac bd\,t,\qquad y=y_0-\frac ad\,t,\qquad t\in\Z.
$$
:::

::: proof
Solvability is Bézout's identity. If $d\mid n$, multiply Bézout coefficients by $n/d$. The given pairs are solutions. Conversely, if $ax+by=n=ax_0+by_0$, then $\frac ad(x-x_0)=-\frac bd(y-y_0)$. Since $\frac ad$ and $\frac bd$ are coprime (a common divisor $c$ would make $cd$ a common divisor of $a,b$), the coprime divisibility lemma gives $\frac bd\mid x-x_0$. Write $x-x_0=\frac bd t$ and substitute to get $y-y_0=-\frac ad t$. (If $b=0$, this says $x=x_0$; then $\frac ad=\pm1$ and $t=\mp(y-y_0)$.)
:::

Geometrically, $ax+by=n$ is a line in the plane, and the theorem says when it meets the integer lattice and how the meeting points are spaced. All the lines $ax+by=m$ are parallel, and every lattice point lies on one with $d\mid m$.

<BezoutLattice />

::: remark Where Bézout fails
The proof used only that the remainder $r=m-qe$ is again of the form $ax+by$ and is smaller than $e$. That is, it used a division theorem. In rings without one, the identity can fail even for coprime elements. In $\Z[x]$, the polynomials $2$ and $x$ have no common factor except $\pm1$. But $2f(x)+xg(x)=1$ is impossible: evaluating at $x=0$ gives $2f(0)=1$ in $\Z$. Rings in which every ideal is generated by one element are *principal ideal domains*. Every ring with a division theorem (a *Euclidean domain*) is one, and $\Z[x]$ is not.
:::

## Unique factorisation

::: definition Prime numbers
An integer $p>1$ is **prime** if its only positive divisors are $1$ and $p$. An integer $n>1$ that is not prime is **composite**: $n=uv$ with $1<u,v<n$.
:::

::: lemma Euclid's lemma
If $p$ is prime and $p\mid ab$, then $p\mid a$ or $p\mid b$. More generally, if $p\mid a_1\cdots a_m$, then $p\mid a_i$ for some $i$.
:::

::: proof
$\gcd(p,a)$ is a positive divisor of $p$, so it is $1$ or $p$. If it is $p$, then $p\mid a$. If it is $1$, the coprime divisibility lemma gives $p\mid b$. The general case follows by induction on $m$.
:::

::: theorem Fundamental theorem of arithmetic
Every integer $n>1$ is a product of primes, $n=p_1p_2\cdots p_m$. This factorisation is unique up to the order of the factors.
:::

::: proof
*Existence.* Suppose not, and let $n$ be the least integer $>1$ that is not a product of primes (well-ordering). Then $n$ is not prime, so $n=uv$ with $1<u,v<n$. By minimality $u$ and $v$ are products of primes, and so is $n$. Contradiction.

*Uniqueness.* Let $p_1\cdots p_m=p'_1\cdots p'_{m'}$ be two prime factorisations. We induct on $m$. Since $p_1$ divides the right side, Euclid's lemma gives $p_1\mid p'_j$ for some $j$. As $p'_j$ is prime and $p_1>1$, $p_1=p'_j$. Cancel it and apply the induction hypothesis to the shorter products. (When $m=1$, the right side is the prime $p_1$, so $m'=1$.)
:::

Collecting equal primes, $n=\prod_pp^{v_p(n)}$, where the exponent $v_p(n)\ge0$ is zero for all but finitely many $p$. Then $a\mid b$ iff $v_p(a)\le v_p(b)$ for all $p$, and
$$
\gcd(a,b)=\prod_pp^{\min(v_p(a),v_p(b))},\qquad \operatorname{lcm}(a,b)=\prod_pp^{\max(v_p(a),v_p(b))}.
$$

The existence proof used only that sizes decrease. Uniqueness used Euclid's lemma, which came from Bézout and ultimately from the division theorem. The following system has the first property but not the second, and uniqueness fails there.

::: example A monoid without unique factorisation
Let $H=\{1,5,9,13,\dots\}=\{n\ge1 : n\equiv1\pmod 4\}$. It is closed under multiplication. Call $h\in H$, $h>1$, *$H$-irreducible* if it is not a product of two elements of $H$ that are both $>1$. The existence proof above works verbatim in $H$: every element is a product of $H$-irreducibles. But
$$
441=9\cdot49=21\cdot21,
$$
and $9$, $21$, $49$ are all $H$-irreducible. Their only factorisations in $\Z$ are $3\cdot3$, $3\cdot7$ and $7\cdot7$, and $3,7\notin H$. So the factorisation is not unique. Euclid's lemma fails: the irreducible $21$ divides $9\cdot49$ but neither $9$ nor $49$. $H$ is not closed under subtraction, so there is no division theorem and no Bézout identity.
:::

::: remark Ideals and the failure of uniqueness
The same failure happens in rings of algebraic integers. In $\Z[\sqrt{-5}]$, $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$. The norm $N(x+y\sqrt{-5})=x^2+5y^2$ is multiplicative, and it takes the values $4,9,6,6$ on these factors. No element has norm $2$ or $3$, so the four factors are irreducible, and the two factorisations are different. Kummer recovered unique factorisation in cyclotomic integers by adjoining "ideal numbers", and Dedekind's theory of *ideals* grew out of that work. Factoring ideals instead of numbers is the starting point of algebraic number theory.
:::

## Infinitely many primes

::: theorem Euclid's theorem
There are infinitely many primes.
:::

::: proof
Let $p_1,\dots,p_k$ be any finite list of primes, and $N=p_1\cdots p_k+1$. Since $N>1$, it has a prime factor $p$. If $p=p_i$ for some $i$, then $p\mid N-p_1\cdots p_k=1$, which is impossible. So $p$ is not in the list. No finite list contains every prime.
:::

The proof does not claim that $N$ is prime. $2\cdot3\cdot5\cdot7\cdot11+1=2311$ is prime, but $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$. It only guarantees a *new* prime factor.

To find the primes up to $N$, it is enough to remove the multiples of small primes.

::: proposition
A composite $n$ has a prime factor $p\le\sqrt n$.
:::

::: proof
Write $n=uv$ with $1<u\le v$. Then $u^2\le uv=n$, so $u\le\sqrt n$, and any prime factor of $u$ is a prime factor of $n$ that is $\le\sqrt n$.
:::

The **sieve of Eratosthenes** lists $2,\dots,N$ and, for each prime $p$ in increasing order, crosses out the multiples of $p$ other than $p$ itself. By the proposition, after the passes for the primes below $p$, every number still standing below $p^2$ is prime. So the sieve can stop at the first prime $p$ with $p^2>N$.

<SieveFigure />

Things to try in the figure:

- Set $N=400$ and press "next pass" repeatedly. The green region grows to $p^2$ after each pass: $4,9,25,49,121,\dots$ The sieve stops after the pass for $19$, since $23^2=529>400$. It finds $\pi(400)=78$ primes, where $\pi(x)$ counts the primes $\le x$.
- Hover a crossed-out number: it was crossed out first by its smallest prime factor, which is at most its square root.

The primes thin out. The $m$ consecutive integers $(m+1)!+2,\dots,(m+1)!+(m+1)$ are all composite, since $j\mid(m+1)!+j$ for $2\le j\le m+1$. So **there are arbitrarily long gaps between consecutive primes**. Yet they never run out.

::: remark How many primes?
Euclid's argument gives a weak bound: the $(k+1)$-st prime is at most $p_1\cdots p_k+1$. The true count is $\pi(x)\sim x/\log x$, the *prime number theorem*, proved in the Gamma and zeta module through the zeros of $\zeta(s)$. The planned module on Chebyshev's and Mertens' theorems shows how far elementary methods go: $\pi(x)$ has order $x/\log x$, and $\sum_{p\le x}1/p$ diverges like $\log\log x$. Whether there are infinitely many twin primes $p,p+2$ is open. Zhang (2014) proved that infinitely many pairs of consecutive primes differ by less than $7\times10^7$.
:::

## Exercises

::: exercise
Compute $\gcd(252,198)$ with the Euclidean algorithm, and find integers $x,y$ with $252x+198y=\gcd(252,198)$.
:::

::: solution
$252=1\cdot198+54$, $198=3\cdot54+36$, $54=1\cdot36+18$, $36=2\cdot18$. So the gcd is $18$. Back-substitution: $18=54-36=54-(198-3\cdot54)=4\cdot54-198=4(252-198)-198=4\cdot252-5\cdot198$. So $x=4$, $y=-5$.
:::

::: exercise Reading the tiling
Without using the figure, predict how many division steps the algorithm takes on $(89,55)$, and how many squares the tiling of the $89\times55$ rectangle has. Then check with the sliders.
:::

::: solution
$89=F_{11}$ and $55=F_{10}$. By the sharpness part of the theorem ($n+2=11$), there are $n=9$ steps: eight with quotient $1$ and a last one $2=2\cdot1$. The number of squares is the sum of the quotients, $8+2=10$.
:::

::: exercise
Show that $\gcd(a,b)\cdot\operatorname{lcm}(a,b)=ab$ for $a,b\ge1$. Also show that $ax+by=n$ with $a,b\ge1$ coprime has exactly one solution with $0\le x<b$ for each $n$.
:::

::: solution
For each prime, $\min(v_p(a),v_p(b))+\max(v_p(a),v_p(b))=v_p(a)+v_p(b)$. Multiply over $p$. For the second part, take any solution $(x_0,y_0)$ (Bézout). The solutions have $x=x_0+bt$, so exactly one $t$ puts $x$ in $[0,b)$. The value of $y$ is then determined.
:::

::: exercise
Prove that if $n\ge1$ is not a perfect square, then $\sqrt n$ is irrational.
:::

::: solution
Suppose $\sqrt n=u/v$ with $u,v\ge1$. Then $nv^2=u^2$, so $v_p(n)+2v_p(v)=2v_p(u)$ for every prime $p$, and every $v_p(n)$ is even. Hence $n=\prod p^{v_p(n)}=\big(\prod p^{v_p(n)/2}\big)^2$ is a perfect square.
:::

::: exercise Primes of the form 4k+3
Show that there are infinitely many primes $p\equiv3\pmod4$. Hint: consider $N=4p_1\cdots p_k-1$.
:::

::: solution
Let $p_1,\dots,p_k$ be primes $\equiv3\pmod4$, and $N=4p_1\cdots p_k-1\equiv3\pmod4$. $N$ is odd. A product of numbers $\equiv1\pmod4$ is $\equiv1\pmod4$, so some prime factor $p$ of $N$ is $\equiv3\pmod4$. If $p=p_i$, then $p\mid4p_1\cdots p_k-N=1$, which is impossible. The same trick fails for $1\pmod4$: a product of primes $\equiv3$ can be $\equiv1$. Dirichlet's theorem (planned module) covers every progression $a+nq$ with $\gcd(a,q)=1$.
:::

::: exercise Fermat numbers
Let $F_n=2^{2^n}+1$ (here $F_n$ does *not* denote a Fibonacci number). Show that $F_0F_1\cdots F_{n-1}=F_n-2$, that distinct Fermat numbers are coprime, and deduce a second proof that there are infinitely many primes.
:::

::: solution
Induction: $F_0=3=F_1-2$, and $(F_n-2)F_n=(2^{2^n}-1)(2^{2^n}+1)=2^{2^{n+1}}-1=F_{n+1}-2$. If $d$ divides $F_m$ and $F_n$ with $m<n$, then $d$ divides $F_n-F_0\cdots F_{n-1}=2$. But $F_n$ is odd, so $d=1$. Choosing one prime factor of each $F_n$ gives infinitely many distinct primes.
:::
