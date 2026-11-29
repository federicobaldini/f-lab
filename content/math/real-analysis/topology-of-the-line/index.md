<script setup>
import SubcoverGame from './components/SubcoverGame.vue'
import CantorExplorer from './components/CantorExplorer.vue'
</script>

The main theorems about continuous functions do not really depend on formulas. They depend on the **shape of the domain**. A continuous function attains a maximum on $[0,1]$ but not necessarily on $(0,1]$, and it takes every intermediate value on an interval but not on $[0,1]\cup[2,3]$. The properties behind these statements are **compactness** and **connectedness**. This module defines them, proves the Heine–Borel theorem and the classification of connected sets, and studies the Cantor set, a compact set that tests all of these intuitions at once.

## Open and closed sets

::: definition
A set $U\subseteq\R$ is **open** if for every $x\in U$ there is $\eps>0$ with $(x-\eps,x+\eps)\subseteq U$. A set $F$ is **closed** if $\R\setminus F$ is open. A point $x$ is a **limit point** of $E$ if every neighbourhood $(x-\eps,x+\eps)$ contains a point of $E$ other than $x$. The **closure** $\overline E$ is $E$ together with its limit points.
:::

Arbitrary unions and finite intersections of open sets are open. Infinite intersections need not be: $\bigcap_n(-\frac1n,\frac1n)=\{0\}$. Dually, arbitrary intersections and finite unions of closed sets are closed. $\emptyset$ and $\R$ are both open and closed, and $\Q$ is neither.

::: proposition Sequential characterisation
$F$ is closed if and only if it contains the limit of every convergent sequence of its points. Equivalently, $F$ contains all its limit points, i.e. $F=\overline F$.
:::

::: proof
Suppose $F$ is closed, $x_n\in F$ and $x_n\to x$. If $x\notin F$, some $(x-\eps,x+\eps)$ misses $F$, but it contains $x_n$ for large $n$. Conversely, suppose $F$ is not closed. Then some $x\notin F$ has every neighbourhood meeting $F$. Choosing $x_n\in F\cap(x-\frac1n,x+\frac1n)$ gives $x_n\to x\notin F$.
:::

::: theorem Structure of open sets
Every open $U\subseteq\R$ is a union of countably many pairwise disjoint open intervals.
:::

::: proof
For $x\in U$, let $I_x$ be the union of all open intervals $J$ with $x\in J\subseteq U$. It is an open interval $(\alpha,\beta)$, with $\alpha=\inf$ and $\beta=\sup$ of the union, possibly infinite, and it is contained in $U$. Two such intervals are either equal or disjoint: if $I_x\cap I_y\ne\emptyset$, then $I_x\cup I_y$ is an open interval in $U$ containing $x$, so $I_y\subseteq I_x$, and symmetrically. Each $I_x$ contains a rational number, and distinct intervals contain distinct rationals. So there are countably many.
:::

Closed sets have no such simple description. The Cantor set below shows how complicated they can be.

## Compactness

::: definition
An **open cover** of $K$ is a family of open sets whose union contains $K$. $K$ is **compact** if every open cover of $K$ has a finite subfamily that still covers $K$. $K$ is **sequentially compact** if every sequence in $K$ has a subsequence converging to a point of $K$.
:::

::: example A cover with no finite subcover
The intervals $U_x=(\frac x2,\frac{3x}2)$, $x\in(0,1]$, cover $(0,1]$. A finite subfamily has a smallest centre $x_{\min}$, and it misses $(0,\frac{x_{\min}}2]$. So $(0,1]$ is not compact. For $[0,1]$ the same family is not even a cover, since $0$ is missing. Adding a constant, $\delta(x)=\frac x2+c$ with $c>0$, gives a cover of $[0,1]$. Then a finite subcover exists, though its size depends on $c$.
:::

<SubcoverGame />

The figure makes the recursion explicit. If $[0,t)$ is already covered, the best next set has centre $x=\frac{t+c}{1-a}$ and reaches $t'=\lambda t+\mu$, with $\lambda=\frac{1+a}{1-a}$ and $\mu=\frac{2c}{1-a}$. Starting from $t_0=0$, the reach grows geometrically, so about $\log_\lambda(1/c)$ sets are needed.

::: theorem Heine–Borel
For $K\subseteq\R$, the following are equivalent: (a) $K$ is closed and bounded; (b) $K$ is sequentially compact; (c) $K$ is compact.
:::

