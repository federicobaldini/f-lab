<script setup>
import FunctionLab from './components/FunctionLab.vue'
import RelationLab from './components/RelationLab.vue'
</script>

Sets, functions and relations are the raw material of every other module in this library. **Every function is a surjection followed by an injection: first identify the points that have the same image, then embed the resulting classes into the codomain.** This module builds the vocabulary that sentence needs. It covers sets and their operations, functions with their images and preimages, and injectivity and surjectivity as the existence of one-sided inverses. Then come equivalence relations, which are the same thing as partitions, quotients, and orders. Each set operation turns out to be a connective or a quantifier from [Propositions and Quantifiers](/math/foundations/propositional-logic) in disguise.

## Sets and their operations

::: definition
A **set** is a collection of objects, its **elements**. We write $x\in A$ when $x$ is an element of $A$ and $x\notin A$ otherwise. A set $A$ is a **subset** of $B$, written $A\subseteq B$, if every element of $A$ is an element of $B$. The **empty set** $\varnothing$ has no elements.
:::

A set is determined by its elements and nothing else. This is the **axiom of extensionality**: $A=B$ if and only if $A$ and $B$ have the same elements. In practice, two sets are proved equal by proving $A\subseteq B$ and $B\subseteq A$, and almost every set identity below is proved this way. Order and repetition do not matter: $\{1,2,2\}=\{2,1\}$. Since $x\in\varnothing\to x\in A$ is vacuously true, $\varnothing\subseteq A$ for every $A$, and by extensionality there is only one empty set.

Sets are usually described by a property. For a set $A$ and a predicate $P$,
$$
\{x\in A : P(x)\}
$$
is the set of the elements of $A$ that satisfy $P$. The bound "$\in A$" matters. Without it, "the set of all $x$ with $P(x)$" leads to Russell's paradox when $P(x)$ is "$x\notin x$", as told in the [overview](/math/foundations/overview). Axiomatic set theory allows new sets to be carved out of sets that already exist, and that is all we do here.

::: definition
For sets $A$ and $B$, the **union** is $A\cup B=\{x : x\in A\lor x\in B\}$, the **intersection** is $A\cap B=\{x : x\in A\land x\in B\}$, and the **difference** is $A\setminus B=\{x\in A : x\notin B\}$. If all sets in a discussion are subsets of a fixed set $U$, the **complement** of $A$ is $A^c=U\setminus A$. Two sets are **disjoint** if $A\cap B=\varnothing$.
:::

The axioms of set theory guarantee that the union of two sets exists. The intersection and the difference are carved out of $A$ by a property, as above.

Each operation is a connective applied to membership statements. So each law of the propositional calculus gives a law of sets.

::: proposition De Morgan's laws for sets
For subsets $A,B$ of $U$: $(A\cup B)^c=A^c\cap B^c$ and $(A\cap B)^c=A^c\cup B^c$. Moreover $A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ and $A\cup(B\cap C)=(A\cup B)\cap(A\cup C)$.
:::

::: proof
For $x\in U$: $x\in(A\cup B)^c$ means $\lnot(x\in A\lor x\in B)$. By De Morgan's law for propositions this is equivalent to $x\notin A\land x\notin B$, which means $x\in A^c\cap B^c$. The two sets have the same elements, so they are equal. The other three identities follow in the same way from the corresponding laws of equivalence: De Morgan for $\land$, and the two distributive laws.
:::

Unions and intersections of many sets are quantifiers. If $(A_i)_{i\in I}$ is a family of sets indexed by a set $I$, then
$$
\bigcup_{i\in I}A_i=\{x : \exists i\in I\;\, x\in A_i\},\qquad \bigcap_{i\in I}A_i=\{x : \forall i\in I\;\, x\in A_i\},
$$
where for the intersection $I\neq\varnothing$ and $x$ ranges over a fixed $U$. The negation of quantifiers gives $\big(\bigcup_i A_i\big)^c=\bigcap_i A_i^c$ and $\big(\bigcap_i A_i\big)^c=\bigcup_i A_i^c$. For example, $\bigcap_{n\ge1}(0,1/n)=\varnothing$, since every $x>0$ fails $x<1/n$ for some $n$, while $\bigcap_{n\ge1}[0,1/n]=\{0\}$.

