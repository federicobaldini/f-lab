<script setup>
import SquaresCircle from './components/SquaresCircle.vue'
import ReciprocityLattice from './components/ReciprocityLattice.vue'
import JacobiTrace from './components/JacobiTrace.vue'
</script>

For each odd prime $p$, exactly half of the nonzero residues modulo $p$ are squares. Which half it is looks irregular: $3$ is a square modulo $11$ and $13$, but not modulo $5$ or $7$. **Quadratic reciprocity says that whether $q$ is a square modulo $p$ and whether $p$ is a square modulo $q$ are tied together by a sign that depends only on $p$ and $q$ modulo $4$.** As a consequence, the primes $p$ modulo which $q$ is a square are determined by $p$ modulo $4q$. This module counts the squares, proves Euler's criterion, and derives Gauss's lemma and Eisenstein's lemma. It then proves the law by counting lattice points in a rectangle, extends the Legendre symbol to the Jacobi symbol (which can be computed without factoring), and applies it to sums of two squares.

## Squares modulo a prime

::: intuition
The map $x\mapsto x^2$ on the units modulo an odd prime $p$ sends $x$ and $-x$ to the same square, and $x\not\equiv-x$ because $p$ is odd. If nothing else collides, the map is exactly two-to-one, and its image is half of the units. Modulo a composite number more collisions can happen: $2^2\equiv7^2\equiv8^2\equiv13^2\equiv4\pmod{15}$.
:::

<SquaresCircle />

::: definition
Let $n\ge2$ and $\gcd(a,n)=1$. Then $a$ is a **quadratic residue** modulo $n$ if $x^2\equiv a\pmod n$ has a solution, and a **quadratic nonresidue** modulo $n$ otherwise.
:::

Modulo $13$ the quadratic residues are $1,3,4,9,10,12$, the squares of $\pm1,\pm4,\pm2,\pm3,\pm6,\pm5$. The other six units, $2,5,6,7,8,11$, are nonresidues.

::: proposition Counting quadratic residues
Let $p$ be an odd prime. Every quadratic residue modulo $p$ has exactly two square roots, and there are exactly $\frac{p-1}2$ quadratic residues and $\frac{p-1}2$ nonresidues among $1,\dots,p-1$.
:::

::: proof
If $x^2\equiv a$, then $(-x)^2\equiv a$ and $-x\not\equiv x$, since otherwise $p\mid2x$. By Lagrange's theorem on polynomial congruences, proved in [Primitive Roots](/math/number-theory/primitive-roots), $x^2-a$ has at most two roots modulo $p$. So the squaring map on the $p-1$ units is exactly two-to-one, and its image has $\frac{p-1}2$ elements.
:::

Both statements use that $p$ is prime. Modulo $15$, $4$ has the four square roots $2,7,8,13$, and only $1$ and $4$ are squares among the eight units. Modulo $8$ every unit squares to $1$. The figure has both as presets.

Which half are the squares? A primitive root answers it.

::: theorem Euler's criterion
Let $p$ be an odd prime and $p\nmid a$. Then $a^{(p-1)/2}\equiv\pm1\pmod p$, and $a$ is a quadratic residue modulo $p$ if and only if $a^{(p-1)/2}\equiv1\pmod p$.
:::

::: proof
Let $g$ be a primitive root modulo $p$ and write $a\equiv g^c$. The quadratic residues are the even powers $g^{2j}$. They are $\frac{p-1}2$ distinct units by the properties of the order, so by the proposition they are all the residues. Hence $a$ is a residue iff $c$ is even. Now $a^{(p-1)/2}\equiv g^{c(p-1)/2}$, which is $\equiv1$ iff $p-1\mid c\frac{p-1}2$, that is, iff $c$ is even. Finally $y=a^{(p-1)/2}$ satisfies $y^2=a^{p-1}\equiv1$ by Fermat, so $y\equiv\pm1$.
:::

This is the case $k=2$ of the theorem on power congruences in [Primitive Roots](/math/number-theory/primitive-roots), proved here again in two lines. Square-and-multiply computes $a^{(p-1)/2}\bmod p$ in about $2\log_2p$ multiplications. So deciding whether $a$ is a square is fast, even though finding a square root is a different problem.