::: proof
(a)⇒(b): a sequence in $K$ is bounded, so by Bolzano–Weierstrass it has a convergent subsequence, whose limit lies in $K$ because $K$ is closed.
(b)⇒(a): if $K$ is unbounded, choose $x_n\in K$ with $|x_n|>n$. No subsequence converges. If $K$ is not closed, some sequence in $K$ converges to a point outside $K$, and so does every one of its subsequences.
(c)⇒(a): the sets $(-n,n)$ cover $K$, and a finite subcover shows $K$ is bounded. If $y\notin K$ were a limit point of $K$, the open sets $\{x:|x-y|>\frac1n\}$ would cover $K$ with no finite subcover.
(a)⇒(c): suppose $K\subseteq[a,b]$ is closed and some open cover $\mathcal U$ has no finite subcover. Bisect $[a,b]$. For at least one half $I_1$, the set $K\cap I_1$ has no finite subcover. Repeating gives nested closed intervals $I_n$ of length $2^{-n}(b-a)$ such that each $K\cap I_n$ is nonempty and has no finite subcover. The nested interval property gives a point $x$ in every $I_n$. Points of $K\cap I_n$ converge to $x$, so $x\in K$ because $K$ is closed. Some $U\in\mathcal U$ contains $x$, and being open it contains $I_n$ for large $n$. So the single set $U$ covers $K\cap I_n$, a contradiction.
:::

::: corollary Cantor's intersection theorem
If $K_1\supseteq K_2\supseteq\cdots$ are nonempty compact sets, then $\bigcap_nK_n\ne\emptyset$.
:::

::: proof
Otherwise the open sets $\R\setminus K_n$ cover $K_1$, and a finite subcover means $K_N=\emptyset$ for some $N$.
:::

::: remark
In every metric space, (b) and (c) are equivalent. "Closed and bounded" is special to $\R^d$. In infinite-dimensional spaces such as $\ell^2$, the closed unit ball is closed and bounded but not compact: the unit vectors $e_n$ satisfy $\|e_n-e_m\|=\sqrt2$, so no subsequence converges. Compactness is the right notion. Closed and bounded is only a convenient test in finite dimensions.
:::

## Connectedness

::: definition
$E\subseteq\R$ is **disconnected** if there are open sets $U,V$ with $E\subseteq U\cup V$, $E\cap U\ne\emptyset\ne E\cap V$, and $E\cap U\cap V=\emptyset$. Otherwise $E$ is **connected**. $E$ is an **interval** if $a,b\in E$ and $a<c<b$ imply $c\in E$.
:::

::: theorem
A subset of $\R$ is connected if and only if it is an interval.
:::

::: proof
If $E$ is not an interval, take $a<c<b$ with $a,b\in E$ and $c\notin E$. Then $U=(-\infty,c)$ and $V=(c,\infty)$ disconnect $E$.
Conversely, let $I$ be an interval, and suppose $U,V$ disconnect it, with $a\in I\cap U$, $b\in I\cap V$ and, say, $a<b$. Then $[a,b]\subseteq I$. Let $s=\sup(U\cap[a,b])$. Since $s\in[a,b]\subseteq I$, $s$ lies in exactly one of $U,V$.
If $s\in U$: then $s\ne b$, and $U$ is open, so $U\cap[a,b]$ contains points larger than $s$. Contradiction.
If $s\in V$: then $s\ne a$, and $V$ is open, so $(s-\eps,s]\subseteq V\cap[a,b]$ for small $\eps$. But by the approximation property, $(s-\eps,s]$ contains points of $U\cap[a,b]$, contradicting $I\cap U\cap V=\emptyset$.
:::

This is the topological core of the intermediate value theorem (continuity module): continuous functions map connected sets to connected sets, and in $\R$ those are intervals.

## The Cantor set

::: definition
Let $C_0=[0,1]$, and obtain $C_{n+1}$ from $C_n$ by removing the open middle third of each of its $2^n$ closed intervals. The **Cantor set** is $C=\bigcap_nC_n$.
:::

<CantorExplorer />

::: theorem
1. $C$ is compact and nonempty.
2. $x\in[0,1]$ lies in $C$ if and only if $x$ has a ternary expansion $x=\sum_k d_k3^{-k}$ with every $d_k\in\{0,2\}$.
3. $C$ is uncountable. In fact $\sum d_k3^{-k}\mapsto\sum\frac{d_k}2\,2^{-k}$ maps $C$ onto $[0,1]$.
4. $C$ has measure zero: for every $\eps>0$ it is covered by finitely many intervals of total length less than $\eps$.
5. $C$ contains no interval (it is *totally disconnected*), yet every point of $C$ is a limit of other points of $C$ (it is *perfect*).
:::

