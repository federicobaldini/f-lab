<script setup>
import ProofLogicLab from './components/ProofLogicLab.vue'
import DescentLab from './components/DescentLab.vue'
import CounterexampleScanner from './components/CounterexampleScanner.vue'
</script>

A proof is a chain of steps, each licensed by a valid inference. **Each standard proof technique is one equivalence from [Propositions and Quantifiers](/math/foundations/propositional-logic) put to work: contraposition uses $p\to q\equiv\lnot q\to\lnot p$, contradiction uses $p\to q\equiv\lnot(p\land\lnot q)$, and a counterexample uses $\lnot\forall n\,P(n)\equiv\exists n\,\lnot P(n)$.** This module shows each technique on a short theorem about integers. It proves direct statements about parity and divisibility, uses contraposition to show that $n^2$ even forces $n$ even, and proves by contradiction that $\sqrt2$ is irrational. The contradiction argument then becomes a descent that works for every $\sqrt d$ with $d$ not a perfect square. The module then treats proof by cases, existence proofs with and without a construction, and uniqueness. It ends with counterexamples: how one integer refutes a statement that forty cases confirmed, and how a theorem fails when one of its hypotheses is dropped.

## Direct proof

Most theorems have the form $\forall x\,\big(P(x)\to Q(x)\big)$: for every object $x$ of some kind, if $x$ has property $P$, then it has property $Q$. A **direct proof** of such a statement has a fixed shape:

1. *Let $x$ be arbitrary.* Nothing is assumed about $x$ beyond its kind.
2. *Assume $P(x)$.*
3. Derive $Q(x)$ from $P(x)$, definitions and earlier results, one valid step at a time.

Step 1 proves the universal statement, since the argument applies to every $x$ at once. Step 2 proves the implication, since $P(x)\to Q(x)$ is false only when $P(x)$ is true and $Q(x)$ is false, and the derivation excludes that case. A direct proof starts by unfolding the definitions, so the definitions have to be exact.

::: definition
An integer $n$ is **even** if $n=2k$ for some integer $k$, and **odd** if $n=2k+1$ for some integer $k$. For integers $a$ and $b$, $a$ **divides** $b$, written $a\mid b$, if $b=ak$ for some integer $k$. A **prime number** is an integer $p\ge2$ whose only positive divisors are $1$ and $p$.
:::

::: proposition Divisibility is transitive
For all integers $a,b,c$: if $a\mid b$ and $b\mid c$, then $a\mid c$.
:::

::: proof
Let $a,b,c$ be integers with $a\mid b$ and $b\mid c$. By definition, $b=ak$ and $c=bl$ for some integers $k,l$. Then $c=(ak)l=a(kl)$, and $kl$ is an integer, so $a\mid c$.
:::

The parity of an integer is used throughout this module, so it is stated once with its proof.

::: lemma Parity
Every integer is even or odd, and no integer is both. The product of two odd integers is odd.
:::

::: proof
By the division theorem, proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes), every integer $n$ can be written as $n=2q+r$ with $q$ an integer and $r\in\{0,1\}$. So $n$ is even ($r=0$) or odd ($r=1$). If $n$ were both, then $2a=2b+1$ for some integers $a,b$, so $2(a-b)=1$ and $a-b$ would be an integer strictly between $0$ and $1$. There is no such integer. Finally, $(2k+1)(2l+1)=4kl+2k+2l+1=2(2kl+k+l)+1$ is odd.
:::

## Contraposition

Some statements resist a direct proof. Take "if $n^2$ is even, then $n$ is even". A direct proof starts from $n^2=2k$ and has to reach a statement about $n$ itself. Nothing obvious leads there, since taking square roots leaves the integers. The **contrapositive** of $P\to Q$ is $\lnot Q\to\lnot P$, and the two are logically equivalent. A **proof by contraposition** proves $\lnot Q\to\lnot P$ directly.

::: proposition Even squares
For every integer $n$: if $n^2$ is even, then $n$ is even.
:::

