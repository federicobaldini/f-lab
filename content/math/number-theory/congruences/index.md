<script setup>
import MultiplicationCircle from './components/MultiplicationCircle.vue'
import CrtGrid from './components/CrtGrid.vue'
</script>

Divisibility is a relation between integers. **Congruence turns it into arithmetic: the statement "$n$ divides $a-b$" becomes the equation $a=b$ in a finite ring $\Z/n\Z$, where one can add, subtract and multiply.** Division is the one operation that fails in general, and the [Euclidean algorithm](/math/number-theory/divisibility-and-primes) decides exactly when it works. This module builds the ring $\Z/n\Z$, finds its invertible elements, solves linear congruences completely, and proves the Chinese remainder theorem: arithmetic modulo $mn$ is arithmetic modulo $m$ and modulo $n$ side by side, when $m$ and $n$ are coprime. The old divisibility tests by $9$ and $11$ fall out as one-line computations. The next module, [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson), studies the group of invertible elements.

## Congruence and the ring ℤ/nℤ

Throughout, $n\ge1$ is an integer, the **modulus**.

::: definition Congruence
Integers $a$ and $b$ are **congruent modulo $n$**, written $a\equiv b\pmod n$, if $n\mid a-b$. The **residue class** of $a$ is $[a]=a+n\Z=\{a+kn:k\in\Z\}$, and $\Z/n\Z$ is the set of residue classes.
:::

The notation is Gauss's, from the *Disquisitiones Arithmeticae* (1801). He chose the symbol $\equiv$ because of the strong analogy with equality, and the next proposition justifies it.

::: proposition Congruence is compatible with + and ×
Congruence modulo $n$ is an equivalence relation. If $a\equiv a'$ and $b\equiv b'\pmod n$, then
$$
a+b\equiv a'+b',\qquad a-b\equiv a'-b',\qquad ab\equiv a'b'\pmod n .
$$
:::

::: proof
Reflexivity and symmetry are clear, and $n\mid a-b$, $n\mid b-c$ give $n\mid a-c$. For the operations, $(a+b)-(a'+b')=(a-a')+(b-b')$, and
$$
ab-a'b'=a(b-b')+(a-a')b',
$$
and both are multiples of $n$.
:::

So the operations $[a]+[b]=[a+b]$ and $[a][b]=[ab]$ do not depend on the representatives chosen. With them, $\Z/n\Z$ is a commutative ring with $[0]$ and $[1]$, because the ring axioms hold in $\Z$ and are inherited. By the [division theorem](/math/number-theory/divisibility-and-primes), every integer is congruent to exactly one of $0,1,\dots,n-1$, its **least non-negative residue**, so $\Z/n\Z$ has exactly $n$ elements.

By induction, the proposition extends to powers and polynomials: if $a\equiv b\pmod n$ and $f$ is a polynomial with integer coefficients, then $f(a)\equiv f(b)\pmod n$. This is what makes congruences useful for equations. For instance, $x^2\equiv0$ or $1\pmod4$ for every integer $x$, so $x^2+y^2\equiv3\pmod4$ has no solution, and no integer $\equiv3\pmod4$ is a sum of two squares.

::: remark Division is not compatible
$2\cdot3\equiv2\cdot0\pmod6$, but $3\not\equiv0\pmod6$. In $\Z/6\Z$ we have $[2][3]=[0]$ with $[2],[3]\ne[0]$: the ring has **zero divisors**, and a factor cannot be cancelled. The next section says exactly which factors can be.
:::

## Units and inverses

::: definition
A class $[a]\in\Z/n\Z$ is a **unit** (is **invertible**) if $[a][x]=[1]$ for some $x$, that is, if $ax\equiv1\pmod n$ is solvable. Then $[x]$ is the **modular inverse** of $a$ modulo $n$, written $a^{-1}\bmod n$. The units form a group under multiplication, written $(\Z/n\Z)^\times$.
:::

::: theorem Units of ℤ/nℤ
$[a]$ is a unit in $\Z/n\Z$ if and only if $\gcd(a,n)=1$. In that case the extended Euclidean algorithm computes the inverse: if $ax+ny=1$, then $a^{-1}\equiv x\pmod n$.
:::