## The Legendre symbol

::: definition
Let $p$ be an odd prime. The **Legendre symbol** $\leg ap$ is $0$ if $p\mid a$, $1$ if $a$ is a quadratic residue modulo $p$, and $-1$ if $a$ is a quadratic nonresidue modulo $p$.
:::

Legendre introduced the symbol in his *Essai sur la théorie des nombres* (1798). Euler's criterion reads
$$
\leg ap\equiv a^{(p-1)/2}\pmod p ,
$$ (1)
and both sides lie in $\{-1,0,1\}$, which are distinct modulo $p\ge3$. So (1) determines the symbol.

::: proposition Properties of the Legendre symbol
Let $p$ be an odd prime.
1. $\leg ap$ depends only on $a$ modulo $p$.
2. $\leg{ab}p=\leg ap\leg bp$ for all integers $a,b$.
3. $\leg{-1}p=(-1)^{(p-1)/2}$: $-1$ is a square modulo $p$ iff $p\equiv1\pmod4$.
:::

::: proof
(1) is clear from the definition. For (2), $(ab)^{(p-1)/2}=a^{(p-1)/2}b^{(p-1)/2}$, so both sides of (2) are congruent modulo $p$ by (1), and two elements of $\{-1,0,1\}$ that are congruent modulo $p$ are equal. (3) is (1) with $a=-1$.
:::

Part (2) says in words: the product of two residues is a residue, the product of a residue and a nonresidue is a nonresidue, and *the product of two nonresidues is a residue*. The last statement is not obvious without Euler's criterion. Modulo $13$: $2\cdot5=10$, a residue.

By multiplicativity, $\leg ap$ for any $a$ is the product of $\leg{-1}p$, $\leg2p$ and the symbols $\leg qp$ for the odd primes $q\mid a$. Part (3) is the **first supplement**. The next section finds $\leg2p$, and the one after that relates $\leg qp$ to $\leg pq$.

## Gauss's lemma and Eisenstein's lemma

Euler's criterion decides $\leg ap$ by a computation modulo $p$. Gauss's lemma turns that computation into a count of signs, and Eisenstein's lemma turns the count into a sum of integer parts, which is what the lattice-point proof will count.

::: lemma Gauss's lemma
Let $p$ be an odd prime, $p\nmid a$ and $h=\frac{p-1}2$. Let $\mu$ be the number of $k\in\{1,\dots,h\}$ such that the least positive residue of $ka$ modulo $p$ is larger than $\frac p2$. Then $\leg ap=(-1)^\mu$.
:::

::: proof
Let $r_k\in\{1,\dots,p-1\}$ be the residue of $ka$, for $k=1,\dots,h$. Fold each one into $\{1,\dots,h\}$: put $s_k=r_k$ if $r_k<\frac p2$ and $s_k=p-r_k$ if $r_k>\frac p2$. Then $r_k\equiv\pm s_k$, with the sign $-$ exactly $\mu$ times.
The $s_k$ are distinct. If $s_k=s_l$ with $k\ne l$, then $ka\equiv\pm la$, so $k\mp l\equiv0\pmod p$ because $p\nmid a$. That is impossible, since $0<|k\mp l|<p$ for $k,l\in\{1,\dots,h\}$ with $k\ne l$. So the $s_k$ are $h$ distinct numbers in $\{1,\dots,h\}$, which means they are $1,\dots,h$ in some order. Multiply all the congruences $ka\equiv\pm s_k$:
$$
a^h\,h!\equiv(-1)^\mu\,h!\pmod p .
$$
Cancel $h!$, which is prime to $p$. Then $a^h\equiv(-1)^\mu$, and Euler's criterion gives $\leg ap=(-1)^\mu$.
:::

For $p=13$ and $a=3$, the multiples $3,6,9,12,15,18$ reduce to $3,6,9,12,2,5$. Two of them, $9$ and $12$, exceed $6.5$, so $\leg3{13}=1$. Indeed $4^2=16\equiv3$. For $a=5$ the residues are $5,10,2,7,12,4$, and three exceed $6.5$, so $\leg5{13}=-1$.

