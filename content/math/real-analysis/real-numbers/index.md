<script setup>
import SupExplorer from './components/SupExplorer.vue'
import BisectionSqrt2 from './components/BisectionSqrt2.vue'
</script>

The rationals already support all of algebra and all of the order relations of elementary calculus, yet a calculus built on them would fail: $x^2=2$ has no solution, and the sequence $1, 1.4, 1.41, 1.414,\dots$ has no limit. What $\R$ adds to $\Q$ is a single axiom, **completeness: every nonempty set that is bounded above has a least upper bound.** Every existence theorem of analysis comes from this one axiom: limits of monotone sequences, intermediate values, maxima of continuous functions, integrals. This module states the axiom precisely, derives its first consequences, shows that several familiar statements are each equivalent to it, and proves that $\R$ is uncountable.

## Ordered fields and the gaps in ℚ

::: definition Ordered field
An **ordered field** is a field $F$ together with a subset $P\subset F$ (the *positive* elements) such that

1. for every $x\in F$, exactly one of $x\in P$, $x=0$, $-x\in P$ holds (trichotomy);
2. $x,y\in P\implies x+y\in P$ and $xy\in P$.

Write $x<y$ for $y-x\in P$.
:::

The familiar rules follow from these axioms. Inequalities can be added. They can be multiplied by positive elements, and they reverse under multiplication by negative ones. Every nonzero square is positive, so $1=1^2>0$. As shown in the first module on complex numbers, this is why $\C$ cannot be ordered. $\Q$ and $\R$ are ordered fields. So is the field of rational functions $\Q(t)$, ordered by the sign of the leading coefficients. That last example is strange: in it, $t$ is larger than every integer (see the exercises).

::: theorem
There is no $q\in\Q$ with $q^2=2$.
:::

::: proof
Suppose $q=m/n$ in lowest terms with $m^2=2n^2$. Then $m^2$ is even, so $m$ is even. Write $m=2k$. Then $n^2=2k^2$, so $n$ is even too, which contradicts lowest terms.
:::

The equation has no solution, but the rationals pile up around the place where $\sqrt2$ should be. Making "the place where it should be" precise is the job of the supremum.

## Suprema and the completeness axiom

::: definition
Let $S\subseteq F$. An element $b$ is an **upper bound** of $S$ if $s\le b$ for all $s\in S$. A **supremum** (least upper bound) of $S$ is an upper bound $\beta$ such that $\beta\le b$ for every upper bound $b$. It is unique when it exists, and it is written $\sup S$. Infimum ($\inf S$) and lower bounds are defined dually. If $\sup S\in S$, it is the **maximum** of $S$.
:::

::: definition Completeness axiom
An ordered field $F$ is **complete** if every nonempty subset of $F$ that is bounded above has a supremum in $F$. **The real numbers** $\R$ are a complete ordered field.
:::

This definition presupposes two facts: such a field exists, and it is essentially unique. Both are addressed in §5. Applying the axiom to $-S=\{-s:s\in S\}$ gives infima: $\inf S=-\sup(-S)$.

The following characterisation is used throughout analysis, more often than the definition itself:

::: lemma Approximation property
Let $S\ne\emptyset$ and let $\beta$ be an upper bound of $S$. Then $\beta=\sup S$ if and only if for every $\eps>0$ there is $s\in S$ with $s>\beta-\eps$.
:::

::: proof
($\Rightarrow$) If no $s\in S$ exceeds $\beta-\eps$, then $\beta-\eps$ is an upper bound smaller than $\beta$, which is impossible. ($\Leftarrow$) If $b<\beta$ were an upper bound, take $\eps=\beta-b$. Then some $s\in S$ satisfies $s>b$, which is a contradiction.
:::

<SupExplorer />

::: example
In the figure, $A=\{1-1/n\}$ has $\sup A=1\notin A$ and $\inf A=\min A=0$. The witness for the approximation property is explicit: given $\eps$, the element $1-1/n$ with $n=\lfloor1/\eps\rfloor+1$ satisfies $1-1/n>1-\eps$. For $D=\{(-1)^n(1+1/n)\}$ both the supremum $3/2$ and the infimum $-2$ are attained, while the terms *accumulate* at $\pm1$. Suprema and limit points are different notions, and the sequences module separates them with $\limsup$ and $\liminf$.
:::