::: proof
We prove the contrapositive: if $n$ is not even, then $n^2$ is not even. By the parity lemma, "not even" means "odd". So let $n$ be odd. Then $n^2=n\cdot n$ is a product of two odd integers, which is odd by the parity lemma, and so it is not even.
:::

The contrapositive turned a hypothesis about $n^2$, which is hard to use, into a hypothesis about $n$, which gives a formula $n=2k+1$ to compute with. This is when contraposition helps: when $\lnot Q$ is more concrete than $P$.

The proposition proves only one direction. Its **converse**, "if $n$ is even then $n^2$ is even", is a different statement and needs its own proof. Here that proof is one line: $(2k)^2=2(2k^2)$. Together the two directions give the biconditional "$n$ is even if and only if $n^2$ is even". Mistaking a statement for its converse is the most common error in a proof. The figure below shows that proving the converse proves nothing about the original.

## Contradiction

A **proof by contradiction** of a statement $S$ assumes $\lnot S$ and derives a contradiction: a statement $R$ together with its negation $\lnot R$. Since $\lnot S\to(R\land\lnot R)$ can be true only if $\lnot S$ is false, $S$ follows. For an implication $P\to Q$, the assumption $\lnot(P\to Q)$ is $P\land\lnot Q$: one assumes the hypothesis *and* the negation of the conclusion, and both may be used.

::: definition
A real number is **rational** if it equals $p/q$ for some integers $p$ and $q$ with $q\ne0$, and **irrational** otherwise.
:::

The proof below uses one property of the positive integers. **Well-ordering principle:** every nonempty set of positive integers has a least element. It is used here as known, and it is discussed with induction in [Induction and the Natural Numbers](/math/foundations/induction) (*planned*).

::: theorem √2 is irrational
There are no integers $p,q$ with $q\ne0$ and $(p/q)^2=2$.
:::

::: proof
Suppose, for contradiction, that $\sqrt2=p/q$ with integers $p,q$ and $q\ne0$. Replacing $p,q$ by $|p|,|q|$, we may take $p,q>0$. The set of positive integers $q$ for which some positive integer $p$ gives $\sqrt2=p/q$ is then nonempty. By well-ordering, choose such a pair with $q$ least.

Squaring gives $p^2=2q^2$, so $p^2$ is even, and $p$ is even by the proposition on even squares. Write $p=2r$. Then $4r^2=2q^2$, so $q^2=2r^2$ is even, and $q$ is even. Write $q=2s$ with $0<s<q$. Then $\sqrt2=p/q=r/s$ is a representation with a smaller positive denominator than the least one. This is a contradiction, so $\sqrt2$ is irrational.
:::

The contradiction here is "$q$ is least, and $s<q$ is a smaller admissible denominator". The proof uses the proposition proved by contraposition. Each technique is a valid argument form, and the next figure checks each form by truth table.

<ProofLogicLab />

The preset "a consequence that is not a contradiction" shows the usual failure. A proof that assumes $P\land\lnot Q$ and derives some statement $R$ proves nothing unless $R$ is known to be false. The figure marks the rows where $R$ is true and $P\to Q$ fails.

::: remark Contradiction or contraposition?
A proof of $\lnot Q\to\lnot P$ is also a proof by contradiction: assume $P$ and $\lnot Q$, derive $\lnot P$, and $P\land\lnot P$ is the contradiction. The converse does not hold. A proof by contradiction may use $P$ and $\lnot Q$ together, as the proof above used both "$\sqrt2=p/q$" and "$q$ is least". When a proof by contradiction never uses $P$ until its last line, it is better rewritten as a contraposition, which states what was actually proved.
:::

### Descent: √d for every non-square d

The parity argument is specific to $2$. A different contradiction proof works for every $d$, and it shows *how* a rational square root would fail. If $m\le\sqrt d<m+1$ with $m$ an integer and $\sqrt d=p/q$, then $q(\sqrt d-m)$ is an integer smaller than $q$, and it is again a denominator for $\sqrt d$.