::: proof
$ax\equiv1\pmod n$ means $ax+ny=1$ for some integer $y$. By [Bézout's identity](/math/number-theory/divisibility-and-primes), such $x,y$ exist if and only if $\gcd(a,n)=1$, and the extended Euclidean algorithm finds them.
:::

::: example
$17^{-1}\bmod101$: the Euclidean algorithm gives $101=5\cdot17+16$ and $17=1\cdot16+1$. Back-substituting, $1=17-16=17-(101-5\cdot17)=6\cdot17-101$. So $17^{-1}\equiv6\pmod{101}$. Check: $6\cdot17=102=101+1$.
:::

::: corollary
1. $\Z/n\Z$ is a field if and only if $n$ is prime.
2. **Cancellation**: if $\gcd(c,n)=1$, then $ac\equiv bc\pmod n$ implies $a\equiv b\pmod n$. In general, $ac\equiv bc\pmod n$ if and only if $a\equiv b\pmod{n/\gcd(c,n)}$.
:::

::: proof
(1) Every nonzero class is a unit exactly when every $a\in\{1,\dots,n-1\}$ is coprime to $n$, which means $n$ is prime. (For $n=1$ the ring has one element and is not a field.) (2) The first statement follows by multiplying by $c^{-1}$. For the second, let $d=\gcd(c,n)$, $c=dc'$ and $n=dn'$ with $\gcd(c',n')=1$. Then $n\mid(a-b)c$ if and only if $n'\mid(a-b)c'$, and by the coprime divisibility lemma this happens if and only if $n'\mid a-b$.
:::

The number of units, $|(\Z/n\Z)^\times|$, is the number of $a\in\{1,\dots,n\}$ coprime to $n$, written $\varphi(n)$ (Euler's function). Its formula and the group structure of the units are the subject of the next module.

## Linear congruences

A **linear congruence** is an equation $ax\equiv b\pmod n$ for the unknown $x$. "Solutions" are counted as residue classes modulo $n$.

::: theorem Linear congruences
Let $d=\gcd(a,n)$. The congruence $ax\equiv b\pmod n$ has a solution if and only if $d\mid b$. In that case it has exactly $d$ solutions modulo $n$, namely
$$
x\equiv x_0+k\,\frac nd\pmod n,\qquad k=0,1,\dots,d-1,
$$
where $x_0$ is the unique solution modulo $\frac nd$ of $\frac ad\,x\equiv\frac bd\pmod{\frac nd}$.
:::

::: proof
$ax\equiv b\pmod n$ means $ax+ny=b$ for some $y$. By the theorem on [linear Diophantine equations](/math/number-theory/divisibility-and-primes), this is solvable if and only if $d\mid b$. Suppose $d\mid b$. Dividing $ax-b=-ny$ by $d$ shows that $ax\equiv b\pmod n$ is equivalent to $\frac ad\,x\equiv\frac bd\pmod{\frac nd}$. Since $\gcd(\frac ad,\frac nd)=1$, $\frac ad$ is a unit modulo $\frac nd$, and the solution is the single class $x_0=\frac bd\big(\frac ad\big)^{-1}$ modulo $\frac nd$. One class modulo $\frac nd$ splits into the $d$ classes $x_0,x_0+\frac nd,\dots,x_0+(d-1)\frac nd$ modulo $n$.
:::

The figure shows the theorem as a picture. Place the residues around a circle and draw the map $x\mapsto ax\bmod n$. Solving $ax\equiv b$ means finding the arrows that land on $b$.

<MultiplicationCircle />

Things to try:

- $n=12$, $a=5$: the arrows permute the twelve residues, so every $b$ is hit exactly once, and the readout gives $5^{-1}\equiv5\pmod{12}$.
- $n=12$, $a=8$: $d=4$. The image consists of the multiples of $4$, each hit by exactly four arrows, and the four solutions of $8x\equiv4$ are spaced $\frac{12}4=3$ apart. Move $b$ to $5$: no arrow lands there.
- Choose $n$ prime: every $a\ne0$ gives a permutation. This is the field property.

::: intuition The map is a group homomorphism
$x\mapsto ax$ is a homomorphism of the additive group $\Z/n\Z$. Its kernel is the set of solutions of $ax\equiv0$, which has $d$ elements, and its image has $n/d$ elements. Every element of the image therefore has exactly $d$ preimages, a coset of the kernel. The theorem is this counting, made explicit.
:::

## The Chinese remainder theorem

The oldest known problem of this kind is in the Chinese mathematical text *Sunzi Suanjing*, whose date is uncertain, with estimates from the 3rd to the 5th century. It asks for a number that leaves remainder $2$ when divided by $3$, remainder $3$ when divided by $5$, and remainder $2$ when divided by $7$. The text gives $23$. The theorem below explains why the answer exists and is unique modulo $3\cdot5\cdot7=105$.

::: theorem Chinese remainder theorem
Let $m,n\ge1$ be coprime. Then
$$
\Z/mn\Z\to\Z/m\Z\times\Z/n\Z,\qquad k\bmod mn\ \mapsto\ (k\bmod m,\ k\bmod n)
$$
is an isomorphism of rings. In particular, for all $a,b$ the system $x\equiv a\pmod m$, $x\equiv b\pmod n$ has a solution, unique modulo $mn$.
:::

::: proof
The map is well defined, because $mn\mid k-k'$ implies $m\mid k-k'$ and $n\mid k-k'$. It respects $+$ and $\times$ by the compatibility proposition. It is injective: if $m\mid k$ and $n\mid k$, then $k=mk'$ and $n\mid mk'$, so $n\mid k'$ by the coprime divisibility lemma, and $mn\mid k$. Both sides have $mn$ elements, so an injective map is bijective.
:::

The counting argument gives no formula for the solution, but Bézout does. If $um+vn=1$, then $vn\equiv1\pmod m$ and $vn\equiv0\pmod n$, while $um\equiv0\pmod m$ and $um\equiv1\pmod n$. Hence
$$
x=a\,vn+b\,um
$$
solves the system. For Sunzi's problem, first combine $3$ and $5$: $2\cdot3-1\cdot5=1$, so $x\equiv2\cdot(-5)+3\cdot6=8\pmod{15}$. Then combine $15$ and $7$: $1\cdot15-2\cdot7=1$, so $x\equiv8\cdot(-14)+2\cdot15=-82\equiv23\pmod{105}$. By induction the theorem extends to any finite set of pairwise coprime moduli.

The figure lays out $\Z/m\Z\times\Z/n\Z$ as an $m\times n$ grid whose edges wrap around, so it is a torus. The integers $k=0,1,2,\dots$ walk across it diagonally.

<CrtGrid />

::: proposition Moduli with a common factor
Let $d=\gcd(m,n)$. The system $x\equiv a\pmod m$, $x\equiv b\pmod n$ is solvable if and only if $a\equiv b\pmod d$. Its solutions then form a single class modulo $\operatorname{lcm}(m,n)$.
:::

::: proof
If $x$ is a solution, then $d$ divides both $x-a$ and $x-b$, so $d\mid a-b$. Conversely, write $x=a+mt$. The second congruence becomes $mt\equiv b-a\pmod n$, which is solvable for $t$ by the linear congruence theorem when $d\mid b-a$. Two solutions differ by a common multiple of $m$ and $n$, that is, by a multiple of $\operatorname{lcm}(m,n)$.
:::

In the figure with $m=4$ and $n=6$, the walk returns to $(0,0)$ after $\operatorname{lcm}(4,6)=12$ steps. It visits only the cells with $i\equiv j\pmod2$, and the hatched cells are the systems with no solution.

::: corollary Units and the Chinese remainder theorem
For coprime $m,n$, the isomorphism restricts to a bijection $(\Z/mn\Z)^\times\to(\Z/m\Z)^\times\times(\Z/n\Z)^\times$, so $\varphi(mn)=\varphi(m)\varphi(n)$.
:::

::: proof
A ring isomorphism maps units to units, and the units of a product of rings are the pairs of units.
:::

::: remark Research connection: the theorem in rings
In any commutative ring $R$, two ideals $I,J$ with $I+J=R$ give $R/(I\cap J)\cong R/I\times R/J$. For $R=\Z$, $I=m\Z$ and $J=n\Z$, the condition $I+J=\Z$ is Bézout's identity $um+vn=1$, and $I\cap J=\operatorname{lcm}(m,n)\Z$. Applied to the prime factorisation $n=\prod p^{e_p}$, it reduces arithmetic modulo $n$ to arithmetic modulo prime powers. The compatible systems of residues modulo $p,p^2,p^3,\dots$ form the ring of $p$-adic integers. The same theorem for polynomial rings is Lagrange interpolation: a polynomial is determined modulo $\prod(x-x_i)$ by its values at distinct points $x_i$.
:::

## Divisibility tests

Since $10\equiv1\pmod9$, every power $10^k$ is $\equiv1\pmod9$, so a number is congruent modulo $9$ to the sum of its decimal digits. Since $10\equiv-1\pmod{11}$, it is congruent modulo $11$ to the alternating sum of its digits, starting from the units digit.

::: proposition Tests for 9, 11 and 7·11·13
Let $N=\sum_kd_k10^k$ with digits $d_k$. Then
$$
N\equiv\sum_kd_k\pmod9,\qquad N\equiv\sum_k(-1)^kd_k\pmod{11}.
$$
Writing $N=\sum_jB_j1000^j$ in blocks of three digits, $N\equiv\sum_j(-1)^jB_j\pmod{1001}$, and $1001=7\cdot11\cdot13$.
:::

::: proof
Substitute $10\equiv1\pmod9$, $10\equiv-1\pmod{11}$ and $1000\equiv-1\pmod{1001}$ into the expansion, using the compatibility of congruence with sums and products.
:::

**Casting out nines** checks a multiplication $ab=c$ by comparing the digit sums of both sides modulo $9$. If the check fails, the product is wrong. If it passes, the product may still be wrong: transposing two digits of $c$ does not change its digit sum. For example, $1234\cdot5678=7006652$, and the wrong answer $7060652$ passes the check modulo $9$ but fails it modulo $11$.

## Exercises

::: exercise
Find $23^{-1}\bmod 60$, and solve $6x\equiv4\pmod{10}$ and $6x\equiv5\pmod{10}$.
:::

::: solution
$60=2\cdot23+14$, $23=14+9$, $14=9+5$, $9=5+4$, $5=4+1$. Back-substituting gives $1=47\cdot23-18\cdot60$, so $23^{-1}\equiv47\pmod{60}$ (check: $47\cdot23=1081=18\cdot60+1$). For $6x\equiv4\pmod{10}$: $d=2$ divides $4$, and $3x\equiv2\pmod5$ gives $x\equiv4\pmod5$, so $x\equiv4$ or $9\pmod{10}$. For $6x\equiv5$, $2\nmid5$, so there is no solution.
:::

::: exercise
Show that an integer $\equiv7\pmod8$ is not a sum of three squares.
:::

::: solution
A square is $\equiv0,1$ or $4\pmod8$: check $x=0,\dots,7$, or note that odd squares are $\equiv1\pmod8$ because $(2k+1)^2=4k(k+1)+1$ and $k(k+1)$ is even. Sums of three values from $\{0,1,4\}$ give $0,1,2,3,4,5,6$ modulo $8$, but never $7$.
:::

::: exercise
In the grid figure, take $m=6$ and $n=9$. Predict how many cells the walk visits and which systems are unsolvable, then check. Solve $x\equiv5\pmod6$, $x\equiv2\pmod9$.
:::

::: solution
$\gcd(6,9)=3$ and $\operatorname{lcm}(6,9)=18$, so the walk visits $18$ of the $54$ cells, those with $i\equiv j\pmod3$. In the system, $5\equiv2\pmod3$, so it is solvable. $x=5+6t$ with $6t\equiv-3\pmod9$, that is $2t\equiv-1\equiv2\pmod3$, so $t\equiv1\pmod3$, and $x\equiv11\pmod{18}$.
:::

::: exercise
Prove that $n^5\equiv n\pmod{30}$ for every integer $n$.
:::

::: solution
By the Chinese remainder theorem it suffices to prove the congruence modulo $2$, $3$ and $5$, since $30=2\cdot3\cdot5$ with pairwise coprime factors. Modulo $p\in\{2,3,5\}$, check the $p$ residues: modulo $2$, $0^5=0$ and $1^5=1$; modulo $3$, $2^5=32\equiv2$; modulo $5$, $2^5=32\equiv2$, $3^5=243\equiv3$ and $4^5=1024\equiv4$. Fermat's little theorem (next module) explains the pattern: $n^p\equiv n\pmod p$. Modulo $2$ it gives $n^2\equiv n$, so $n^5\equiv n$; modulo $3$ it gives $n^3\equiv n$, so $n^5=n^3n^2\equiv n^3\equiv n$.
:::