::: theorem ℚ is not complete
The set $C=\{q\in\Q: q>0,\ q^2<2\}$ is nonempty and bounded above in $\Q$, but has no supremum in $\Q$.
:::

::: proof
$1\in C$, and $2$ is an upper bound. Suppose $s=\sup C\in\Q$. Then $s\ge1$, and $s^2\ne2$ by the previous theorem.
If $s^2<2$, put $h=\min\!\big(1,\frac{2-s^2}{2s+1}\big)\in\Q_{>0}$. Then $(s+h)^2=s^2+h(2s+h)\le s^2+h(2s+1)<2$, so $s+h\in C$ exceeds $s$. This is impossible.
If $s^2>2$, put $h=\frac{s^2-2}{2s}\in\Q_{>0}$. Then $s-h=\frac{s^2+2}{2s}>0$ and $(s-h)^2=s^2-2sh+h^2>2$. Every $x\in C$ satisfies $x^2<2<(s-h)^2$, hence $x<s-h$. So $s-h$ is a smaller upper bound, again a contradiction.
:::

The same computation, run in $\R$, proves that $\sup C$ exists and satisfies $(\sup C)^2=2$ (see §3).

## First consequences

::: theorem Archimedean property
$\N$ is not bounded above in $\R$. Equivalently, for every $\eps>0$ there is $n\in\N$ with $1/n<\eps$.
:::

::: proof
If $\N$ were bounded, let $s=\sup\N$. Since $s-1$ is not an upper bound, some $n\in\N$ satisfies $n>s-1$. Then $n+1\in\N$ and $n+1>s$, a contradiction. For the second form, take $n>1/\eps$.
:::

::: remark
The proof uses completeness. Without it the property can fail: $\Q(t)$ is an ordered field in which $t>n$ for every $n\in\N$. An ordered field with this pathology is called *non-Archimedean*. Such fields are legitimate objects (non-standard analysis lives in one), but analysis as we know it does not.
:::

::: theorem Density
Between any two real numbers $a<b$ there is a rational number and an irrational number.
:::

::: proof
By the Archimedean property choose $n$ with $1/n<b-a$, and let $m$ be the least integer with $m>na$. It exists because $\Z$ is unbounded in both directions and its nonempty subsets that are bounded below have a least element. Then $m-1\le na$, so $na<m\le na+1<nb$, i.e. $a<m/n<b$. For an irrational number, choose a nonzero rational $q$ between $a/\sqrt2$ and $b/\sqrt2$ (there are infinitely many rationals there). Then $q\sqrt2\in(a,b)$ is irrational.
:::

::: theorem Existence of roots
For every $x>0$ and $n\in\N$ there is a unique $y>0$ with $y^n=x$.
:::

::: proof
Uniqueness holds because $0<y_1<y_2$ implies $y_1^n<y_2^n$. For existence we give the case $x=2$, $n=2$; the general case is the same argument with the binomial theorem bounding $(s\pm h)^n$. Let $S=\{t\ge0:t^2<2\}$ and $s=\sup S$, which exists by completeness, with $1\le s\le 2$. The two computations in the proof that $\Q$ is incomplete apply verbatim and rule out $s^2<2$ and $s^2>2$. So $s^2=2$.
:::

## Nested intervals and the equivalent forms of completeness

::: theorem Nested interval property
Let $I_n=[a_n,b_n]$ be closed bounded intervals with $I_1\supseteq I_2\supseteq\cdots$. Then $\bigcap_n I_n\ne\emptyset$. If moreover $\inf_n(b_n-a_n)=0$, the intersection is a single point.
:::

