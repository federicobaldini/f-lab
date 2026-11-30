<script setup>
import PowerTable from './components/PowerTable.vue'
import FermatTest from './components/FermatTest.vue'
import RsaToy from './components/RsaToy.vue'
</script>

The [Congruences](/math/number-theory/congruences) module showed that multiplication by a unit $a$ permutes the units modulo $n$. **Multiplying all the units together before and after the permutation gives the same product, and comparing the two gives $a^{\varphi(n)}\equiv1\pmod n$.** That is Euler's theorem, and Fermat's little theorem is its case $n$ prime. Pairing each unit with its inverse gives Wilson's theorem, $(p-1)!\equiv-1\pmod p$, in the same way. This module proves the three theorems, then turns them into algorithms. Fermat's theorem gives a fast test that recognises most composite numbers, and the Carmichael numbers show where it fails. Euler's theorem, with fast exponentiation, gives the RSA cryptosystem.

## Euler's function

::: definition
**Euler's function** $\varphi(n)$ is the number of $k\in\{1,\dots,n\}$ with $\gcd(k,n)=1$, that is, the number of units of $\Z/n\Z$.
:::

So $\varphi(1)=1$, $\varphi(p)=p-1$ for a prime $p$, and $\varphi(12)=4$, counting $1,5,7,11$.

::: proposition Formula for φ
1. $\varphi(p^k)=p^k-p^{k-1}$ for a prime $p$ and $k\ge1$.
2. $\varphi(mn)=\varphi(m)\varphi(n)$ when $\gcd(m,n)=1$.
3. Hence, for $n\ge2$, $\displaystyle\varphi(n)=n\prod_{p\mid n}\Big(1-\frac1p\Big)$, the product running over the distinct primes dividing $n$.
:::

::: proof
(1) Among $1,\dots,p^k$, the numbers not coprime to $p^k$ are the multiples of $p$, and there are $p^{k-1}$ of them. (2) is the corollary of the Chinese remainder theorem in the [Congruences](/math/number-theory/congruences) module: the units modulo $mn$ correspond to pairs of units modulo $m$ and modulo $n$. (3) Factor $n=\prod p^{k_p}$ and apply (2) and (1): $\varphi(n)=\prod p^{k_p}(1-\frac1p)=n\prod(1-\frac1p)$.
:::

For example, $\varphi(360)=360\cdot\frac12\cdot\frac23\cdot\frac45=96$. The formula needs the factorisation of $n$. Without it, no efficient way to compute $\varphi(n)$ is known, and RSA depends on this.

::: proposition Divisor sum of φ
For every $n\ge1$, $\displaystyle\sum_{d\mid n}\varphi(d)=n$.
:::

::: proof
Sort the numbers $k=1,\dots,n$ by $g=\gcd(k,n)$. The $k$ with $\gcd(k,n)=g$ are $k=gj$ with $1\le j\le\frac ng$ and $\gcd(j,\frac ng)=1$, so there are $\varphi(\frac ng)$ of them. Summing over all divisors $g$ of $n$ counts every $k$ once, and as $g$ runs over the divisors of $n$ so does $d=\frac ng$.
:::

This identity is the counting step in the proof that a primitive root exists modulo every prime, in the [primitive roots](/math/number-theory/primitive-roots) module.

## Euler's theorem and Fermat's little theorem

::: theorem Euler's theorem
If $\gcd(a,n)=1$, then $a^{\varphi(n)}\equiv1\pmod n$.
:::

::: proof
Let $u_1,\dots,u_{\varphi(n)}$ be the units modulo $n$. Since $a$ is a unit, so is each $au_i$, and $au_i\equiv au_j$ implies $u_i\equiv u_j$ by cancellation. So $au_1,\dots,au_{\varphi(n)}$ are the same units in a different order, and their products agree:
$$
\prod_i(au_i)=a^{\varphi(n)}\prod_iu_i\equiv\prod_iu_i\pmod n .
$$
The product $\prod u_i$ is a unit, so it can be cancelled, which leaves $a^{\varphi(n)}\equiv1$.
:::

::: corollary Fermat's little theorem
Let $p$ be prime. If $p\nmid a$, then $a^{p-1}\equiv1\pmod p$. For every integer $a$, $a^p\equiv a\pmod p$.
:::

::: proof
$\varphi(p)=p-1$. Multiply by $a$ for the second form, which also holds when $p\mid a$, since then both sides are $\equiv0$.
:::