::: theorem Irrational square roots
Let $d$ be a positive integer that is not a perfect square. Then $\sqrt d$ is irrational.
:::

::: proof
Suppose $\sqrt d=p/q$ with $p,q$ positive integers, and by well-ordering choose $q$ least. Let $m=\lfloor\sqrt d\rfloor$, the integer with $m\le\sqrt d<m+1$. If $\sqrt d=m$, then $d=m^2$ would be a perfect square. So $m<\sqrt d<m+1$. Define
$$
q'=p-mq,\qquad p'=dq-mp.
$$
Both are integers. Since $p=\sqrt d\,q$, we have $q'=q(\sqrt d-m)$, and $0<\sqrt d-m<1$ gives $0<q'<q$. Using $\sqrt d\,p=\sqrt d\sqrt d\,q=dq$,
$$
\sqrt d\,q'=\sqrt d\,p-m\sqrt d\,q=dq-mp=p'.
$$
So $p'=\sqrt d\,q'>0$ and $\sqrt d=p'/q'$, with a positive denominator $q'<q$. This contradicts the choice of $q$.
:::

The step $(p,q)\mapsto(p',q')$ makes sense for any fraction, not only for a hypothetical exact one. Expanding the squares gives the identity
$$
p'^2-d\,q'^2=-(d-m^2)\,(p^2-d\,q^2), \tag{1}
$$
so the step multiplies the number $p^2-dq^2$ by the fixed factor $-(d-m^2)$. If $p/q$ lies strictly between $m$ and $m+1$, then $0<q'<q$ by the same computation as in the proof, with $p/q$ in place of $\sqrt d$. Repeating the step, the denominators decrease strictly, so after finitely many steps the fraction leaves the window $(m,m+1)$. If $p/q$ were exactly $\sqrt d$, every fraction in the sequence would equal $\sqrt d$ by the proof, and it would never leave the window. This is the contradiction, seen in motion. The figure runs the step on fractions close to $\sqrt d$.

<DescentLab />

For $d=2$ the step is $(p,q)\mapsto(2q-p,\,p-q)$, and $99/70\mapsto41/29\mapsto17/12\mapsto7/5\mapsto3/2\mapsto1/1$. The last column alternates between $1$ and $-1$, so none of these fractions is $\sqrt2$, although $99/70$ agrees with $\sqrt2$ to four decimal places. For $d=3$ the factor in (1) is $-2$, and from $97/56$ the last column runs $1,-2,4,\ldots,64$.

The hypothesis "not a perfect square" is used exactly once, to get $m<\sqrt d$. It cannot be dropped: $\sqrt4=2=6/3$. In the preset $d=4$, $6/3$, the fraction equals $m=2$, so it is not inside the window, and the step gives $q'=6-2\cdot3=0$, which is not a denominator. The proof breaks at the point where it used the hypothesis.

::: remark Research connection: proofs by contradiction in intuitionistic logic
Intuitionistic logic, which grew out of L. E. J. Brouwer's intuitionistic mathematics and was formalised by Heyting in 1930, is classical logic without the law of excluded middle $A\lor\lnot A$ and without double-negation elimination $\lnot\lnot A\to A$. In that logic a contradiction can prove only negative statements: deriving a contradiction from $A$ proves $\lnot A$, but deriving a contradiction from $\lnot A$ proves only $\lnot\lnot A$, not $A$. The irrationality of $\sqrt2$ is a negative statement, "$\sqrt2$ is not equal to any $p/q$", so its proof by contradiction is intuitionistically valid. The non-constructive existence proof in the next section uses excluded middle and is not. See the Stanford Encyclopedia entry *Intuitionistic Logic*.
:::

## Cases and biconditionals

A **proof by cases** splits the hypothesis into cases that together cover every possibility, and proves the conclusion in each. Its form is the valid argument $p\lor q,\ p\to r,\ q\to r\models r$, which is a preset of the figure above. The cases must be exhaustive. Here they come from the parity lemma.

::: proposition Squares modulo 4
For every integer $n$, the remainder of $n^2$ on division by $4$ is $0$ or $1$.
:::