::: proof
Nesting gives $a_n\le a_{\max(n,m)}\le b_{\max(n,m)}\le b_m$ for all $n,m$. So every $b_m$ is an upper bound of $A=\{a_n\}$. Let $x=\sup A$. Then $a_n\le x$ for all $n$, and $x\le b_m$ for all $m$ because $x$ is the *least* upper bound. Hence $x\in\bigcap I_n$. If $x<y$ were both in the intersection, every $I_n$ would contain $[x,y]$, so $b_n-a_n\ge y-x>0$ for all $n$, contradicting $\inf(b_n-a_n)=0$.
:::

<BisectionSqrt2 />

The figure shows that the hypotheses cannot be weakened to "$\Q$". The intervals $[a_k,b_k]$ have rational endpoints and nest, but their intersection in $\R$ is $\{\sqrt2\}$, so in $\Q$ it is empty. Bisection is also a *proof technique*: the next theorem runs the argument backwards.

::: theorem Equivalent forms of completeness
For an ordered field $F$ the following are equivalent:

1. $F$ is complete (least upper bound property);
2. $F$ is Archimedean and has the nested interval property;
3. every bounded monotone sequence in $F$ converges;
4. every bounded sequence in $F$ has a convergent subsequence (Bolzano–Weierstrass);
5. $F$ is Archimedean and every Cauchy sequence in $F$ converges.
:::

::: proof
(1)⇒(2) is the content of the last two theorems. We prove (2)⇒(1). The equivalence with (3)–(5) is proved in the sequences module, where those notions are defined.
Let $S\ne\emptyset$ be bounded above. Pick $a_0\in S$ and an upper bound $b_0$. Bisect repeatedly. Given $[a_k,b_k]$ with $b_k$ an upper bound of $S$ and $[a_k,b_k]\cap S\ne\emptyset$, let $m$ be the midpoint. If $m$ is an upper bound, keep $[a_k,m]$; otherwise keep $[m,b_k]$. Both invariants are preserved, and $b_k-a_k=2^{-k}(b_0-a_0)$. Since $2^k\ge k$, the Archimedean property gives $\inf_k(b_k-a_k)=0$. Let $x$ be the common point.
*$x$ is an upper bound:* if $s\in S$ with $s>x$, then $b_k\ge s$ for every $k$, so $b_k-a_k\ge b_k-x\ge s-x>0$ for all $k$, which is impossible.
*$x$ is the least upper bound:* if $y<x$ were an upper bound, then every $[a_k,b_k]$ would contain a point of $S$ that is $\le y$, so $a_k\le y$. Then $b_k-a_k\ge x-y>0$ for all $k$, again impossible.
:::

