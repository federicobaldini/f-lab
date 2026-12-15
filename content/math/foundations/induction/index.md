<script setup>
import SuccessorLab from './components/SuccessorLab.vue'
import InductionLab from './components/InductionLab.vue'
</script>

Induction is often taught as a technique for checking formulas. It is better read as a statement about what the natural numbers are. **$\N$ contains $0$, everything reached from $0$ by repeatedly adding one, and nothing else; induction is the "nothing else".** This module states that property as one of three axioms. It derives proof by induction from them, and shows the two ways an induction goes wrong. It then proves that the same axioms justify *definitions* by recursion, such as those of sums, factorials and addition itself, and that they determine $\N$ up to renaming. Finally it compares induction with strong induction and the well-ordering principle. These are equivalent for $\N$, and the last section shows exactly which property of $\N$ makes them so.

## The Peano axioms

Counting needs a starting point and a way to go on. So the data are a set, one of its elements, and a function that sends each element to the next.

::: definition
A **Peano system** is a set $N$ with an element $0\in N$ and a function $S:N\to N$, the **successor function**, that satisfy the **Peano axioms**:

- **P1.** $0\ne S(n)$ for every $n\in N$.
- **P2.** $S$ is injective: if $S(m)=S(n)$, then $m=n$.
- **P3** (**axiom of induction**)**.** If $A\subseteq N$ contains $0$, and $n\in A$ implies $S(n)\in A$ for every $n\in N$, then $A=N$.
:::

A subset that contains $0$ and is closed under $S$ is called **inductive**. P3 says that $N$ has no inductive subset except itself. Each axiom rules out one kind of wrong picture, and the figure shows them.

<SuccessorLab />

In the cycle, $0$ is a successor, so P1 fails. In the tail that runs into a loop, two arrows meet at the same element, so P2 fails. In the last two structures P1 and P2 hold, but there are extra elements that cannot be reached from $0$. The reached elements form an inductive subset that is not everything, so P3 fails. Since each structure violates one axiom and satisfies the other two, no axiom follows from the others.

We write $\N$ for a fixed Peano system. That one exists has to be assumed in some form. In set theory it follows from the axiom of infinity, and the standard construction takes $0=\varnothing$ and $S(n)=n\cup\{n\}$. Chapter 4 of Enderton's *Elements of Set Theory* develops the natural numbers in this setting. That it does not matter which one is fixed is a theorem, proved below. Write $1=S(0)$, $2=S(1)$, and so on. A first consequence of P3 will be needed several times.

::: proposition Nonzero numbers are successors
Every $n\in\N$ with $n\ne0$ is $S(m)$ for exactly one $m\in\N$, its **predecessor**.
:::

::: proof
Let $A=\{0\}\cup\{S(m):m\in\N\}$. Then $0\in A$, and $S(n)\in A$ for every $n$. By P3, $A=\N$, so every $n\ne0$ is a successor. The $m$ is unique by P2.
:::

## Proof by induction

To prove that a property $P(n)$ holds for every natural number, apply P3 to the set of numbers that have it.

::: theorem Principle of induction
Let $P(n)$ be a property of natural numbers. Suppose that

1. $P(0)$ holds (the **base case**), and
2. for every $n\in\N$, if $P(n)$ holds, then $P(n+1)$ holds (the **induction step**).

Then $P(n)$ holds for every $n\in\N$.
:::

::: proof
Let $A=\{n\in\N : P(n)\}$. By (1), $0\in A$. By (2), $n\in A$ implies $S(n)=n+1\in A$. So $A=\N$ by P3.
:::

In step 2, the assumption $P(n)$ is called the **induction hypothesis**. It is assumed for one arbitrary $n$, only to derive $P(n+1)$. Assuming it for every $n$ would be assuming the conclusion. The proof of (2) is a direct proof of an implication, as in [Proof Techniques](/math/foundations/proof-techniques), and it alone does not show that any $P(n)$ is true.

In this section, we use the familiar rules of arithmetic. The next section shows how addition and its laws are obtained from the axioms. An induction may also start at another number $n_0$. If $P(n_0)$ holds and $P(n)$ implies $P(n+1)$ for every $n\ge n_0$, then $P(n)$ holds for every $n\ge n_0$: apply the theorem to the property $Q(k)=P(n_0+k)$.