Fermat stated the theorem in a letter to Frénicle de Bessy in 1640, without proof. The first published proof is Euler's, from 1736, and Euler later extended it to all moduli with the function $\varphi$.

<PowerTable />

The table shows more than the theorem. Every unit row is periodic, and its period, the least $k\ge1$ with $a^k\equiv1$, divides $\varphi(n)$. That least $k$ is the **order** of $a$ modulo $n$, and the [primitive roots](/math/number-theory/primitive-roots) module studies it. In the language of groups, Euler's theorem is Lagrange's theorem for the group $(\Z/n\Z)^\times$, which has $\varphi(n)$ elements: the order of an element divides the order of the group.

::: remark Reducing exponents
If $\gcd(a,n)=1$ and $k\equiv k'\pmod{\varphi(n)}$, then $a^k\equiv a^{k'}\pmod n$. For example, $\varphi(10)=4$ and $2026\equiv2\pmod4$, so $7^{2026}\equiv7^2=49\equiv9\pmod{10}$: the last digit of $7^{2026}$ is $9$. In particular $a^{-1}\equiv a^{\varphi(n)-1}\pmod n$, a second way to compute inverses.
:::

### Computing powers quickly

Fermat's test and RSA both need $a^k\bmod n$ for exponents $k$ with hundreds of digits, so multiplying by $a$ $k$ times is out of the question.

::: proposition Square-and-multiply
Write $k=(b_Lb_{L-1}\dots b_0)_2$ in binary with $b_L=1$. Start with $x=a$ and, for $i=L-1,\dots,0$, replace $x$ by $x^2$, then by $xa$ if $b_i=1$, reducing modulo $n$ each time. At the end $x\equiv a^k\pmod n$. This uses at most $2L=2\lfloor\log_2k\rfloor$ multiplications modulo $n$.
:::

::: proof
After the step for $b_i$, $x\equiv a^{(b_L\dots b_i)_2}$, by induction: squaring doubles the exponent, and multiplying by $a$ adds the new binary digit, since $(b_L\dots b_i)_2=2\,(b_L\dots b_{i+1})_2+b_i$. Each of the $L$ steps uses one squaring and at most one more multiplication.
:::

A 2048-bit exponent therefore costs at most about 4100 multiplications of numbers below $n$, instead of about $2^{2048}$. The same doubling idea computes powers in any group.

## Wilson's theorem

::: theorem Wilson's theorem
If $p$ is prime, then $(p-1)!\equiv-1\pmod p$.
:::

::: proof
For $p=2$, $1!=1\equiv-1$. Let $p$ be odd. Every $a\in\{1,\dots,p-1\}$ has an inverse in the same set. An element is its own inverse when $a^2\equiv1$, that is $p\mid(a-1)(a+1)$, so $a\equiv\pm1$ because $p$ is prime. The other $p-3$ elements, $2,\dots,p-2$, split into pairs $\{a,a^{-1}\}$ with product $1$. So $(p-1)!\equiv1\cdot(p-1)\cdot1\equiv-1\pmod p$.
:::

::: proposition Converse of Wilson's theorem
If $n>4$ is composite, then $(n-1)!\equiv0\pmod n$. For $n=4$, $3!\equiv2$. Hence an integer $n\ge2$ is prime if and only if $(n-1)!\equiv-1\pmod n$.
:::

::: proof
If $n=ab$ with $1<a<b<n$, both $a$ and $b$ appear in $(n-1)!$, so $n\mid(n-1)!$. Otherwise $n=c^2$ with $c$ prime. If $c>2$, then $c<2c<c^2=n$, so $c$ and $2c$ both appear, and $c\cdot2c=2n$ divides $(n-1)!$. The remaining case is $n=4$. For the last claim, a composite $n$ has $(n-1)!\equiv0$ or $2$, never $-1$.
:::

The theorem was first printed by Edward Waring in his *Meditationes Algebraicae* (1770), who credited it to his student John Wilson and gave no proof. Lagrange gave the first proof, together with the converse. As a primality test it is useless: computing $(n-1)!\bmod n$ takes $n-2$ multiplications, while trial division needs only about $\sqrt n$ divisions.

## Testing primality with Fermat's theorem

Fermat's theorem gives a necessary condition for primality that can be checked fast with square-and-multiply. If $a^{n-1}\not\equiv1\pmod n$ for some $a$, then $n$ is certainly composite, although the computation finds no factor.