::: remark Why the Archimedean hypothesis appears
In (5) it cannot be dropped. Every Cauchy sequence converges in the field $\R((\eps))$ of formal Laurent series (Propp's example) and in the Levi-Civita field, yet both fields are non-Archimedean and not complete. Each of the five statements characterises $\R$ only within the class of ordered fields and, where indicated, together with the Archimedean property. Propp (2013) examines eighteen classical theorems of analysis and determines which of them, added to the ordered field axioms, characterise $\R$.
:::

## Existence and uniqueness of ℝ

::: theorem Uniqueness
If $F$ and $G$ are complete ordered fields, there is exactly one field isomorphism $\varphi:F\to G$, and it preserves the order.
:::

::: proof
*Idea.* Every ordered field contains a unique copy of $\Q$ (the prime field). Both $F$ and $G$ are Archimedean, so every element is the supremum of the rationals below it. Define $\varphi(x)=\sup_G\{q\in\Q:q<x\}$ and check that it is additive, multiplicative and bijective. Any field isomorphism must agree with this $\varphi$, because it fixes $\Q$ and preserves positivity: positive elements are exactly the nonzero squares, and a field isomorphism maps squares to squares. The details are routine and can be found in Spivak, *Calculus*.
:::

Existence needs a construction. There are two classical ones, both starting from $\Q$:

- **Dedekind cuts.** A real number *is* a downward-closed, proper, nonempty subset of $\Q$ without a largest element. The supremum of a bounded family of cuts is their union, so completeness is almost free. The difficult part is multiplication.
- **Cauchy sequences.** A real number is an equivalence class of Cauchy sequences of rationals, two sequences being equivalent when their difference tends to $0$. The algebra is easy, and the work is in proving completeness. This construction generalises to the completion of any metric space.

Decimal expansions are a third description: $0.d_1d_2d_3\ldots$ *denotes* $\sup_k\sum_{j\le k}d_j10^{-j}$. In particular $0.999\ldots=\sup_k(1-10^{-k})=1$, by the same argument as for the set $A$ above.

## ℝ is uncountable

::: theorem Cantor
There is no surjection $\N\to\R$. In fact no interval $[a,b]$ with $a<b$ is countable.
:::

::: proof
Let $x_1,x_2,\ldots$ be any sequence in $[a,b]$. Divide $[a,b]$ into three closed thirds. At least one of them does not contain $x_1$; call it $I_1$. Inductively, divide $I_n$ into thirds and let $I_{n+1}$ be a third that does not contain $x_{n+1}$. By the nested interval property there is $x\in\bigcap_n I_n$. Since $x\in I_n\not\ni x_n$, we get $x\ne x_n$ for every $n$. So the sequence misses $x$.
:::

::: corollary
The irrational numbers are uncountable. Since the algebraic numbers (roots of integer polynomials) are countable, **transcendental numbers exist**, and in fact almost every real number is transcendental in the sense of cardinality. This existence proof does not exhibit a single example.
:::

## Exercises

::: exercise
For nonempty bounded-above $A,B\subseteq\R$, let $A+B=\{a+b\}$. Prove that $\sup(A+B)=\sup A+\sup B$.
:::

::: solution
$\sup A+\sup B$ is an upper bound of $A+B$. Given $\eps>0$, the approximation property gives $a>\sup A-\eps/2$ and $b>\sup B-\eps/2$, so $a+b>\sup A+\sup B-\eps$. Conclude with the approximation property.
:::

::: exercise
Show that if $x\in\R$ satisfies $|x|\le\eps$ for every $\eps>0$, then $x=0$. Where does this get used, implicitly, in every limit proof?
:::

::: solution
If $x\ne0$, take $\eps=|x|/2$. This is how one shows that two quantities are equal: one shows that their difference is smaller than every $\eps>0$. Limits are unique for this reason.
:::

::: exercise
Show that between two distinct reals there are infinitely many rationals. Deduce that every real number is the supremum of the rationals smaller than it.
:::

::: solution
Apply density to $(a,b)$, then to $(a,q_1)$, then to $(a,q_2)$, and so on. For the second statement, $x$ is an upper bound of $\{q<x\}$, and for every $\eps$ there is a rational in $(x-\eps,x)$.
:::

::: exercise A non-Archimedean field
In $\Q(t)$, call $p/q$ positive if the leading coefficients of $p$ and $q$ have the same sign. Show that this is an ordering, that $t>n$ for every $n\in\N$, and that $0<1/t<1/n$ for every $n$. Which step of the proof of the Archimedean property fails?
:::

::: solution
Positivity is closed under sums and products, and trichotomy holds, so this is an ordering. $t-n$ has leading coefficient $1$, so $t>n$. Then $1/t>0$ and $1/n-1/t=\frac{t-n}{nt}>0$, so $1/t$ is a positive *infinitesimal*. The proof breaks at "let $s=\sup\N$": $\N$ is bounded above (by $t$) but has no supremum, since if $s$ were an upper bound, so would be $s-1$. Completeness is exactly what is missing.
:::

::: exercise
Using the figure, give $\sup$ and $\inf$ of $E=\{\sin n:n\in\N\}$, decide whether they are attained, and explain why.
:::

::: solution
$\sup E=1$ and $\inf E=-1$, and neither is attained: $\sin n=\pm1$ would require $n\in\frac\pi2+\pi\Z$, making $\pi$ rational. They are nevertheless the supremum and infimum because $\{n\bmod2\pi\}$ is dense in $[0,2\pi]$, which follows from the irrationality of $\pi$ (Kronecker's theorem, or the pigeonhole principle). So there are integers $n$ arbitrarily close to $\frac\pi2+2\pi k$, as the figure's witnesses show.
:::