::: proof
By the parity lemma, $n$ is even or odd. If $n=2k$, then $n^2=4k^2$ and the remainder is $0$. If $n=2k+1$, then $n^2=4(k^2+k)+1$ and the remainder is $1$.
:::

::: corollary
No integer of the form $4k+3$ is a sum of two squares of integers.
:::

::: proof
By the proposition, $a^2=4s+r_1$ and $b^2=4t+r_2$ with $r_1,r_2\in\{0,1\}$. So $a^2+b^2=4(s+t)+(r_1+r_2)$ with $r_1+r_2\in\{0,1,2\}$. Remainders on division by $4$ are unique (proved in the next section), so the remainder of $a^2+b^2$ is $0$, $1$ or $2$, never $3$.
:::

When the cases differ only by renaming, one case suffices, and the proof says **without loss of generality**. For example, to prove $\max(x,y)+\min(x,y)=x+y$ for real $x,y$, one may assume $x\le y$, because the statement is symmetric in $x$ and $y$.

A **biconditional** $P\leftrightarrow Q$ is proved by proving $P\to Q$ and $Q\to P$, each by any technique. "$n$ is even if and only if $n^2$ is even" was proved this way: one direction directly and the other by contraposition. To prove that several statements $P_1,\ldots,P_k$ are equivalent, it suffices to prove the cycle $P_1\to P_2\to\cdots\to P_k\to P_1$.

## Existence and uniqueness

A statement $\exists x\,P(x)$ is proved by finding an $x$ with $P(x)$. A **constructive proof** names such an $x$, or gives a method that produces one. A **non-constructive proof** shows that an $x$ exists without identifying it, typically by excluded middle or by contradiction.

::: proposition Gaps between primes
For every integer $n\ge1$ there are $n$ consecutive integers, none of which is prime.
:::

::: proof
Take $(n+1)!+k$ for $k=2,3,\ldots,n+1$. Each $k$ in this range divides $(n+1)!=1\cdot2\cdots(n+1)$ and divides $k$, so it divides the sum. The sum is larger than $k\ge2$, so it has a divisor other than $1$ and itself, and it is not prime.
:::

The proof constructs the numbers. For $n=3$ they are $26,27,28$. The next proof establishes existence and does not say which of two candidates works.

::: proposition
There exist irrational numbers $a,b$ such that $a^b$ is rational.
:::

::: proof
Consider $x=\sqrt2^{\sqrt2}$. Either $x$ is rational or it is not. If $x$ is rational, take $a=b=\sqrt2$, which is irrational. If $x$ is irrational, take $a=x$ and $b=\sqrt2$. Then
$$
a^b=\big(\sqrt2^{\sqrt2}\big)^{\sqrt2}=\sqrt2^{\sqrt2\cdot\sqrt2}=\sqrt2^{\,2}=2,
$$
which is rational. In both cases the required $a,b$ exist.
:::

The proof does not decide which case holds. It is settled by a much deeper result. The **Gelfond–Schneider theorem**, proved independently by Gelfond and by Schneider in 1934, says that if $a$ and $b$ are algebraic numbers with $a\notin\{0,1\}$ and $b$ irrational, then $a^b$ is transcendental. With $a=b=\sqrt2$ it shows that $\sqrt2^{\sqrt2}$ is transcendental, so in particular irrational, and the second case is the true one. The theorem answered Hilbert's seventh problem. An exercise below gives a constructive example with elementary means.

::: remark Euclid's proof is a construction
Euclid's *Elements*, Book IX, Proposition 20, states that "prime numbers are more than any assigned multitude of prime numbers". Euclid's proof takes three given primes $A,B,C$, forms the least number measured by all three, and adds the unit. Either this number is prime, or it is measured by some prime $G$. In the second case a short argument by contradiction shows that $G$ is none of $A,B,C$. So the proof is a construction: from any finite list of primes it produces a new prime. It is often retold as a proof by contradiction that starts from "suppose there are finitely many primes", but the only contradiction in it proves a negative statement, that $G$ is new. A modern proof is in [Divisibility and Primes](/math/number-theory/divisibility-and-primes).
:::