::: lemma Eisenstein's lemma
Let $p$ be an odd prime, $a$ odd with $p\nmid a$, and $h=\frac{p-1}2$. Then
$$
\leg ap=(-1)^{T(a,p)},\qquad T(a,p)=\sum_{k=1}^{h}\Big\lfloor\frac{ka}p\Big\rfloor .
$$
:::

::: proof
With the notation of the previous proof, $ka=p\lfloor ka/p\rfloor+r_k$. Sum over $k$:
$$
a\sum_{k=1}^hk=p\,T(a,p)+\sum_kr_k .
$$
The $s_k$ are $1,\dots,h$ in some order, so $\sum_{k=1}^hk=\sum_ks_k$. Write $\sum_kr_k=\sum_ks_k+\sum_{r_k>p/2}(r_k-s_k)$, and note $r_k-s_k=2r_k-p$ for each of the $\mu$ residues $r_k>\frac p2$. Subtracting gives
$$
(a-1)\sum_{k=1}^hk=p\,T(a,p)-p\mu+2\sum_{r_k>p/2}r_k .
$$
Reduce modulo $2$. The left side is even because $a$ is odd, and $p$ is odd, so $T(a,p)\equiv\mu\pmod 2$. Gauss's lemma finishes the proof.
:::

The hypothesis that $a$ is odd cannot be dropped. For $a=2$ every $\lfloor 2k/p\rfloor$ is $0$, since $2k<p$, so $T(2,p)=0$ for every $p$, but $\leg23=-1$. The same computation still says what $\mu$ is for $a=2$.

::: corollary Second supplement
For every odd prime $p$,
$$
\leg2p=(-1)^{(p^2-1)/8},
$$
that is, $2$ is a quadratic residue modulo $p$ iff $p\equiv\pm1\pmod8$.
:::

::: proof
Take $a=2$ in the last display of the proof of Eisenstein's lemma, where $T(2,p)=0$: $\sum_{k=1}^hk=-p\mu+2\sum r_k$. Modulo $2$ this gives $\mu\equiv\frac{h(h+1)}2=\frac{p^2-1}8$, and Gauss's lemma gives the formula. Checking $p\equiv1,3,5,7\pmod8$ shows $\frac{p^2-1}8$ is even exactly for $p\equiv\pm1\pmod8$.
:::

For example, $2$ is a square modulo $7$ ($3^2=9\equiv2$) and modulo $17$ ($6^2=36\equiv2$), but not modulo $3$, $5$, $11$ or $13$.

## The law of quadratic reciprocity

::: theorem Law of quadratic reciprocity
Let $p$ and $q$ be distinct odd primes. Then
$$
\leg pq\leg qp=(-1)^{\frac{p-1}2\cdot\frac{q-1}2}.
$$ (2)
Equivalently, $\leg pq=\leg qp$ unless $p\equiv q\equiv3\pmod4$, in which case $\leg pq=-\leg qp$.
:::

The equivalence holds because $\frac{p-1}2\cdot\frac{q-1}2$ is odd exactly when both factors are odd, that is, when $p\equiv q\equiv3\pmod4$. By Eisenstein's lemma, applied once with the odd number $q$ and once with $p$, the left side of (2) is $(-1)^{T(q,p)+T(p,q)}$. So the theorem follows from an identity between integers, which the figure shows.

<ReciprocityLattice />

::: proof
Consider the open rectangle $R=\{(x,y):0<x<\frac p2,\ 0<y<\frac q2\}$. It contains the lattice points $(x,y)$ with $1\le x\le\frac{p-1}2$ and $1\le y\le\frac{q-1}2$, so $\frac{p-1}2\cdot\frac{q-1}2$ of them. The diagonal $y=\frac qpx$ from $(0,0)$ to the corner $(\frac p2,\frac q2)$ contains none of them: $py=qx$ would force $p\mid x$, but $0<x<p$.

*Below the diagonal.* In column $x=k$, the lattice points of $R$ with $y<\frac{kq}p$ are $y=1,\dots,\lfloor\frac{kq}p\rfloor$. This bound is less than $\frac q2$ because $k<\frac p2$, so all of these points lie in $R$. There are $\sum_{k=1}^{(p-1)/2}\lfloor\frac{kq}p\rfloor=T(q,p)$ points below the diagonal.