::: example Sum of the first n numbers
For every $n\in\N$, $0+1+\cdots+n=\dfrac{n(n+1)}2$.

*Base case.* For $n=0$ both sides are $0$. *Step.* Assume the formula for $n$. Then
$$
(0+1+\cdots+n)+(n+1)=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2,
$$
which is the formula for $n+1$.
:::

The objects counted by $n$ need not be numbers. The next result was stated in [Sets, Functions and Relations](/math/foundations/sets-functions-relations), and this is its proof.

::: proposition Number of subsets
A set with $n$ elements has $2^n$ subsets.
:::

::: proof
By induction on $n$. The empty set has exactly one subset, itself, and $2^0=1$. Assume the statement for $n$, and let $X$ have $n+1$ elements. Choose $x\in X$ and let $Y=X\setminus\{x\}$, which has $n$ elements. The subsets of $X$ that do not contain $x$ are the subsets of $Y$, so there are $2^n$ of them. The map $T\mapsto T\cup\{x\}$ is a bijection from these to the subsets that contain $x$, with inverse $T\mapsto T\setminus\{x\}$. So $X$ has $2^n+2^n=2^{n+1}$ subsets.
:::

### Strengthening the hypothesis

Sometimes a true statement cannot be proved by a direct induction, and a *stronger* one can. In an induction, $P(n)$ is both what must be proved and what may be used. Strengthening it makes the step harder at one end and easier at the other.

::: example A bound that needs a stronger statement
For every $n\ge1$, $\displaystyle\sum_{k=1}^n\frac1{k^2}<2$. The hypothesis "the sum up to $n$ is less than $2$" does not exclude that adding $\frac1{(n+1)^2}$ passes $2$, so the step fails. Prove instead
$$
\sum_{k=1}^n\frac1{k^2}\le2-\frac1n .
$$
For $n=1$ both sides are $1$. For the step, $\frac1{(n+1)^2}\le\frac1{n(n+1)}=\frac1n-\frac1{n+1}$, so the sum up to $n+1$ is at most $2-\frac1n+\frac1n-\frac1{n+1}=2-\frac1{n+1}$. The original bound follows.
:::

### How an induction fails

Both hypotheses of the theorem are needed, and each has its typical error.

::: example No base case
Let $P(n)$ be "$n=n+1$". If $n=n+1$, then adding $1$ to both sides gives $n+1=n+2$. So $P(n)$ implies $P(n+1)$ for every $n$, and the induction step is correct. Yet $P(n)$ is false for every $n$. Only the base case is missing.
:::

::: example All horses have the same colour
*Claim:* in every set of $n\ge1$ horses, all have the same colour. For $n=1$ this is true. Assume it for $n$, and take horses $h_1,\ldots,h_{n+1}$. By hypothesis $h_1,\ldots,h_n$ have the same colour, and so do $h_2,\ldots,h_{n+1}$. The two groups overlap, so all $n+1$ horses have the same colour.

The error is the word "overlap". The groups share the horses $h_2,\ldots,h_n$, and for $n=1$ there are none. The argument for $P(n)\Rightarrow P(n+1)$ is correct for every $n\ge2$ and fails only for $n=1$. That single gap separates the true case $P(1)$ from all the others.
:::

The next figure shows the cases $P(n)$ as cells. You choose the base cases, and the figure applies the step wherever its argument is valid. The last two presets use steps that reach back further than one, and are discussed with strong induction below.

<InductionLab />

Things to try:

- **Sum formula.** Withdraw the base case $0$: every case is lost. Assert $5$ instead: the cases from $5$ on are proved, which is induction with $n_0=5$.
- **No base case.** Assert any $n$. The cell turns red, because no case of $n=n+1$ is true.
- **Horses.** Only $P(1)$ is proved. Assert $P(2)$: everything after it follows from the step, but $P(2)$ is false.

## Recursive definitions