::: proof
(1) Each $C_n$ is a finite union of closed intervals, hence closed. So $C$ is closed and bounded, hence compact. It contains $0$, so it is nonempty; it also follows from Cantor's intersection theorem.
(2) By induction, $C_n$ is the set of $x$ whose first $n$ ternary digits can be chosen in $\{0,2\}$. The removed open third of $[\frac{j}{3^n},\frac{j+1}{3^n}]$ consists exactly of the numbers whose $(n+1)$-st digit is forced to be $1$. Endpoints such as $\frac13=0.1_3=0.0\overline{2}_3$ have two expansions, and one of them is allowed.
(3) The map in (3) replaces each digit $2$ by $1$ and reads the result in base $2$. Every binary expansion arises this way, so the map is onto $[0,1]$, which is uncountable.
(4) $C\subseteq C_n$, which has total length $(2/3)^n\to0$.
(5) An interval of length $\ell>0$ inside $C$ would lie inside one of the $2^n$ intervals of $C_n$, which have length $3^{-n}<\ell$ for large $n$. For perfection, if $x\in C$ then $x$ lies in an interval of $C_n$ whose two endpoints are in $C$ and within $3^{-n}$ of $x$, and at least one of them differs from $x$.
:::

::: remark
The Cantor set is the prototype of a self-similar fractal: it consists of two copies of itself scaled by $\frac13$. Its Hausdorff dimension is $\log2/\log3\approx0.631$. In the figure, $\frac14=0.\overline{02}_3$ is a member that is not an endpoint of any $C_n$. Most points of $C$ are like this, since the endpoints are only countably many. In the Riemann integral module, the indicator function of $C$ gives an integrable function with uncountably many discontinuities.
:::

## Exercises

::: exercise
Determine the interior, the closure and the set of limit points of $\Q$, of $\{1/n:n\in\N\}$, and of $C$.
:::

::: solution
$\Q$: the interior is empty, and the closure and the limit points are all of $\R$. For $\{1/n\}$: the interior is empty, the only limit point is $0$, and the closure is $\{0\}\cup\{1/n\}$. For $C$: it is closed and perfect, so it equals its closure and its set of limit points, and its interior is empty by (5).
:::

::: exercise
Show that if $K$ is compact and $F$ is closed, then $K\cap F$ is compact. Is the union of infinitely many compact sets compact?
:::

::: solution
$K\cap F$ is closed and bounded. Infinite unions need not be compact: $\bigcup_n[0,1-\frac1n]=[0,1)$.
:::

::: exercise C + C = [0, 2]
Prove that every $x\in[0,2]$ can be written as $x=a+b$ with $a,b\in C$.
:::

::: solution
Write $\frac x2=\sum e_k3^{-k}$ with $e_k\in\{0,1,2\}$, and choose $\alpha_k,\beta_k\in\{0,1\}$ with $\alpha_k+\beta_k=e_k$. Then $a=\sum2\alpha_k3^{-k}$ and $b=\sum2\beta_k3^{-k}$ lie in $C$ by (2), and $a+b=2\cdot\frac x2=x$. The reverse inclusion $C+C\subseteq[0,2]$ is clear.
:::

::: exercise
Show that $[0,1]\setminus C$ is a countable disjoint union of open intervals of total length $1$. Which intervals?
:::

::: solution
They are the removed middle thirds: $2^{n-1}$ intervals of length $3^{-n}$ at step $n$. These are exactly the components given by the structure theorem for the open set $(0,1)\setminus C$. Their total length is $\sum_{n\ge1}2^{n-1}3^{-n}=\frac13\cdot\frac1{1-2/3}=1$.
:::

::: exercise
Find all $p/q$ with $q=9$ that lie in $C$, and check your answer with the figure.
:::

::: solution
The base-3 expansions $0.d_1d_2$ with $d_1,d_2$ chosen so that a digit $1$ occurs only as the final nonzero digit give $0,\frac19,\frac29,\frac13,\frac23,\frac79,\frac89,1$ (with $\frac19=0.01_3$, $\frac13=0.1_3$, $\frac79=0.21_3$ as endpoints). The excluded ones are $\frac49=0.11_3$ and $\frac59=0.12_3$, which are removed at step 1.
:::