*Above the diagonal.* By the same argument with the roles of $x$ and $y$ exchanged, row $y=k$ contains $\lfloor\frac{kp}q\rfloor$ points with $x<\frac{kp}q$. There are $T(p,q)$ points above the diagonal.

Every lattice point of $R$ is on exactly one side, so $T(q,p)+T(p,q)=\frac{p-1}2\cdot\frac{q-1}2$. Eisenstein's lemma then gives (2).
:::

This is Eisenstein's proof, published in 1844 in volume 28 of the *Journal für die reine und angewandte Mathematik*. With $p=11$ and $q=7$, the default state of the figure, there are $7$ points below and $8$ above, and $7+8=15=5\cdot3$. So $\leg7{11}=-1$ and $\leg{11}7=\leg47=1$. Both primes are $\equiv3\pmod4$, so the signs differ, as the theorem says.

Together with the two supplements, reciprocity computes any Legendre symbol by repeatedly reducing and flipping. It also answers the question from the opening paragraph.

::: example Which primes have 3 and 5 as squares
Let $p\ne2,3,5$ be prime. Since $5\equiv1\pmod4$, $\leg5p=\leg p5$, and the squares modulo $5$ are $\pm1$. So $5$ is a square modulo $p$ iff $p\equiv\pm1\pmod5$. For example $4^2\equiv5\pmod{11}$ and $9^2\equiv5\pmod{19}$, while $x^2\equiv5$ has no solution modulo $7$ or $13$.
For $3$, reciprocity gives $\leg3p=(-1)^{(p-1)/2}\leg p3$. The first factor depends on $p$ modulo $4$ and the second on $p$ modulo $3$. Going through the four classes modulo $12$ that are prime to $6$ gives: $3$ is a square modulo $p$ iff $p\equiv\pm1\pmod{12}$. For instance $103\equiv7\pmod{12}$, so $x^2\equiv3\pmod{103}$ has no solution.
:::

In general, $\leg qp$ is determined by $p$ modulo $4q$, by the same argument. This is the precise sense in which the squares modulo $p$ are not irregular.

Euler stated a result equivalent to the law, which he could not prove, although he did prove the second supplement. Legendre's attempted proof relied on a lemma that he could not prove. Gauss published the first complete proofs in the *Disquisitiones Arithmeticae* (1801), where he called the law the fundamental theorem. Gauss's lemma first appeared in his third proof (1808). Eisenstein's lattice-point argument came 36 years later.

::: remark Beyond quadratic reciprocity (research connections)
Gauss's later proofs use the Gauss sum $\sum_{x\bmod p}\leg xp\zeta^x$ with $\zeta=e^{2\pi i/p}$, whose square is $\leg{-1}p\,p$. This places $\sqrt{\pm p}$ inside the cyclotomic field $\Q(\zeta)$. In that language, $\leg qp=1$ means that $p$ splits into two primes in the quadratic field $\Q(\sqrt q)$ or $\Q(\sqrt{-q})$, and reciprocity says that this splitting depends only on $p$ modulo a fixed number. Higher reciprocity laws exist too: in the same volume of the *Journal für die reine und angewandte Mathematik* as his lattice-point proof, Eisenstein published a proof of the reciprocity law for biquadratic residues. Artin's reciprocity law in class field theory is the common generalisation. The [Primes in Arithmetic Progressions](/math/number-theory/dirichlet-theorem) module uses the same objects, characters modulo $q$, to count primes.
:::

## The Jacobi symbol

Computing $\leg{1001}{9907}$ by reciprocity seems to need the factorisation $1001=7\cdot11\cdot13$ before each flip. The Jacobi symbol removes that need by allowing composite denominators.

::: definition
Let $n\ge1$ be odd, with prime factorisation $n=p_1p_2\cdots p_r$ (primes repeated). The **Jacobi symbol** is $\leg an=\prod_{i=1}^r\leg a{p_i}$, a product of Legendre symbols. For $n=1$ it is $1$.
:::

Jacobi introduced it in 1837. For prime $n$ it is the Legendre symbol, and it is still multiplicative in $a$ and depends only on $a$ modulo $n$, since each factor is and does.