::: definition
The **power set** $\mathcal P(A)$ of a set $A$ is the set of all subsets of $A$.
:::

For example, $\mathcal P(\{1,2\})=\{\varnothing,\{1\},\{2\},\{1,2\}\}$. A set with $n$ elements has $2^n$ subsets, because each element is either in a subset or not. Turning "each of $n$ independent two-way choices" into a proof is an induction on $n$, the method of [Induction and the Natural Numbers](/math/foundations/induction). Whether a set can be as large as its own power set is the subject of [Cardinality](/math/foundations/cardinality).

### Ordered pairs and products

In a set, order does not matter. In a pair of coordinates it does: $(1,2)\neq(2,1)$. All that is needed of an ordered pair is one property, which can be realised inside set theory.

::: definition
The **ordered pair** of $a$ and $b$ is the set $(a,b)=\{\{a\},\{a,b\}\}$. The **Cartesian product** of sets $A$ and $B$ is $A\times B=\{(a,b) : a\in A,\ b\in B\}$.
:::

This definition is due to Kuratowski (1921). It looks arbitrary, but it does the one thing required:

::: proposition Characteristic property of ordered pairs
$(a,b)=(c,d)$ if and only if $a=c$ and $b=d$.
:::

::: proof
If $a=c$ and $b=d$, the two sets are equal. Conversely, suppose $\{\{a\},\{a,b\}\}=\{\{c\},\{c,d\}\}$.

*Case $a=b$.* The left side is $\{\{a\}\}$, a set with one element. So $\{c\}=\{a\}$ and $\{c,d\}=\{a\}$, which give $c=a$ and $d=a=b$.

*Case $a\ne b$.* The left side has two elements, a one-element set $\{a\}$ and a two-element set $\{a,b\}$. Then $c\ne d$, or the right side would have one element. Matching the one-element sets gives $\{a\}=\{c\}$, so $a=c$. Matching the two-element sets gives $\{a,b\}=\{c,d\}=\{a,d\}$. Since $b\ne a$ and $b\in\{a,d\}$, we get $b=d$.
:::

The naive candidate $\{a,b\}$ fails exactly here: $\{1,2\}=\{2,1\}$. Once the property is proved, the definition is never used again. Only the property matters.

## Functions

::: intuition A function is its graph
A function is usually pictured as a rule or a machine. Set theory needs only its output table: the set of all pairs (input, output). Two rules that produce the same table, such as $x\mapsto(x+1)^2$ and $x\mapsto x^2+2x+1$, are the same function.
:::

::: definition
A **relation** from $A$ to $B$ is a subset $R\subseteq A\times B$. We write $a\mathrel{R}b$ for $(a,b)\in R$. A **function** $f:A\to B$ is a relation $f\subseteq A\times B$ such that for every $a\in A$ there is exactly one $b\in B$ with $(a,b)\in f$. This $b$ is written $f(a)$. The set $A$ is the **domain** of $f$, and $B$ is its **codomain**.
:::

So $f=g$ for functions $f,g:A\to B$ if and only if $f(a)=g(a)$ for every $a\in A$. The codomain is part of the data. The rule $x\mapsto x^2$ defines a function $\R\to\R$ and a function $\R\to[0,\infty)$, and the second one is surjective while the first is not.

::: definition
Let $f:A\to B$. For $S\subseteq A$, the **image** of $S$ is $f[S]=\{f(a) : a\in S\}$. For $T\subseteq B$, the **preimage** of $T$ is $f^{-1}[T]=\{a\in A : f(a)\in T\}$. The **fibre** over $b\in B$ is $f^{-1}[\{b\}]$, also written $f^{-1}(b)$. The set $f[A]$ is the **range** of $f$.
:::

The notation $f^{-1}[T]$ makes sense for every function, whether or not $f$ has an inverse. Preimages are better behaved than images:

::: proposition Images and preimages
Let $f:A\to B$, let $S,S'\subseteq A$, and let $T,T'\subseteq B$.

1. $f^{-1}[T\cap T']=f^{-1}[T]\cap f^{-1}[T']$, $f^{-1}[T\cup T']=f^{-1}[T]\cup f^{-1}[T']$ and $f^{-1}[B\setminus T]=A\setminus f^{-1}[T]$.
2. $f[S\cup S']=f[S]\cup f[S']$, but only $f[S\cap S']\subseteq f[S]\cap f[S']$.
3. $S\subseteq f^{-1}\big[f[S]\big]$ and $f\big[f^{-1}[T]\big]\subseteq T$.
:::