::: definition
Let $n>2$ be odd and $a\in\{1,\dots,n-1\}$. If $\gcd(a,n)=1$ and $a^{n-1}\not\equiv1\pmod n$, then $a$ is a **Fermat witness** for $n$, and it proves that $n$ is composite. If $n$ is composite and $a^{n-1}\equiv1\pmod n$, then $a$ is a **Fermat liar**, and $n$ is a **Fermat pseudoprime** to the base $a$.
:::

For example, $341=11\cdot31$ satisfies $2^{340}\equiv1\pmod{341}$, so it is a pseudoprime to the base $2$, but $3^{340}\not\equiv1$, so $3$ is a witness. Liars come with a guarantee about witnesses.

::: proposition Half of the units are witnesses
If a composite $n$ has at least one Fermat witness, then at least half of the units modulo $n$ are Fermat witnesses.
:::

::: proof
The liars are closed under multiplication and inverses: if $a^{n-1}\equiv1$ and $c^{n-1}\equiv1$, then $(ac)^{n-1}\equiv1$ and $(a^{-1})^{n-1}\equiv1$. Let $b$ be a witness. For every liar $a$, $ab$ is a witness, since otherwise $b=(ab)a^{-1}$ would be a liar. The map $a\mapsto ab$ is injective, so there are at least as many witnesses as liars.
:::

So a base chosen at random exposes such an $n$ with probability at least $\frac12$, and $20$ independent bases fail with probability at most $2^{-20}$. The proposition says nothing when there is no witness at all.

::: definition
A **Carmichael number** is a composite $n$ with $a^{n-1}\equiv1\pmod n$ for every $a$ coprime to $n$.
:::

<FermatTest />

::: theorem Korselt's criterion
A composite number $n$ is a Carmichael number if and only if $n$ is squarefree and $p-1$ divides $n-1$ for every prime $p\mid n$.
:::

::: proof
*If.* Let $\gcd(a,n)=1$ and $p\mid n$. Then $p\nmid a$, and $n-1=(p-1)t$, so $a^{n-1}=(a^{p-1})^t\equiv1\pmod p$ by Fermat. This holds for every prime factor $p$. Since $n$ is squarefree, $n$ is the product of these primes, and by the Chinese remainder theorem $a^{n-1}\equiv1\pmod n$.
*Only if, squarefree part.* Suppose $p^2\mid n$, and write $n=p^km$ with $k\ge2$ and $p\nmid m$. By the Chinese remainder theorem there is an $a$ with $a\equiv1+p\pmod{p^k}$ and $a\equiv1\pmod m$, and $a$ is coprime to $n$. By the binomial theorem, $(1+p)^{n-1}\equiv1+(n-1)p\pmod{p^2}$. If $a^{n-1}\equiv1\pmod n$, then $(n-1)p\equiv0\pmod{p^2}$, so $p\mid n-1$, which contradicts $p\mid n$. So $n$ is squarefree.
*Only if, divisibility part.* This needs a base $g$ whose powers run through all the units modulo $p$, a primitive root. With it, $g^{n-1}\equiv1\pmod p$ forces $p-1\mid n-1$. The existence of $g$ is proved in the [primitive roots](/math/number-theory/primitive-roots) module.
:::

The smallest Carmichael number is $561=3\cdot11\cdot17$: it is squarefree, and $2$, $10$ and $16$ all divide $560$. The next ones are $1105$, $1729$, $2465$ and $2821$. Korselt stated the criterion in 1899. Whether there are infinitely many Carmichael numbers stayed open until Alford, Granville and Pomerance proved in 1994 that there are. Practical primality tests strengthen the Fermat test, so that every odd composite number has many witnesses.

## RSA

In a **public-key cryptosystem** anyone can encrypt a message with a published key, but only the holder of a secret key can decrypt it. Diffie and Hellman proposed the idea, and Rivest, Shamir and Adleman gave the first practical construction in 1978. It is Euler's theorem with a trapdoor.

::: definition RSA keys
Choose distinct primes $p,q$, and let $n=pq$ and $\varphi(n)=(p-1)(q-1)$. Choose $e$ with $\gcd(e,\varphi(n))=1$, and let $d\equiv e^{-1}\pmod{\varphi(n)}$. The **public key** is $(n,e)$ and the **private key** is $d$. A message $m\in\Z/n\Z$ is **encrypted** as $c\equiv m^e\pmod n$ and **decrypted** as $c^d\bmod n$.
:::