::: theorem Reciprocity for the Jacobi symbol
Let $m,n$ be odd positive integers. Then
1. $\leg{-1}n=(-1)^{(n-1)/2}$ and $\leg2n=(-1)^{(n^2-1)/8}$;
2. if $\gcd(m,n)=1$, then $\leg mn\leg nm=(-1)^{\frac{m-1}2\cdot\frac{n-1}2}$.
:::

::: proof
For odd $m$ and $n$, $(mn-1)-(m-1)-(n-1)=(m-1)(n-1)$ is divisible by $4$, so $\frac{mn-1}2\equiv\frac{m-1}2+\frac{n-1}2\pmod2$. Likewise $(m^2n^2-1)-(m^2-1)-(n^2-1)=(m^2-1)(n^2-1)$ is divisible by $64$, so $\frac{m^2n^2-1}8\equiv\frac{m^2-1}8+\frac{n^2-1}8\pmod 2$. So the exponents $\frac{n-1}2$ and $\frac{n^2-1}8$ are additive modulo $2$ over products, and both sides of (1) are multiplicative in $n$. They agree for prime $n$ by the two supplements, so they agree for all odd $n$.
For (2), write $m=\prod_ip_i$ and $n=\prod_jq_j$. Since $\gcd(m,n)=1$, $p_i\ne q_j$ for all $i,j$, and the law for primes gives
$$
\leg mn\leg nm=\prod_{i,j}\leg{p_i}{q_j}\leg{q_j}{p_i}=(-1)^{\sum_i\frac{p_i-1}2\cdot\sum_j\frac{q_j-1}2}=(-1)^{\frac{m-1}2\cdot\frac{n-1}2},
$$
using the additivity of $\frac{\cdot-1}2$ modulo $2$ once more.
:::

The theorem gives an algorithm like Euclid's: reduce the top modulo the bottom, take out factors of $2$ with the second supplement, and flip two odd coprime numbers with (2). It stops when the top is $1$, or at $0$ if the gcd is not $1$. No factorisation is ever needed. Each flip followed by a reduction replaces the pair $(a,n)$ with $0<a<n$ by $(n\bmod a,\,a)$, and $n\bmod a<\frac n2$. So each flip at least halves the product of the two entries, and there are at most $\log_2(an)$ flips.

<JacobiTrace />

For example,
$$
\leg{219}{383}=-\leg{383}{219}=-\leg{164}{219}=-\leg{41}{219}=-\leg{219}{41}=-\leg{14}{41}=-\leg7{41}=-\leg{41}7=-\leg67=-\leg37=\leg73=1 .
$$
The first flip has $219\equiv383\equiv3\pmod4$, and $164=4\cdot41$ has its square factor $\leg2{219}^2=1$. Next, $\leg2{41}=1$ because $41\equiv1\pmod8$, and $\leg27=1$, which turns $-\leg67$ into $-\leg37$. The last flip has $3\equiv7\equiv3\pmod4$. Since $383$ is prime, $219$ is a square modulo $383$.

The Jacobi symbol does *not* say whether $a$ is a square modulo a composite $n$. If $\leg an=-1$, then some factor $\leg a{p_i}=-1$ and $a$ is not a square modulo $p_i$, so it is not a square modulo $n$. But $\leg2{15}=\leg23\leg25=(-1)(-1)=1$, although $2$ is not a square modulo $3$, let alone modulo $15$.

Euler's criterion can also fail for composite $n$. That failure detects compositeness.

::: proposition Euler's criterion detects composite numbers
Let $n\ge3$ be odd and let $E(n)$ be the set of units $a$ modulo $n$ with $a^{(n-1)/2}\equiv\leg an\pmod n$. Then $E(n)$ is a subgroup of $(\Z/n\Z)^\times$, and it is all of $(\Z/n\Z)^\times$ if and only if $n$ is prime. So for composite $n$, at least half of the units lie outside $E(n)$.
:::