The factorial is usually defined by $0!=1$ and $(n+1)!=(n+1)\cdot n!$. This is not a definition in the ordinary sense, because the symbol being defined appears on the right-hand side. It is a pair of *conditions* on an unknown function, and one has to prove that exactly one function satisfies them.

::: theorem Recursion theorem
Let $X$ be a set, $a\in X$ and $g:\N\times X\to X$. There is exactly one function $f:\N\to X$ such that
$$
f(0)=a,\qquad f(S(n))=g\big(n,f(n)\big)\quad\text{for every }n\in\N .
$$
:::

::: proof
*Uniqueness.* Let $f$ and $f'$ both satisfy the conditions, and let $A=\{n : f(n)=f'(n)\}$. Then $0\in A$, since both values are $a$. If $n\in A$, then $f(S(n))=g(n,f(n))=g(n,f'(n))=f'(S(n))$, so $S(n)\in A$. By P3, $A=\N$.

*Existence.* A function is a set of pairs, and we construct this set. Call $R\subseteq\N\times X$ *admissible* if $(0,a)\in R$, and $(n,x)\in R$ implies $(S(n),g(n,x))\in R$. The set $\N\times X$ is admissible. Let $F$ be the intersection of all admissible sets. It is admissible, and it is contained in every admissible set. We show by induction that for every $n$ there is exactly one $x$ with $(n,x)\in F$. Then $F$ is a function, and it satisfies both conditions because it is admissible.

*Case $0$.* $(0,a)\in F$. Suppose $(0,b)\in F$ with $b\ne a$. Remove this pair: $F'=F\setminus\{(0,b)\}$ still contains $(0,a)$. It is still closed under the second condition, because by P1 the pair $(0,b)$ is never of the form $(S(n),g(n,x))$. So $F'$ is admissible and smaller than $F$, which is a contradiction.

*Step.* Let $x$ be the only element with $(n,x)\in F$. Then $(S(n),g(n,x))\in F$. Suppose $(S(n),y)\in F$ with $y\ne g(n,x)$, and let $F'=F\setminus\{(S(n),y)\}$. It contains $(0,a)$, because $S(n)\ne0$. If $(m,z)\in F'$ and $(S(m),g(m,z))$ were the removed pair, then $S(m)=S(n)$, so $m=n$ by P2, then $z=x$ by the induction hypothesis, and $y=g(n,x)$, which is false. So $F'$ is admissible, and again this contradicts the choice of $F$.
:::

All three axioms are used, and the first figure shows that none can be dropped. Its last readout concerns the simplest recursion, $f(0)=0$ and $f(S(n))=f(n)+1$ with values in $\Z$. On the cycle of length $6$, going round once forces $f(0)=6$. On the tail with a loop, the meeting point $2$ would need the values $2$ and $6$. On $\N$ with a copy of $\Z$ there are many solutions, because $f$ is free on the part that induction does not reach. On $\N$ with a 2-cycle there is none. So induction on a structure is not enough to define functions on it by recursion. The cycle satisfies P3, and proofs by induction are valid there.

### Sums, products, factorials

Let $(a_k)$ be a sequence of real numbers. The notations with dots are defined by recursion:
$$
\sum_{k=0}^{0}a_k=a_0,\quad \sum_{k=0}^{n+1}a_k=\Big(\sum_{k=0}^{n}a_k\Big)+a_{n+1},\qquad
\prod_{k=0}^{0}a_k=a_0,\quad \prod_{k=0}^{n+1}a_k=\Big(\prod_{k=0}^{n}a_k\Big)\cdot a_{n+1}.
$$
Here $g(n,x)=x+a_{n+1}$ and $g(n,x)=x\cdot a_{n+1}$. In the same way $0!=1$ and $(n+1)!=(n+1)\,n!$ define the factorial, and $x^0=1$, $x^{n+1}=x^n\cdot x$ define powers. A function defined by recursion is studied by induction, because the recursive formula is exactly what connects the case $n+1$ to the case $n$.

Some recursions use several earlier values. The **Fibonacci numbers** are given by $F_0=0$, $F_1=1$ and $F_{n+2}=F_{n+1}+F_n$. The theorem applies to the *pairs* $u_n=(F_n,F_{n+1})$, which satisfy $u_0=(0,1)$ and $u_{n+1}=h(u_n)$ with $h(x,y)=(y,x+y)$. This is the recursive version of strengthening the hypothesis: carry more information from each step to the next.

### Addition and its laws

Addition itself is a recursive definition. For each $m\in\N$, the recursion theorem gives a function $n\mapsto m+n$ with
$$
m+0=m,\qquad m+S(n)=S(m+n). \tag{1}
$$
In particular $m+1=m+S(0)=S(m)$, so "adding one" and "successor" agree, as assumed above. Multiplication is defined by $m\cdot0=0$ and $m\cdot S(n)=m\cdot n+m$.

::: proposition Laws of addition
For all $k,m,n\in\N$:

1. $(k+m)+n=k+(m+n)$;
2. $0+n=n$ and $S(m)+n=S(m+n)$;
3. $m+n=n+m$;
4. if $m+k=n+k$, then $m=n$;
5. if $m+n=0$, then $m=n=0$.
:::

::: proof
(1) Induction on $n$. For $n=0$ both sides are $k+m$. If the law holds for $n$, then the second equation of the definition, used three times, gives $(k+m)+S(n)=S((k+m)+n)=S(k+(m+n))=k+S(m+n)=k+(m+S(n))$.

(2) Induction on $n$. Both equations hold for $n=0$. If they hold for $n$, then $0+S(n)=S(0+n)=S(n)$ and $S(m)+S(n)=S(S(m)+n)=S(S(m+n))=S(m+S(n))$.

(3) Induction on $n$. $m+0=m=0+m$ by (2). If $m+n=n+m$, then $m+S(n)=S(m+n)=S(n+m)=S(n)+m$ by (2).

(4) Induction on $k$. For $k=0$ there is nothing to prove. If $m+S(k)=n+S(k)$, then $S(m+k)=S(n+k)$, so $m+k=n+k$ by P2, and $m=n$ by the induction hypothesis.

(5) If $n\ne0$, then $n=S(p)$ for some $p$, and $m+n=S(m+p)\ne0$ by P1. So $n=0$, and then $m=m+0=0$.
:::

The laws of multiplication are proved in the same way, and one of them is an exercise.

### The natural numbers are unique

The axioms say nothing about what the elements of $N$ *are*. The recursion theorem shows that this does not matter.

::: theorem Uniqueness of the natural numbers
Let $(N,0,S)$ and $(N',0',S')$ be Peano systems. There is exactly one function $\varphi:N\to N'$ with $\varphi(0)=0'$ and $\varphi(S(n))=S'(\varphi(n))$ for every $n\in N$, and it is a bijection.
:::

::: proof
The conditions on $\varphi$ are a recursion with $X=N'$, $a=0'$ and $g(n,x)=S'(x)$, so there is exactly one such $\varphi$. By the same theorem applied to $N'$, there is exactly one $\psi:N'\to N$ with $\psi(0')=0$ and $\psi(S'(n'))=S(\psi(n'))$. The composition $\psi\circ\varphi:N\to N$ sends $0$ to $0$ and satisfies $\psi(\varphi(S(n)))=S(\psi(\varphi(n)))$. The identity of $N$ satisfies the same two conditions, so $\psi\circ\varphi=\id_N$ by uniqueness. In the same way $\varphi\circ\psi=\id_{N'}$. So $\varphi$ is a bijection with inverse $\psi$.
:::

Both theorems go back to Richard Dedekind's *Was sind und was sollen die Zahlen?* (1888). Dedekind proved there the existence and uniqueness of functions defined by recursion, gave the recursive definitions of addition and multiplication used above, and showed that any two systems satisfying the axioms are isomorphic. Dedekind's numbers start at $1$. Starting at $0$ instead changes only the name of the first element in the axioms, although it does change the first equation in (1).

::: remark Research connection: nonstandard models and unprovable theorems
P3 speaks about *all subsets* $A$ of $N$. First-order **Peano arithmetic** (PA) speaks only about numbers, with $+$ and $\cdot$, and replaces P3 by one axiom for each property $P(n)$ that can be written as a formula in this language. This is weaker, and the uniqueness theorem fails for it: PA has **nonstandard models**, with "infinite" elements that come after all of $0,1,2,\ldots$. The structure "$\N$ and a copy of $\Z$" in the figure hints at how such elements are arranged, although it is not itself a model of PA. The weakness also shows in ordinary mathematics. Goodstein's theorem (1944) says that certain explicitly defined sequences of natural numbers all reach $0$. Kirby and Paris proved in 1982 that this true statement cannot be proved in PA. Its proof uses a stronger form of induction, of the kind that appears in the remark on transfinite induction below.
:::

## Strong induction and well-ordering

Ordinary induction derives $P(n)$ from the case just before. Often the natural argument uses some earlier case, but not that one. A factorisation $n=ab$ leads to $a$ and $b$, not to $n-1$. To say "earlier", we need the order.

::: definition
For $m,n\in\N$, $m\le n$ means that $n=m+k$ for some $k\in\N$. As usual, $m<n$ means $m\le n$ and $m\ne n$.
:::

::: proposition Order on the natural numbers
The relation $\le$ is a total order on $\N$ with least element $0$. For every $n$, $S(n)$ is the least element greater than $n$. In other words, $n<S(n)$, and $n<m$ implies $S(n)\le m$.
:::

::: proof
*Partial order.* $n=n+0$ gives $n\le n$. If $m=l+j$ and $n=m+k$, then $n=l+(j+k)$, so $\le$ is transitive. If $n=m+k$ and $m=n+j$, then $m+0=m+(k+j)$, so $k+j=0$ by cancellation, $k=0$, and $m=n$. Since $n=0+n$, we have $0\le n$.

*Total.* Fix $m$. We show by induction on $n$ that $m\le n$ or $n\le m$. For $n=0$, $0\le m$. Assume it for $n$. If $m\le n$, then $m\le n\le S(n)$. If $n\le m$, write $m=n+k$. If $k=0$, then $m=n\le S(n)$. If $k=S(j)$, then $m=S(n+j)=S(n)+j$, so $S(n)\le m$.

*Successors.* $n\le S(n)$ because $S(n)=n+1$. They are different, since $n+0=n+1$ would give $0=1$ by cancellation, against P1. If $n<m$, then $m=n+k$ with $k\ne0$, so $k=S(j)$ and $m=S(n)+j$ as before, that is $S(n)\le m$.
:::

Three principles can now be stated side by side. They make sense in any ordered set, and stating them there shows what each one depends on.

::: definition
Let $(N,\le)$ be a totally ordered set. It satisfies

- **strong induction** if every $A\subseteq N$ with the property "for each $n\in N$, if all $m<n$ are in $A$, then $n\in A$" is equal to $N$;
- the **well-ordering principle** if every nonempty subset of $N$ has a least element. Then $\le$ is called a **well-order**.
:::

::: theorem Strong induction and well-ordering are equivalent
A totally ordered set satisfies strong induction if and only if it satisfies the well-ordering principle.
:::

::: proof
Let $A\subseteq N$ and let $T=N\setminus A$ be its complement. Since the order is total, $n$ is the least element of $T$ exactly when $n\notin A$ and all $m<n$ are in $A$. So "for each $n$, if all $m<n$ are in $A$, then $n\in A$" says precisely that $T$ has no least element. Strong induction says that for every $T$ without a least element, $A=N$, that is $T=\varnothing$. This is the contrapositive of the well-ordering principle.
:::

So a proof by strong induction and a proof by "take the least counterexample" are the same proof, written in two ways. Ordinary induction needs successors, and here a further hypothesis enters.

::: theorem Induction and well-ordering
Let $(N,\le)$ be a totally ordered set with a least element $0$, in which every $n$ has a least element $S(n)$ greater than it. The following are equivalent:

1. (induction) every $A\subseteq N$ that contains $0$ and is closed under $S$ is equal to $N$;
2. $N$ is well-ordered, and every $n\ne0$ is $S(m)$ for some $m\in N$.

In particular $\N$ satisfies strong induction and the well-ordering principle.
:::

::: proof
(1)⇒(2). The set $\{0\}\cup\{S(m):m\in N\}$ contains $0$ and is closed under $S$, so it is $N$, and every $n\ne0$ is a successor. For the well-order, it suffices to prove strong induction. Let $A$ have the property in its definition, and let $B=\{n : \text{all }m\le n\text{ are in }A\}$. No $m$ is less than $0$, so the property gives $0\in A$, and $0\in B$. Let $n\in B$. If $m<S(n)$, then $m\le n$, since $n<m$ would give $S(n)\le m$. So all $m<S(n)$ are in $A$. Then $S(n)\in A$, and $S(n)\in B$. By (1), $B=N$, and therefore $A=N$.

(2)⇒(1). Let $A$ contain $0$ and be closed under $S$, and suppose $A\ne N$. By well-ordering, $N\setminus A$ has a least element $n$. Since $0\in A$, $n\ne0$, so $n=S(m)$ with $m<n$. Then $m\in A$, because $n$ is the least element outside $A$, and $n=S(m)\in A$, which is a contradiction.

$\N$ satisfies the general hypotheses by the proposition on its order, and (1) is P3.
:::

The statement "induction and well-ordering are equivalent" is therefore true only together with the second half of (2), and this half cannot be dropped.

::: example A well-order in which induction fails
Place one copy of $\N$ after another: let $N=\{0,1\}\times\N$, with $(i,m)<(j,n)$ if $i<j$, or if $i=j$ and $m<n$:
$$
(0,0)<(0,1)<(0,2)<\cdots\ <\ (1,0)<(1,1)<(1,2)<\cdots
$$
This is a well-order. If a nonempty $T$ meets the first copy, the least element of that part is the least element of $T$. If not, $T$ lies in the second copy, and it has a least element there. Each element has an immediate successor, $S(i,n)=(i,n+1)$. But $(1,0)$ is not a successor. The first copy contains the least element and is closed under $S$, and it is not all of $N$. So strong induction is valid here, and ordinary induction is not.
:::

::: remark Research connection: transfinite induction
The order in the example is called $\omega+\omega$. Strong induction is valid on every well-ordered set, however long, and is then called **transfinite induction**. In practice, such a proof treats successors and the **limit** elements like $(1,0)$ separately. The well-ordered sets, up to order isomorphism, are measured by the ordinal numbers. Goodstein's theorem is proved by attaching to each sequence of numbers a strictly decreasing sequence of ordinals, which must stop.
:::

### Using strong induction

For $\N$, the definition of strong induction reads as follows. To prove $P(n)$ for every $n\in\N$, prove for each $n$ that *if $P(m)$ holds for all $m<n$, then $P(n)$ holds*. There is no separate base case. For $n=0$ the hypothesis is empty, so the argument must prove $P(0)$ outright, and the same is true for every $n$ at which the argument does not have the earlier cases it needs. These are the base cases in practice.

::: proposition Existence of prime factors
Every integer $n\ge2$ is a product of one or more primes.
:::

::: proof
Let $n\ge2$ and assume the statement for all $m$ with $2\le m<n$. If $n$ is prime, it is a product of one prime. Otherwise $n=ab$ with $2\le a,b<n$. By hypothesis $a$ and $b$ are products of primes, and so is $ab$.
:::

Here the cases that need no earlier case are the primes, and there are infinitely many of them. That the factorisation is *unique* is harder, and is proved in [Divisibility and Primes](/math/number-theory/divisibility-and-primes).

::: proposition Stamps of value 4 and 5
Every integer $n\ge12$ has the form $n=4a+5b$ with $a,b\in\N$. The number $11$ does not.
:::

::: proof
Let $n\ge12$ and assume the statement for all $m$ with $12\le m<n$. If $n\ge16$, then $12\le n-4<n$, so $n-4=4a+5b$ and $n=4(a+1)+5b$. The remaining cases are checked directly:
$$
12=4\cdot3,\quad 13=4\cdot2+5,\quad 14=4+5\cdot2,\quad 15=5\cdot3 .
$$
If $11=4a+5b$, then $b\le2$, and one of $11,6,1$ would be a multiple of $4$.
:::

The step reaches back by four, so four consecutive base cases are needed. In the *4a + 5b* preset of the induction figure, withdraw one of them and every fourth case is lost. The Fibonacci preset works in the same way with two.

::: example A bound for the Fibonacci numbers
$F_n<2^n$ for every $n\in\N$. This holds for $F_0=0<1$ and $F_1=1<2$. For $n\ge2$, assume it for all smaller numbers. Then $F_n=F_{n-1}+F_{n-2}<2^{n-1}+2^{n-2}<2^{n-1}+2^{n-1}=2^n$. The step uses both $n-1$ and $n-2$, so it is not available for $n=1$, and $F_1$ needs its own check.
:::

### Least counterexamples and descent

The well-ordering principle was used without proof in [Proof Techniques](/math/foundations/proof-techniques), to choose a fraction for $\sqrt2$ with least denominator. The theorem above supplies the proof. The version for positive integers is a special case, since a set of positive integers is a subset of $\N$. It has an equivalent in terms of sequences:

::: corollary No infinite descent
There is no infinite strictly decreasing sequence $n_0>n_1>n_2>\cdots$ of natural numbers.
:::

::: proof
The set $\{n_k:k\in\N\}$ is nonempty, so it has a least element $n_j$. But $n_{j+1}<n_j$ is also in the set.
:::

This is why algorithms such as Euclid's stop: some natural number decreases at every step. The order matters. In $\Z$ the sequence $0>-1>-2>\cdots$ never ends, and among the positive rationals $1>\frac12>\frac13>\cdots$ does not either. Neither set is well-ordered.

### Structural induction

P3 says that $\N$ is the smallest set that contains $0$ and is closed under $S$. Many other objects are described in this way, as everything that can be built from some starting objects by given operations. Formulas, expressions and trees are examples. The same argument proves statements about them.

::: definition
Let $U$ be a set, $B\subseteq U$, and let $\mathcal F$ be a set of operations on $U$, where each $f\in\mathcal F$ is a function $f:U^r\to U$ for some $r\ge1$. A subset $A\subseteq U$ is **closed under** $\mathcal F$ if $f(x_1,\ldots,x_r)\in A$ whenever $f\in\mathcal F$ and $x_1,\ldots,x_r\in A$. The **set generated by** $B$ under $\mathcal F$ is the intersection of all subsets of $U$ that contain $B$ and are closed under $\mathcal F$.
:::

::: proposition Structural induction
Let $C$ be the set generated by $B$ under $\mathcal F$. If a property holds for every element of $B$, and each $f\in\mathcal F$ takes elements of $C$ with the property to an element with the property, then it holds for every element of $C$.
:::

::: proof
$C$ itself contains $B$ and is closed under $\mathcal F$, because both conditions pass to intersections. Let $A$ be the set of elements of $C$ with the property. Then $A$ contains $B$ and is closed under $\mathcal F$. So $A$ is one of the sets whose intersection is $C$, and $C\subseteq A$.
:::

With $U=\N$, $B=\{0\}$ and $\mathcal F=\{S\}$, the generated set is $\N$ by P3, and structural induction is ordinary induction. With $U$ the strings of symbols, $B$ the variables, and the operations $(\varphi,\psi)\mapsto(\varphi\land\psi)$, $(\varphi\lor\psi)$, $(\varphi\to\psi)$, the generated set consists of the formulas without negation. In [Propositions and Quantifiers](/math/foundations/propositional-logic) we proved that each of them is true when all its variables are. That proof was a structural induction: the property holds for variables, and each connective preserves it.

## Exercises

::: exercise
Prove that $1+3+5+\cdots+(2n-1)=n^2$ for every $n\ge1$. Then find where the following "proof" that $1+3+\cdots+(2n-1)=n^2+1$ fails: "Assume it for $n$. Adding $2n+1$ to both sides gives $n^2+1+2n+1=(n+1)^2+1$."
:::

::: solution
For $n=1$: $1=1^2$. If the formula holds for $n$, adding the next odd number $2n+1$ gives $n^2+2n+1=(n+1)^2$. In the "proof", the induction step is correct, but there is no base case: for $n=1$ the claim is $1=2$. By the correct formula, the claim is false for every $n$.
:::

::: exercise
In the preset *4a + 5b* of the induction figure, keep only the base cases $12$ and $14$. Predict which cases $n\ge12$ are proved, and then check. What is the smallest number of base cases $\ge12$ that proves every case $n\ge12$?
:::

::: solution
The step goes from $n-4$ to $n$. From $12$ it gives $12,16,20,\ldots$, and from $14$ it gives $14,18,22,\ldots$. Together these are the even numbers $n\ge12$. The step never changes the remainder modulo $4$, so each of the four remainders needs its own base case, and it must be the first one, at $12$, $13$, $14$ or $15$. So four is the smallest number.
:::

::: exercise
Using the recursive definitions of $+$ and $\cdot$ and the laws of addition, prove the distributive law $k\cdot(m+n)=k\cdot m+k\cdot n$ for all $k,m,n\in\N$.
:::

::: solution
Induction on $n$. For $n=0$: $k\cdot(m+0)=k\cdot m=k\cdot m+0=k\cdot m+k\cdot0$. If the law holds for $n$, then
$$
k\cdot(m+S(n))=k\cdot S(m+n)=k\cdot(m+n)+k=(k\cdot m+k\cdot n)+k=k\cdot m+(k\cdot n+k)=k\cdot m+k\cdot S(n).
$$
The steps use, in order, the definition of $+$, the definition of $\cdot$, the induction hypothesis, associativity, and the definition of $\cdot$ again.
:::

::: exercise Greatest elements
Prove that every nonempty subset $T\subseteq\N$ that has an upper bound has a greatest element. Use the well-ordering principle.
:::

::: solution
The set of upper bounds of $T$ is nonempty, so it has a least element $u$. We show that $u\in T$; then $u$ is the greatest element of $T$. Suppose $u\notin T$. Then $t<u$ for every $t\in T$. Since $T$ is nonempty, some $t<u$ exists, so $u\ne0$ and $u=S(v)$. From $t<S(v)$ we get $t\le v$ for every $t\in T$, so $v$ is an upper bound of $T$ smaller than $u$. This is a contradiction.
:::

::: exercise Pigeonhole principle
Let $I_n=\{k\in\N:1\le k\le n\}$. Prove by induction on $n$ that there is no injective function $I_{n+1}\to I_n$.
:::

::: solution
For $n=0$, $I_1=\{1\}$ is nonempty and $I_0$ is empty, so there is no function $I_1\to I_0$ at all. Assume the statement for $n$, and suppose that $f:I_{n+2}\to I_{n+1}$ is injective. Let $c=f(n+2)$. Define $g$ on $I_{n+1}$ by $g(k)=f(k)$ if $f(k)\ne n+1$, and $g(k)=c$ if $f(k)=n+1$.

The values of $g$ lie in $I_n$. In the first case this is clear. In the second, $f(k)=n+1$ with $k\ne n+2$, so $c\ne n+1$ by injectivity. Also $g$ is injective. Suppose $g(k)=g(k')$ with $k\ne k'$. Since $f$ is injective, the two values cannot both come from the first case, and $f(k)=f(k')=n+1$ is impossible too. So, after exchanging $k$ and $k'$ if necessary, $f(k)=n+1$ and $f(k')=g(k')=g(k)=c=f(n+2)$ with $k'\ne n+2$, which contradicts injectivity. So $g:I_{n+1}\to I_n$ is injective, against the induction hypothesis.
:::

::: exercise
Prove that $F_0+F_1+\cdots+F_n=F_{n+2}-1$ for every $n\in\N$. The recursion for $F_n$ uses two earlier values. Why is ordinary induction with one base case enough here?
:::

::: solution
For $n=0$: $F_0=0$ and $F_2-1=1-1=0$. If the formula holds for $n$, then the sum up to $n+1$ is $F_{n+2}-1+F_{n+1}=F_{n+3}-1$. One base case is enough because the step uses only the formula for $n$. The recursion $F_{n+3}=F_{n+2}+F_{n+1}$ is a known property of the numbers, not an instance of the statement being proved. What determines the number of base cases is how many earlier cases of the *statement* the step uses.
:::