::: theorem RSA decryption is correct
For every $m\in\Z$, $(m^e)^d\equiv m\pmod n$.
:::

::: proof
$ed=1+k\varphi(n)$ for some $k\ge0$. Modulo $p$: if $p\mid m$, both sides are $\equiv0$. Otherwise, by Fermat, $m^{ed}=m\cdot\big(m^{p-1}\big)^{k(q-1)}\equiv m\pmod p$. The same holds modulo $q$. By the Chinese remainder theorem, $m^{ed}\equiv m\pmod{pq}$.
:::

The proof uses Fermat for each prime and the Chinese remainder theorem, not Euler's theorem directly. This is why it also covers the messages that share a factor with $n$, for which Euler's theorem says nothing.

Encryption and decryption cost $O(\log n)$ multiplications by square-and-multiply. Computing $d$ from the public key needs $\varphi(n)$, and knowing $\varphi(n)$ is as hard as factoring $n$. In one direction, $\varphi(n)=(p-1)(q-1)$. In the other, $p+q=n-\varphi(n)+1$ and $pq=n$, so $p$ and $q$ are the roots of $x^2-(n-\varphi(n)+1)x+n$. No efficient classical algorithm for factoring large integers is known, and the security of RSA rests on that.

<RsaToy />

::: remark RSA as used in practice
RSA as defined here is deterministic: the same message always gives the same ciphertext, so an eavesdropper can test guesses. Practical systems encode the message with random padding before exponentiating, and use primes of hundreds of digits. The mathematics is the same as in the figure.
:::

## Exercises

::: exercise
Find the last two digits of $3^{1000}$.
:::

::: solution
$\varphi(100)=100\cdot\frac12\cdot\frac45=40$ and $40\mid1000$, so $3^{1000}\equiv1\pmod{100}$. The last two digits are $01$.
:::

::: exercise
In the power table, take $n=15$, where $\varphi(15)=8$. Check that $a^4\equiv1$ for every unit. Explain this with the Chinese remainder theorem.
:::

::: solution
$\Z/15\Z\cong\Z/3\Z\times\Z/5\Z$. Modulo $3$, $a^2\equiv1$, and modulo $5$, $a^4\equiv1$, by Fermat. Both give $a^4\equiv1$, so $a^4\equiv1\pmod{15}$. In general every unit modulo $n$ satisfies $a^L\equiv1$, where $L$ is the least common multiple of the $\varphi(p^k)$ over the prime powers $p^k\,\|\,n$, and $L$ can be much smaller than $\varphi(n)$.
:::

::: exercise
Let $p\equiv1\pmod4$ be prime. Show that $x=\big(\frac{p-1}2\big)!$ satisfies $x^2\equiv-1\pmod p$.
:::

::: solution
In $(p-1)!$, pair $k$ with $p-k\equiv-k$ for $k=1,\dots,\frac{p-1}2$: $(p-1)!\equiv\prod_k k\cdot(-k)=(-1)^{(p-1)/2}x^2$. The exponent $\frac{p-1}2$ is even, so Wilson gives $x^2\equiv-1$. For $p=13$: $6!=720\equiv5$ and $5^2=25\equiv-1\pmod{13}$.
:::

::: exercise
Show that a product $n=pq$ of two distinct primes is never a Carmichael number. Check $1729$ with Korselt's criterion.
:::

::: solution
Say $p<q$. If $q-1\mid n-1$, then since $n-1=pq-1=p(q-1)+(p-1)$, also $q-1\mid p-1$, which is impossible because $0<p-1<q-1$. So Carmichael numbers have at least three prime factors. $1729=7\cdot13\cdot19$ is squarefree, and $6$, $12$ and $18$ divide $1728$.
:::

::: exercise
An RSA public key is $(n,e)=(3233,17)$, and you learn that $\varphi(n)=3120$. Factor $n$ and find the private key.
:::

::: solution
$p+q=3233-3120+1=114$ and $pq=3233$, so $p,q$ are the roots of $x^2-114x+3233$, which are $53$ and $61$. Then $d\equiv17^{-1}\pmod{3120}$. The extended Euclidean algorithm gives $d=2753$, and indeed $17\cdot2753=46801=15\cdot3120+1$.
:::