::: proof
Both sides of the defining congruence are multiplicative in $a$, so $E(n)$ is closed under products, which is enough for a finite group. If $n$ is prime, $E(n)$ is everything by Euler's criterion. Let $n$ be composite, and let $p$ be a prime factor.
If $p^2\mid n$, let $a=1+\frac np$. Every prime factor of $n$ divides $\frac np$, so $a$ is a unit. By the binomial theorem $a^p\equiv1+n\equiv1\pmod n$ and $a\not\equiv1$, so $\ord_n(a)=p$. If $a\in E(n)$, then $a^{n-1}\equiv\leg an^2=1$, so $p\mid n-1$. That contradicts $p\mid n$.
Otherwise $n=pm$ with $p\nmid m$ and $m\ge3$. Let $b$ be a nonresidue modulo $p$. By the Chinese remainder theorem there is a unit $a$ with $a\equiv b\pmod p$ and $a\equiv1\pmod m$. Then $\leg an=\leg bp\leg1m=-1$. But $a^{(n-1)/2}\equiv1\pmod m$, so $a^{(n-1)/2}\not\equiv-1\pmod n$ because $m\ge3$. Either way $a\notin E(n)$. A proper subgroup has index at least $2$, which gives the last statement.
:::

So for an odd $n$, testing $a^{(n-1)/2}\equiv\leg an$ for a random unit $a$ either proves that $n$ is composite or passes with probability at most $\frac12$ when $n$ is composite. Both sides are fast to compute. Solovay and Strassen proposed this probabilistic primality test in 1977. Unlike the Fermat test of [Fermat, Euler and Wilson](/math/number-theory/fermat-euler-wilson), it has no analogue of Carmichael numbers (see the exercises).

## Sums of two squares

Which primes are sums of two squares? $5=2^2+1^2$, $13=3^2+2^2$, $17=4^2+1^2$, but not $3$, $7$ or $11$. A square is $\equiv0$ or $1\pmod 4$, so a sum of two squares is never $\equiv3\pmod4$. Fermat stated the converse for primes in a letter to Mersenne of 25 December 1640, without proof. Euler gave the first proof. Here is a short proof that uses the first supplement.

::: lemma A pigeonhole lemma
Let $p$ be prime and $p\nmid a$. There are integers $x,y$ with $0<|x|<\sqrt p$, $0<|y|<\sqrt p$ and $x\equiv ay\pmod p$.
:::

::: proof
Let $r=\lfloor\sqrt p\rfloor$. Since $p$ is not a square, $r<\sqrt p$ and $(r+1)^2>p$. The $(r+1)^2$ numbers $u-av$ with $0\le u,v\le r$ cannot be distinct modulo $p$, so $u-av\equiv u'-av'$ for two different pairs. Put $x=u-u'$ and $y=v-v'$. Then $x\equiv ay$, $|x|,|y|\le r<\sqrt p$, and $(x,y)\ne(0,0)$. If $y=0$, then $p\mid x$ with $|x|<p$, so $x=0$, which is a contradiction. If $x=0$, then $p\mid ay$, so $y=0$. Hence both are nonzero.
:::

::: theorem Fermat's two-squares theorem
An odd prime $p$ is a sum of two squares if and only if $p\equiv1\pmod4$.
:::

::: proof
Necessity was shown above. Let $p\equiv1\pmod4$. By the first supplement there is an $a$ with $a^2\equiv-1\pmod p$. Take $x,y$ from the lemma. Then $x^2\equiv a^2y^2\equiv-y^2$, so $p\mid x^2+y^2$, and $0<x^2+y^2<2p$. Hence $x^2+y^2=p$.
:::

The proof gives an algorithm. For $p=1009$, $a=469$ satisfies $a^2\equiv-1$, and the search over $y\le31$ finds $1009=28^2+15^2$. The theorem extends to all integers.

::: theorem Sums of two squares
An integer $n\ge1$ is a sum of two squares if and only if every prime $q\equiv3\pmod4$ divides $n$ to an even power.
:::

::: proof
*If.* We have $2=1^2+1^2$, every $p\equiv1\pmod4$ is a sum of two squares, $q^2=q^2+0^2$, and
$$
(a^2+b^2)(c^2+d^2)=(ac-bd)^2+(ad+bc)^2,
$$
so products of sums of two squares are sums of two squares.
*Only if.* Induction on $n$. Let $n=x^2+y^2$ and let $q\equiv3\pmod4$ divide $n$. If $q\nmid y$, then $(xy^{-1})^2\equiv-1\pmod q$, which contradicts $\leg{-1}q=-1$. So $q\mid y$, then $q\mid x$, and $q^2\mid n$ with $\frac n{q^2}=(\frac xq)^2+(\frac yq)^2$. By induction $q$ divides $\frac n{q^2}$ to an even power, and so it divides $n$ to an even power.
:::