::: proof
(1) $a\in f^{-1}[T\cap T']$ means $f(a)\in T\land f(a)\in T'$, which means $a\in f^{-1}[T]\cap f^{-1}[T']$. The same argument with $\lor$ and with $\lnot$ gives the other two identities. (2) $b\in f[S\cup S']$ means that $b=f(a)$ for some $a$ with $a\in S\lor a\in S'$. Since $\exists$ distributes over $\lor$, this is $b\in f[S]\cup f[S']$. If $b=f(a)$ with $a\in S\cap S'$, then $b\in f[S]$ and $b\in f[S']$. (3) If $a\in S$, then $f(a)\in f[S]$, so $a\in f^{-1}[f[S]]$. If $b\in f[f^{-1}[T]]$, then $b=f(a)$ with $f(a)\in T$.
:::

The inclusions in (2) and (3) can be strict. Take $f:\R\to\R$, $f(x)=x^2$, $S=\{-1\}$ and $S'=\{1\}$. Then $f[S\cap S']=\varnothing$ while $f[S]\cap f[S']=\{1\}$. Also $f^{-1}[f[S]]=\{-1,1\}\supsetneq S$, and $f[f^{-1}[\{-4\}]]=\varnothing\subsetneq\{-4\}$. Image fails to respect $\cap$ for the same reason that $\exists$ fails to distribute over $\land$. The failure disappears exactly when $f$ is injective (Exercise 2).

### Composition

::: definition
For $f:A\to B$ and $g:B\to C$, the **composition** $g\circ f:A\to C$ is $(g\circ f)(a)=g(f(a))$. The **identity function** of $A$ is $\id_A:A\to A$, $\id_A(a)=a$.
:::

Composition is associative, $h\circ(g\circ f)=(h\circ g)\circ f$, because both sides send $a$ to $h(g(f(a)))$. For $f:A\to B$, $f\circ\id_A=f=\id_B\circ f$.

## Injective, surjective, bijective

::: definition
A function $f:A\to B$ is **injective** if $f(a)=f(a')$ implies $a=a'$ for all $a,a'\in A$. It is **surjective** if for every $b\in B$ there is an $a\in A$ with $f(a)=b$. It is **bijective**, or a **bijection**, if it is both.
:::

In terms of fibres, $f$ is injective when every fibre has *at most one* element, and surjective when every fibre has *at least one*. A bijection has fibres with exactly one element each. The figure colours each element of $A$ by its image, so a fibre is a colour group.

<FunctionLab />

The figure also tests a second description. Injectivity and surjectivity are the conditions under which $f$ can be undone from one side.

::: definition
Let $f:A\to B$. A **left inverse** of $f$ is a function $g:B\to A$ with $g\circ f=\id_A$. A **right inverse** (or **section**) of $f$ is a function $s:B\to A$ with $f\circ s=\id_B$. A **two-sided inverse** is a function that is both.
:::

::: theorem One-sided inverses
Let $f:A\to B$.

1. If $A\neq\varnothing$, then $f$ is injective if and only if it has a left inverse.
2. If $f$ has a right inverse, then $f$ is surjective. Conversely, if $f$ is surjective and $A\subseteq\N$, then $f$ has a right inverse. For general $A$, the converse is the axiom of choice (see the remark below).
3. $f$ is bijective if and only if it has a two-sided inverse. The two-sided inverse is then unique, and it is written $f^{-1}$.
:::

::: proof
(1) Suppose $g\circ f=\id_A$. If $f(a)=f(a')$, then $a=g(f(a))=g(f(a'))=a'$. Conversely, let $f$ be injective and fix some $a_0\in A$. For $b\in f[A]$, the fibre over $b$ has exactly one element, and $g(b)$ is defined as that element. For $b\notin f[A]$, $g(b)=a_0$. Then $g(f(a))$ is the unique element of the fibre over $f(a)$, which is $a$. The figure draws the arbitrary values $g(b)=a_0$ in grey.

(2) If $f\circ s=\id_B$, then every $b$ equals $f(s(b))$ and so lies in $f[A]$. Conversely, let $f$ be surjective with $A\subseteq\N$. Every fibre is a nonempty set of natural numbers and has a least element, by the well-ordering principle (proved in [Induction and the Natural Numbers](/math/foundations/induction)). Let $s(b)$ be the least element of the fibre over $b$. Then $f(s(b))=b$. The figure uses this rule.

(3) If $A=\varnothing$ and $f$ is bijective, then $B=\varnothing$ by surjectivity, and the empty function is its own inverse. Otherwise a bijection has a left inverse $g$ by (1). For $b\in B$, surjectivity gives $b=f(a)$, so $f(g(b))=f(g(f(a)))=f(a)=b$. Thus $g$ is a two-sided inverse. Conversely, a two-sided inverse is a left and a right inverse, so $f$ is injective by (1) and surjective by (2). If $g$ and $h$ are two-sided inverses, then $g=g\circ\id_B=g\circ(f\circ h)=(g\circ f)\circ h=\id_A\circ h=h$.
:::

The hypothesis $A\neq\varnothing$ in (1) cannot be dropped. The empty function $\varnothing\to\{1\}$ is injective, vacuously, but there is no function $\{1\}\to\varnothing$ at all, so it has no left inverse.

One-sided inverses are not unique. In the figure's *surjective* preset, each element of $B$ has a fibre with two elements, and choosing either element gives a right inverse. There are $2^3=8$ right inverses in all. The same identities also do not make a one-sided inverse two-sided. If $f:\{1\}\to\{a,b\}$ sends $1$ to $a$, and $g:\{a,b\}\to\{1\}$ is the only function there is, then $g\circ f=\id_{\{1\}}$, while $f\circ g$ sends $b$ to $a$ and is not $\id_{\{a,b\}}$.

::: remark Research connection: surjections and the axiom of choice
To build a right inverse of a surjection $f:A\to B$, one element must be chosen from each fibre. When $A\subseteq\N$ the least element is a rule that makes the choice. For an arbitrary family of nonempty sets no such rule need exist. The statement "every surjective function has a right inverse" is one of the standard forms of the axiom of choice, which Zermelo formulated in 1904. In the usual set theories it is equivalent to the other forms, as the Stanford Encyclopedia entry on the axiom explains. Every argument that makes infinitely many arbitrary choices uses it.
:::

Injectivity and surjectivity behave predictably under composition:

::: proposition Composition and injectivity
Let $f:A\to B$ and $g:B\to C$.

1. If $f$ and $g$ are injective (surjective), so is $g\circ f$.
2. If $g\circ f$ is injective, then $f$ is injective. If $g\circ f$ is surjective, then $g$ is surjective.
:::

::: proof
(1) If $g(f(a))=g(f(a'))$, injectivity of $g$ gives $f(a)=f(a')$, and injectivity of $f$ gives $a=a'$. If $c\in C$, then $c=g(b)$ for some $b$, and $b=f(a)$ for some $a$, so $c=g(f(a))$. (2) If $f(a)=f(a')$, then $g(f(a))=g(f(a'))$, so $a=a'$. Every $c\in C$ is $g(f(a))$ for some $a$, so it is $g(b)$ with $b=f(a)$.
:::

The example above shows that (2) cannot be strengthened. There $g\circ f$ is a bijection, but $f$ is not surjective and $g$ is not injective.

::: remark Finite and infinite sets
If $A$ and $B$ are finite with the same number of elements, a function $A\to B$ is injective if and only if it is surjective. This is a form of the **pigeonhole principle**, and it is proved by induction on the number of elements. The *$|A|>|B|$* preset in the figure shows one half of it: four elements in three fibres force a collision. For infinite sets it fails. The map $\N\to\N$, $n\mapsto n+1$, is injective but misses $0$, and $n\mapsto\lfloor n/2\rfloor$ is surjective but sends $0$ and $1$ to $0$. Comparing infinite sets by injections and bijections, rather than by counting, is the subject of [Cardinality](/math/foundations/cardinality).
:::

## Equivalence relations and partitions

Functions are relations with a special property. Other properties of relations describe two different structures: classification and comparison.

::: definition
Let $R$ be a relation on a set $A$, that is $R\subseteq A\times A$. Then $R$ is

- **reflexive** if $a\mathrel{R}a$ for all $a\in A$;
- **symmetric** if $a\mathrel{R}b$ implies $b\mathrel{R}a$;
- **transitive** if $a\mathrel{R}b$ and $b\mathrel{R}c$ imply $a\mathrel{R}c$;
- **antisymmetric** if $a\mathrel{R}b$ and $b\mathrel{R}a$ imply $a=b$.

An **equivalence relation** is a reflexive, symmetric and transitive relation.
:::

An equivalence relation is a notion of "the same in some respect". Examples are equality, having the same remainder modulo $n$, being parallel lines, and having the same image under a function. Each sorts the set into classes.

::: definition
Let $\sim$ be an equivalence relation on $A$. The **equivalence class** of $a\in A$ is $[a]=\{x\in A : x\sim a\}$. A **partition** of $A$ is a set of nonempty, pairwise disjoint subsets of $A$, the **blocks**, whose union is $A$.
:::

On a finite set, a relation is a table, as in the [quantifier figure](/math/foundations/propositional-logic). The row of $a$ lists the elements related to $a$, so for a symmetric relation the row of $a$ is the class $[a]$.

<RelationLab />

::: theorem Equivalence relations are partitions
Let $\sim$ be an equivalence relation on $A$. Then for all $a,b\in A$, either $[a]=[b]$ or $[a]\cap[b]=\varnothing$, and $[a]=[b]$ holds exactly when $a\sim b$. The classes form a partition of $A$. Conversely, for every partition $\mathcal B$ of $A$, the relation "$a$ and $b$ lie in the same block" is an equivalence relation whose classes are the blocks. These two constructions are inverse to each other.
:::

::: proof
Reflexivity gives $a\in[a]$, so classes are nonempty and cover $A$. Suppose $a\sim b$. If $x\in[a]$, then $x\sim a$ and $a\sim b$, so $x\sim b$ by transitivity, and $x\in[b]$. Symmetry gives $b\sim a$, and the same argument shows $[b]\subseteq[a]$. So $[a]=[b]$. Now suppose that $[a]$ and $[b]$ share an element $x$. Then $x\sim a$ and $x\sim b$, so $a\sim x$ by symmetry and $a\sim b$ by transitivity, and therefore $[a]=[b]$. If $[a]=[b]$, then $a\in[b]$, that is $a\sim b$. So distinct classes are disjoint, and the classes form a partition.

Conversely, given a partition, "same block" is reflexive because every element lies in a block, and it is symmetric by definition. It is transitive because the blocks are disjoint: if $a,b$ share a block $P$ and $b,c$ share a block $P'$, then $b\in P\cap P'$, so $P=P'$. The class of $a$ is the block containing $a$. Starting from $\sim$, forming the classes and then "same block" returns $\sim$, because $a$ and $b$ lie in the same class exactly when $a\sim b$. Starting from a partition, "same block" has the blocks as its classes, as just shown.
:::

Each of the three axioms is needed, and the figure has a preset that drops one. The relation $|x-y|\le1$ is reflexive and symmetric but not transitive, and its "classes" overlap: $[2]=\{1,2,3\}$ and $[3]=\{2,3,4\}$. The relation $\le$ is reflexive and transitive but not symmetric. The empty relation is symmetric and transitive but not reflexive, and its classes are empty. That last example refutes a tempting argument (Exercise 4).

::: example Fractions
Let $P=\{(a,b)\in\Z\times\Z : b\ne0\}$ and define $(a,b)\sim(c,d)$ if $ad=bc$. Reflexivity and symmetry are clear. For transitivity, suppose $ad=bc$ and $cf=de$. Multiplying the first equation by $f$ and the second by $b$ gives $adf=bcf=bde$, so $d(af-be)=0$. Since $d\ne0$, $af=be$. The equivalence classes are the rational numbers, with $[(a,b)]$ written $a/b$.

The hypothesis $b\ne0$ is used in this proof. Without it the relation is not transitive: $(1,0)\sim(0,0)$ and $(0,0)\sim(0,1)$, but $(1,0)\not\sim(0,1)$.
:::

A relation that is not an equivalence relation still generates one. The **equivalence relation generated** by $R$ is the intersection of all equivalence relations on $A$ that contain $R$. It is an equivalence relation, because each axiom is preserved under intersections. It is the smallest one containing $R$. For a finite set it is obtained by adding the pairs $(a,a)$ and the reversed pairs $(b,a)$, then repeatedly adding the pairs that transitivity forces. The *generate* button in the figure does this. For $|x-y|\le1$ on $\{1,\ldots,6\}$, the chain $1\sim2\sim\cdots\sim6$ forces a single class.

## Quotients and the factorisation of a function

::: definition
Let $\sim$ be an equivalence relation on $A$. The **quotient set** $A/{\sim}$ is the set of equivalence classes. The **quotient map** $\pi:A\to A/{\sim}$ is $\pi(a)=[a]$. It is surjective.
:::

To define a function on a quotient, one usually writes a formula in terms of a representative: "$\bar h([a])=h(a)$". This defines a function only if the value does not depend on which representative of the class is used.

::: proposition Functions on a quotient
Let $\sim$ be an equivalence relation on $A$ and let $h:A\to C$. There is a function $\bar h:A/{\sim}\to C$ with $\bar h\circ\pi=h$ if and only if $h$ is constant on each class, that is $a\sim a'$ implies $h(a)=h(a')$. In that case $\bar h$ is unique.
:::

::: proof
If $\bar h\circ\pi=h$ and $a\sim a'$, then $[a]=[a']$ and $h(a)=\bar h([a])=\bar h([a'])=h(a')$. Conversely, if $h$ is constant on classes, the set $\bar h=\{([a],h(a)) : a\in A\}$ is a function: every class is some $[a]$, and two representatives of the same class give the same value. Then $\bar h(\pi(a))=h(a)$. Uniqueness holds because $\pi$ is surjective, so the values $\bar h([a])=h(a)$ are forced.
:::

A function defined this way is said to be **well defined**. For example, "$[n]_4\mapsto[n]_2$", sending a residue modulo $4$ to the residue modulo $2$ of any representative, is well defined, because $4\mid n-n'$ implies $2\mid n-n'$. "$[n]_4\mapsto[n]_3$" is not well defined: $[0]_4=[4]_4$ but $[0]_3\ne[4]_3$. The arithmetic of $\Z/n\Z$ in [Congruences](/math/number-theory/congruences) rests on such checks.

Every function determines an equivalence relation on its domain, and with it a factorisation:

::: definition
The **kernel** of $f:A\to B$ is the equivalence relation on $A$ given by $a\sim_f a'$ if $f(a)=f(a')$. Its classes are the nonempty fibres of $f$.
:::

::: theorem Canonical factorisation
Every function $f:A\to B$ factors as
$$
f=\iota\circ\bar f\circ\pi,\qquad A\xrightarrow{\ \pi\ }A/{\sim_f}\xrightarrow{\ \bar f\ }f[A]\xrightarrow{\ \iota\ }B,
$$
where $\pi$ is the quotient map, which is surjective, $\bar f([a])=f(a)$ is a bijection, and $\iota$ is the inclusion $\iota(b)=b$, which is injective.
:::

::: proof
By definition of $\sim_f$, $f$ is constant on its classes. So the proposition gives a well-defined $\bar f:A/{\sim_f}\to f[A]$ with $\bar f([a])=f(a)$. It is surjective onto $f[A]$, because every element of $f[A]$ is some $f(a)$. It is injective, because $\bar f([a])=\bar f([a'])$ means $f(a)=f(a')$, that is $a\sim_f a'$, that is $[a]=[a']$. Finally $\iota(\bar f(\pi(a)))=f(a)$ for every $a$.
:::

In the function lab, the classes of $A/{\sim_f}$ are the colour groups in $A$, and $\bar f$ matches them one-to-one with the elements of $B$ that are hit. The last line of the readout, $|A/{\sim_f}|=|f[A]|$, is the bijection $\bar f$ counted. So $f$ is injective when $\pi$ is a bijection, and surjective when $\iota$ is.

::: remark Research connection: the isomorphism theorems
The same factorisation, with structure added, appears throughout algebra. A group homomorphism $f:G\to H$ is constant on the cosets of its kernel $\ker f=f^{-1}(e)$, and $\bar f$ is a group isomorphism $G/\ker f\cong f[G]$. This is the first isomorphism theorem, and there are versions for rings, vector spaces and modules. In category theory, the factorisation of every morphism as an epimorphism followed by a monomorphism is axiomatised by the notion of a factorisation system, which makes sense where there are no elements to identify.
:::

## Orders

The other structure that relations describe is comparison.

::: definition
A **partial order** on $A$ is a reflexive, antisymmetric and transitive relation, usually written $\preceq$. The pair $(A,\preceq)$ is a **partially ordered set**. Two elements are **comparable** if $a\preceq b$ or $b\preceq a$. A **total order** (or linear order) is a partial order in which any two elements are comparable.
:::

The usual $\le$ on $\N$, $\Z$, $\Q$ or $\R$ is a total order. Inclusion $\subseteq$ on $\mathcal P(A)$ is a partial order, and it is not total when $A$ has two elements $x\ne y$: $\{x\}$ and $\{y\}$ are incomparable. Divisibility on the positive integers is a partial order. Antisymmetry holds because $a\mid b$ and $b\mid a$ with $a,b>0$ force $a=b$. It fails on $\Z$, where $2\mid-2$ and $-2\mid2$. So divisibility on $\Z$ is reflexive and transitive but not a partial order. The figure's divisibility preset shows a partial order on $\{1,\ldots,6\}$ in which $2$ and $3$ are incomparable.

In a partial order, "smallest" splits into two notions:

::: definition
Let $(A,\preceq)$ be a partially ordered set and $S\subseteq A$. An element $m\in S$ is a **least element** of $S$ if $m\preceq s$ for all $s\in S$, and a **minimal element** of $S$ if no $s\in S$ other than $m$ satisfies $s\preceq m$. An element $u\in A$ is an **upper bound** of $S$ if $s\preceq u$ for all $s\in S$. A **least upper bound** or **supremum** of $S$ is an upper bound that is $\preceq$ every upper bound of $S$. Greatest and maximal elements, lower bounds and infima are defined in the same way with $\preceq$ reversed.
:::

::: proposition Least versus minimal
Let $S$ be a subset of a partially ordered set. A least element of $S$, if it exists, is unique, and it is the only minimal element of $S$. If the order is total, a minimal element of $S$ is the least element.
:::

::: proof
If $m$ and $m'$ are both least, then $m\preceq m'$ and $m'\preceq m$, so $m=m'$ by antisymmetry. A least element $m$ is minimal: if $s\preceq m$, then $m\preceq s$ too, so $s=m$. Any other minimal element $m'$ satisfies $m\preceq m'$, so $m=m'$ by minimality of $m'$. In a total order, let $m$ be minimal. For $s\in S$, either $m\preceq s$, as required, or $s\preceq m$, in which case $s=m$ by minimality.
:::

Without totality, minimal elements need not be least. In $S=\{2,3,4,6\}$ ordered by divisibility, both $2$ and $3$ are minimal, and $S$ has no least element. A supremum, if it exists, is the least element of the set of upper bounds, so it is unique. The set $\{x\in\Q : x^2<2\}$ is bounded above in $\Q$ but has no supremum in $\Q$. That every nonempty subset of $\R$ bounded above has a supremum is the completeness axiom of [The Real Numbers](/math/real-analysis/real-numbers).

A *strict* order $\prec$ is irreflexive and transitive, like $<$. Each partial order gives one by $a\prec b\iff a\preceq b\land a\ne b$, and each strict order gives back a partial order by $a\preceq b\iff a\prec b\lor a=b$.

## Exercises

::: exercise
Let $f:\R\to\R$, $f(x)=x^2-2x$. Compute $f[[0,3]]$, $f^{-1}[\{0\}]$ and $f^{-1}[[-1,0]]$. Is $f$ injective? Is it surjective? Restrict its domain and codomain so that it becomes a bijection, and give the inverse.
:::

::: solution
$f(x)=(x-1)^2-1$. On $[0,3]$ it takes its minimum $-1$ at $x=1$ and its maximum $3$ at $x=3$, so $f[[0,3]]=[-1,3]$. $f^{-1}[\{0\}]=\{0,2\}$, and $f^{-1}[[-1,0]]=\{x : (x-1)^2\le1\}=[0,2]$. $f$ is not injective, since $f(0)=f(2)$, and not surjective, since $f(x)\ge-1$. The restriction $[1,\infty)\to[-1,\infty)$ is a bijection with inverse $y\mapsto1+\sqrt{y+1}$.
:::

::: exercise
Let $f:A\to B$. Prove that the following are equivalent: (a) $f$ is injective; (b) $f[S\cap S']=f[S]\cap f[S']$ for all $S,S'\subseteq A$; (c) $f^{-1}[f[S]]=S$ for all $S\subseteq A$.
:::

::: solution
(a)⇒(b): if $b\in f[S]\cap f[S']$, then $b=f(a)=f(a')$ with $a\in S$ and $a'\in S'$. Injectivity gives $a=a'\in S\cap S'$. The other inclusion always holds. (b)⇒(a): if $f(a)=f(a')$ with $a\ne a'$, then $S=\{a\}$, $S'=\{a'\}$ give $f[S\cap S']=\varnothing\ne\{f(a)\}$. (a)⇒(c): if $f(x)\in f[S]$, then $f(x)=f(s)$ for some $s\in S$, so $x=s\in S$. With the general inclusion this gives equality. (c)⇒(a): if $f(a)=f(a')$, take $S=\{a\}$. Then $a'\in f^{-1}[f[S]]=\{a\}$.
:::

::: exercise
In the function lab, take $|A|=4$ and $|B|=3$. Explain why no choice of $f$ is injective, and count the surjections $A\to B$.
:::

::: solution
An injective $f$ has fibres with at most one element each, so it covers at most $|B|=3$ elements of $A$, but $A$ has four. For surjections, the fibres must be one block of two elements and two singletons. There are $\binom42=6$ ways to choose the pair, and $3!=6$ ways to assign the three blocks to $a,b,c$. That makes $36$ surjections. Equivalently, $3^4-3\cdot2^4+3\cdot1^4=81-48+3=36$, by inclusion–exclusion over the missed elements.
:::

::: exercise
Find the error in this "proof" that a symmetric and transitive relation is reflexive: "Let $a\in A$. By symmetry $a\mathrel{R}b$ gives $b\mathrel{R}a$, and by transitivity $a\mathrel{R}b$ and $b\mathrel{R}a$ give $a\mathrel{R}a$." Then show that the argument does work if every $a$ is related to at least one element.
:::

::: solution
The argument assumes that some $b$ with $a\mathrel{R}b$ exists. The empty relation, a preset in the relation lab, is symmetric and transitive with no such $b$, and it is not reflexive. So is $\{(1,1)\}$ on $\{1,2\}$. If for every $a$ there is a $b$ with $a\mathrel{R}b$, the argument is valid as written.
:::

::: exercise
How many equivalence relations are there on a set with $4$ elements? Check one of your partitions in the relation lab by building it on $\{1,2,3,4\}$, with $5$ and $6$ in classes of their own.
:::

::: solution
By the theorem, equivalence relations correspond to partitions. A $4$-element set has $1$ partition with one block, $4$ with block sizes $3+1$, $3$ with $2+2$, $6$ with $2+1+1$ (choose the pair), and $1$ with four singletons. That gives $1+4+3+6+1=15$. These counts are the Bell numbers, and the module's tests confirm $15$ by checking all $2^{16}$ relations on a $4$-element set.
:::

::: exercise The integers as a quotient
On $\N\times\N$ define $(a,b)\sim(c,d)$ if $a+d=b+c$. Show that $\sim$ is an equivalence relation, and that addition $[(a,b)]+[(c,d)]=[(a+c,b+d)]$ is well defined on the quotient. Which integer does the class $[(a,b)]$ represent?
:::

::: solution
Reflexivity and symmetry are immediate. If $a+d=b+c$ and $c+f=d+e$, adding gives $a+d+c+f=b+c+d+e$, and cancelling $c+d$ gives $a+f=b+e$. For addition, if $(a,b)\sim(a',b')$ and $(c,d)\sim(c',d')$, then $(a+c)+(b'+d')=(a+b')+(c+d')=(b+a')+(d+c')=(b+d)+(a'+c')$. So the class of the sum does not depend on the representatives. The class $[(a,b)]$ represents $a-b$. This is how $\Z$ is built from $\N$, just as $\Q$ is built from $\Z$ in the fractions example.
:::