A statement of **uniqueness**, "there is at most one $x$ with $P(x)$", is proved by assuming $P(x)$ and $P(y)$ and deriving $x=y$. Existence and uniqueness together give $\exists!\,x\,P(x)$.

::: proposition Uniqueness of quotient and remainder
Let $a$ and $b\ge1$ be integers. There is at most one pair of integers $(q,r)$ with $a=qb+r$ and $0\le r<b$.
:::

::: proof
Suppose $a=qb+r=q'b+r'$ with $0\le r,r'<b$. Then $(q-q')\,b=r'-r$, so $r'-r$ is a multiple of $b$. Since $-b<r'-r<b$, the only such multiple is $0$. So $r=r'$, and then $(q-q')\,b=0$ with $b\ne0$ gives $q=q'$.
:::

Existence of the pair is the division theorem, proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes). The corollary on sums of two squares used the uniqueness.

## Counterexamples and failing hypotheses

The negation of $\forall n\,\big(P(n)\to Q(n)\big)$ is $\exists n\,\big(P(n)\land\lnot Q(n)\big)$. So a universal statement is refuted by a single **counterexample**: one $n$ that satisfies the hypothesis and violates the conclusion. In the other direction, no number of confirming instances proves a universal statement over an infinite domain. The figure evaluates four statements about integers at every $n$ in a range.

<CounterexampleScanner />

The polynomial $n^2+n+41$ is prime for $n=0,1,\ldots,39$, and then $40^2+40+41=1681=41^2$. In the same way, $2^n-1$ is prime for the primes $n=2,3,5,7$, and $2^{11}-1=2047=23\cdot89$. Fermat conjectured that every number $2^{2^n}+1$ is prime. These numbers are $3,5,17,257,65537$ for $n=0,\ldots,4$, all prime, and Euler showed in 1732 that $2^{32}+1=641\cdot6700417$.

The two Mersenne presets show a statement and its converse with opposite fates. "If $n$ is prime then $2^n-1$ is prime" is false. "If $2^n-1$ is prime then $n$ is prime" is a theorem, proved by contraposition in the exercises. The scanner cannot tell the difference between "true" and "no counterexample in this range". Only the proof can.

Counterexamples also show which hypotheses of a theorem are needed. Each hypothesis should be used in the proof. To see that one is necessary, drop it and find a counterexample to what remains.

::: example Dropping a hypothesis

1. The theorem on irrational square roots needs "$d$ is not a perfect square": $\sqrt4=2$. Its proof used the hypothesis once, to get $m<\sqrt d$.
2. The proposition on even squares says $2\mid n^2\Rightarrow 2\mid n$. For a prime $p$, the same statement $p\mid n^2\Rightarrow p\mid n$ holds by Euclid's lemma, proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes). For $d=4$ it fails: $4\mid 2^2$ and $4\nmid2$. The last preset of the figure scans $d\mid n^2\Rightarrow d\mid n$ for each $d\le30$. Counterexamples appear exactly when $d$ is divisible by the square of a prime, as the exercises prove.
3. The non-constructive existence proof needs $a$ and $b$ irrational, and both cases supply irrational numbers. Without that requirement the statement is trivial: $a=b=1$ gives $a^b=1$.
:::

## Exercises

::: exercise
Prove that for every integer $n$, if $3\mid n^2$ then $3\mid n$. Then adapt the proof that $\sqrt2$ is irrational to show that $\sqrt3$ is irrational.
:::

::: solution
Contraposition: suppose $3\nmid n$. By the division theorem $n=3k+1$ or $n=3k+2$. Then $n^2=3(3k^2+2k)+1$ or $n^2=3(3k^2+4k+1)+1$. In both cases the remainder is $1$, so $3\nmid n^2$ by uniqueness of the remainder. For $\sqrt3$: if $\sqrt3=p/q$ with $q$ least, then $p^2=3q^2$, so $3\mid p$. Writing $p=3r$ gives $q^2=3r^2$, so $3\mid q$, and $q=3s$ gives the smaller denominator $s$. The descent theorem also covers this case, with $d=3$, $m=1$.
:::