So $65=5\cdot13=8^2+1^2=7^2+4^2$, while $21=3\cdot7$ is not a sum of two squares even though $21\equiv1\pmod4$. The identity in the proof is the multiplicativity of the norm $|a+bi|^2$ of Gaussian integers. In that language, the theorem says which primes $p$ factor in $\Z[i]$: exactly those with $\leg{-1}p=1$, together with $2$.

## Exercises

::: exercise
Show that for a prime $p>3$, $\leg{-3}p=1$ if and only if $p\equiv1\pmod3$.
:::

::: solution
By multiplicativity and reciprocity, $\leg{-3}p=\leg{-1}p\leg3p=(-1)^{(p-1)/2}\cdot(-1)^{(p-1)/2}\leg p3=\leg p3$, because $\frac{3-1}2=1$. And $\leg p3=1$ iff $p\equiv1\pmod3$.
:::

::: exercise
Without the figure, predict the numbers of lattice points below and above the diagonal for $p=5$ and $q=13$, and the two Legendre symbols. Then check with the figure.
:::

::: solution
Below: $\lfloor\frac{13}5\rfloor+\lfloor\frac{26}5\rfloor=2+5=7$. Above: $\sum_{k=1}^6\lfloor\frac{5k}{13}\rfloor=0+0+1+1+1+2=5$. The total is $12=2\cdot6$. So $\leg{13}5=(-1)^7=-1$, which is $\leg35=-1$, and $\leg5{13}=(-1)^5=-1$, as found with Gauss's lemma. Since $5\equiv1\pmod4$ the two symbols agree.
:::

::: exercise
Let $q\equiv3\pmod4$ be prime, and suppose that $p=2q+1$ is also prime. Show that $p\mid2^q-1$. Deduce that $2^{11}-1$ is composite.
:::

::: solution
$q=4j+3$ gives $p=8j+7\equiv7\pmod8$, so $\leg2p=1$ by the second supplement. Euler's criterion gives $2^{(p-1)/2}=2^q\equiv1\pmod p$. For $q=11$, $p=23$ and $2^{11}-1=2047=23\cdot89$. Whenever $q>3$, $p=2q+1<2^q-1$, so $2^q-1$ is composite.
:::

::: exercise
Show that there are infinitely many primes $p\equiv1\pmod4$.
:::

::: solution
Let $p_1,\dots,p_k$ be such primes and $N=(2p_1\cdots p_k)^2+1$. $N$ is odd and greater than $1$, so it has an odd prime factor $p$. Then $(2p_1\cdots p_k)^2\equiv-1\pmod p$, so $\leg{-1}p=1$ and $p\equiv1\pmod4$. And $p\ne p_i$, since $p_i\mid N-1$. So no finite list contains all of them.
:::

::: exercise
The number $561=3\cdot11\cdot17$ is a Carmichael number: $a^{560}\equiv1\pmod{561}$ for every unit $a$. Show that $5\notin E(561)$, so the test of the proposition on Euler's criterion detects that $561$ is composite. Is $2\in E(561)$?
:::

::: solution
Compute $5^{280}$ with the Chinese remainder theorem. Modulo $3$: $5\equiv2$ and $2^{280}=4^{140}\equiv1$. Modulo $11$: $5^{10}\equiv1$ and $10\mid280$, so $5^{280}\equiv1$. Modulo $17$: $280=17\cdot16+8$, so $5^{280}\equiv5^8$, and $5^2\equiv8$, $5^4\equiv64\equiv13$, $5^8\equiv169\equiv-1$. So $5^{280}$ is $\equiv1$ modulo $3$ but $\equiv-1$ modulo $17$, hence $\not\equiv\pm1\pmod{561}$, and $5\notin E(561)$. For $a=2$: $561\equiv1\pmod8$, so $\leg2{561}=1$, and $2^{280}\equiv1\pmod{561}$ (by the same method: $2^{280}\equiv1$ modulo $3$, $11$ and $17$, using $2^8\equiv1\pmod{17}$). So $2\in E(561)$: a single base can be fooled.
:::