::: exercise
Prove that if $2^n-1$ is prime, then $n$ is prime. Check with the figure that the converse fails, and find its first counterexample.
:::

::: solution
Contrapositive: if $n$ is not prime, then $2^n-1$ is not prime. If $n=1$, then $2^1-1=1$ is not prime. Otherwise $n=ab$ with $2\le a,b<n$, and
$$
2^{ab}-1=(2^a-1)\big(1+2^a+2^{2a}+\cdots+2^{(b-1)a}\big),
$$
as expanding the product shows: the sum telescopes. Since $2\le a<n$, the first factor satisfies $1<2^a-1<2^n-1$, so $2^n-1$ has a divisor other than $1$ and itself. The converse fails first at $n=11$: $2^{11}-1=2047=23\cdot89$.
:::

::: exercise
Show that $\log_2 3$ is irrational. Use it to give a *constructive* example of irrational numbers $a,b$ with $a^b$ rational.
:::

::: solution
$\log_23>0$. If $\log_23=p/q$ with positive integers $p,q$, then $2^{p/q}=3$, so $2^p=3^q$. The left side is even and the right side is odd, which is a contradiction. Now take $a=\sqrt2$ and $b=2\log_23$, which is irrational because $b/2$ is. Then $a^b=2^{b/2}=2^{\log_23}=3$.
:::

::: exercise
For $d=2$ the descent step is $(p,q)\mapsto(2q-p,\,p-q)$. Show that its inverse is $(p,q)\mapsto(p+2q,\,p+q)$. Starting from $1/1$, the inverse produces $3/2, 7/5, 17/12, \ldots$, the fractions in the figure read upwards. Prove that every fraction $p/q$ in this sequence satisfies $p^2-2q^2=\pm1$ and $|p/q-\sqrt2|<1/(2q^2)$.
:::

::: solution
If $(P,Q)=(2q-p,\,p-q)$, then $P+Q=q$ and $P+2Q=p$, so $(p,q)=(P+2Q,\,P+Q)$. By identity (1) with $d=2$ and $m=1$, each step multiplies $p^2-2q^2$ by $-1$, and the inverse step does too. Since $1^2-2\cdot1^2=-1$, every fraction in the sequence has $p^2-2q^2=\pm1$. Then
$$
\Big|\frac pq-\sqrt2\Big|=\frac{|p^2-2q^2|}{q^2\,(p/q+\sqrt2)}=\frac{1}{q^2\,(p/q+\sqrt2)}<\frac1{2q^2},
$$
because $p\ge q$ gives $p/q+\sqrt2>2$. These fractions are the convergents of $\sqrt2$, studied in [Continued Fractions](/math/number-theory/continued-fractions).
:::

::: exercise
Let $d\ge2$. Prove that $d\mid n^2\Rightarrow d\mid n$ holds for every integer $n$ if and only if $d$ is not divisible by the square of a prime (that is, $d$ is **squarefree**). Use unique factorisation into primes, proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes). Check your answer against the last preset of the figure.
:::

::: solution
Suppose $d=p_1p_2\cdots p_k$ with distinct primes $p_i$, and $d\mid n^2$. Each $p_i$ divides $n^2$, so $p_i\mid n$ by Euclid's lemma. Distinct primes dividing $n$ all appear in the prime factorisation of $n$, so their product $d$ divides $n$. Conversely, suppose $d=p^2e$ for a prime $p$ and an integer $e\ge1$. Take $n=pe$. Then $n^2=p^2e^2=d\,e$, so $d\mid n^2$, but $n/d=1/p$ is not an integer, so $d\nmid n$. This is a counterexample. For $d=4$ it gives $n=2$, and for $d=12$ it gives $n=6$, as in the figure.
:::
