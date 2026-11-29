<script setup>
import EpsilonBand from './components/EpsilonBand.vue'
import TailEnvelopes from './components/TailEnvelopes.vue'
</script>

A limit is a statement about **all but finitely many terms**: no finite amount of computation can confirm it, and no finite number of misbehaving terms can spoil it. This module makes that precise with the ε–N definition. It then proves the theorems that produce limits *without knowing them in advance*: monotone convergence, Bolzano–Weierstrass and the Cauchy criterion. These are where the completeness of $\R$ is actually used, and the last section closes the circle by showing that each of them is *equivalent* to completeness.

## Convergence

::: definition
A sequence $(a_n)_{n\ge1}$ of real numbers **converges** to $L\in\R$, written $a_n\to L$ or $\lim a_n=L$, if
$$
\forall\eps>0\ \ \exists N\in\N\ \ \forall n\ge N:\quad |a_n-L|<\eps .
$$
A sequence that converges to no real number **diverges**. We write $a_n\to+\infty$ if for every $M$ there is $N$ with $a_n>M$ for all $n\ge N$.
:::

The order of the quantifiers is the whole content. $N$ may depend on $\eps$, and it must work for *every* later $n$. To prove convergence one exhibits a function $\eps\mapsto N(\eps)$, usually by bounding $|a_n-L|$ by something simpler.

::: example
1. $\frac{(-1)^n}{n}\to0$ and $\frac{\sin n}{n}\to 0$: $|a_n|\le\frac1n<\eps$ once $n>1/\eps$, so $N(\eps)=\lfloor1/\eps\rfloor+1$ works.
2. $n^{1/n}\to1$: write $n^{1/n}=1+h_n$ with $h_n\ge0$. By the binomial theorem, $n=(1+h_n)^n\ge\binom n2h_n^2$, so $h_n\le\sqrt{2/(n-1)}$, and $N(\eps)=\lfloor2/\eps^2\rfloor+2$ works.
3. $s_n=\sum_{k\le n}k^{-2}$: for $k\ge2$, $\frac1{k^2}<\frac1{k(k-1)}=\frac1{k-1}-\frac1k$, so the tail telescopes, $\sum_{k>n}k^{-2}<\frac1n$. This shows that $(s_n)$ is Cauchy (§5), and that once we know the limit is $\pi^2/6$ (Euler, proved in the residue theorem module), $N(\eps)=\lfloor1/\eps\rfloor+1$ works.
:::

<EpsilonBand />

::: proposition Basic properties
1. Limits are unique.
2. Convergent sequences are bounded.
3. If $a_n\to L$ and $b_n\to M$, then $a_n+b_n\to L+M$ and $a_nb_n\to LM$, and $a_n/b_n\to L/M$ if $M\ne0$.
4. If $a_n\le b_n$ for all large $n$, then $L\le M$. Strict inequalities are **not** preserved: $0<1/n$ but $\lim 1/n=0$.
5. (Squeeze) If $a_n\le c_n\le b_n$ and $a_n,b_n\to L$, then $c_n\to L$.
:::

::: proof
(1) If $a_n\to L$ and $a_n\to L'$, then $|L-L'|\le|L-a_n|+|a_n-L'|<2\eps$ for large $n$. Since $\eps$ is arbitrary, $L=L'$.
(2) With $\eps=1$, $|a_n|\le|L|+1$ for $n\ge N$. Take the maximum with the finitely many earlier terms.
(3) For products, let $|b_n|\le B$. Then $|a_nb_n-LM|\le B|a_n-L|+|L||b_n-M|$, and each term can be made smaller than $\eps/2$. For quotients, $|b_n|\ge|M|/2$ eventually, so it suffices to treat $1/b_n$: $\big|\frac1{b_n}-\frac1M\big|\le\frac{2}{|M|^2}|b_n-M|$.
(4) If $L>M$, take $\eps=(L-M)/2$. For large $n$, $a_n>L-\eps=M+\eps>b_n$.
(5) Eventually $L-\eps<a_n\le c_n\le b_n<L+\eps$.
:::

## Monotone sequences

::: theorem Monotone convergence
A bounded increasing sequence converges to $\sup_n a_n$. A bounded decreasing sequence converges to $\inf_n a_n$.
:::

::: proof
Let $s=\sup_n a_n$, which exists by completeness. Given $\eps>0$, the approximation property gives $N$ with $a_N>s-\eps$. For $n\ge N$, $s-\eps<a_N\le a_n\le s$.
:::

The theorem asserts that a limit exists *without saying what it is*. It is the standard way to define new constants.

::: theorem The number e
$a_n=(1+\frac1n)^n$ is strictly increasing, $b_n=(1+\frac1n)^{n+1}$ is strictly decreasing, and $a_n<b_n\le4$. Hence both converge, to the same limit, which is called $e$.
:::

::: proof
Apply the AM–GM inequality to the $n+1$ numbers $1+\frac1n$ (taken $n$ times) and $1$. They are not all equal, so
$$
a_n^{1/(n+1)}<\frac{n(1+\frac1n)+1}{n+1}=1+\frac1{n+1},\quad\text{i.e. } a_n<a_{n+1}.
$$
Similarly, apply AM–GM to $\frac{n}{n+1}$ (taken $n+1$ times) and $1$. This gives $\big(\frac n{n+1}\big)^{n+1}<\big(\frac{n+1}{n+2}\big)^{n+2}$, i.e. $b_{n+1}<b_n$. So $a_n<b_n\le b_1=4$, and both sequences converge by monotone convergence. Finally $b_n-a_n=a_n/n\le4/n\to0$, so the limits agree.
:::

::: remark Rate of convergence
Using $\log(1+x)\ge x-\frac{x^2}{2}$ for $x\ge0$ (a consequence of Taylor's theorem), $\log a_n\ge1-\frac1{2n}$. Hence $e-a_n\le e\big(1-e^{-1/(2n)}\big)\le\frac{e}{2n}$. This is the $N(\eps)=\lfloor e/(2\eps)\rfloor+1$ used in the figure, and a test checks it numerically. The convergence is slow: about $1/n$.
:::

## Subsequences and Bolzano–Weierstrass

A **subsequence** of $(a_n)$ is $(a_{n_k})_k$ with $n_1<n_2<\cdots$. If $a_n\to L$, then every subsequence tends to $L$, because $n_k\ge k$. The converse fails: $(-1)^n$ has subsequences converging to $1$ and to $-1$.

::: lemma Rising sun (peak lemma)
Every real sequence has a monotone subsequence.
:::

::: proof
Call $m$ a *peak* if $a_m\ge a_n$ for all $n>m$. If there are infinitely many peaks $m_1<m_2<\cdots$, then $(a_{m_k})$ is decreasing. Otherwise let $N$ exceed the last peak. Then no $n\ge N$ is a peak, so from $n_1=N$ we can choose $n_2>n_1$ with $a_{n_2}>a_{n_1}$, then $n_3>n_2$ with $a_{n_3}>a_{n_2}$, and so on. This gives an increasing subsequence.
:::

::: theorem Bolzano–Weierstrass
Every bounded real sequence has a convergent subsequence.
:::

::: proof
By the lemma it has a monotone subsequence, which is bounded, so it converges by monotone convergence.
:::

## limsup and liminf

A bounded sequence need not converge, but two numbers always exist and together measure how far it is from converging.

::: definition
For a bounded sequence, let $U_n=\sup_{k\ge n}a_k$ and $L_n=\inf_{k\ge n}a_k$. $(U_n)$ is decreasing and $(L_n)$ is increasing, so both converge:
$$
\limsup_{n\to\infty}a_n=\lim_n U_n=\inf_n\sup_{k\ge n}a_k,\qquad \liminf_{n\to\infty}a_n=\lim_n L_n=\sup_n\inf_{k\ge n}a_k .
$$
For an unbounded sequence the same formulas are taken in $[-\infty,+\infty]$.
:::

<TailEnvelopes />

::: theorem
Let $(a_n)$ be bounded and $\lambda=\limsup a_n$. Then:

1. for every $\eps>0$, $a_n<\lambda+\eps$ for all sufficiently large $n$, and $a_n>\lambda-\eps$ for infinitely many $n$;
2. $\lambda$ is the largest limit of a convergent subsequence (and $\liminf$ is the smallest);
3. $(a_n)$ converges if and only if $\limsup a_n=\liminf a_n$, and then the common value is the limit.
:::

::: proof
(1) Since $U_n\downarrow\lambda$, some $U_N<\lambda+\eps$, and $a_n\le U_N$ for $n\ge N$. For each $N$, $U_N\ge\lambda>\lambda-\eps$, so by the approximation property some $k\ge N$ has $a_k>\lambda-\eps$. Hence there are infinitely many such $k$.
(2) A subsequential limit $\mu$ satisfies $\mu\le\lambda+\eps$ for every $\eps$, by the first half of (1). Using the second half with $\eps=1/j$, choose $n_1<n_2<\cdots$ with $\lambda-1/j<a_{n_j}<\lambda+1/j$. Then $a_{n_j}\to\lambda$.
(3) If $a_n\to L$, every subsequence tends to $L$, so by (2) $\limsup=\liminf=L$. Conversely, $L_n\le a_n\le U_n$, and the squeeze theorem applies.
:::

::: remark
$\sup_n a_n$ and $\limsup a_n$ are different. For $(-1)^n(1+\frac1n)$, $\sup=\frac32$ but $\limsup=1$. The supremum sees every term, while the $\limsup$ ignores any finite number of them. This is why $\limsup$ appears in asymptotic statements, for instance in the Cauchy–Hadamard formula $1/R=\limsup|c_n|^{1/n}$ for the radius of convergence of a power series (power series module).
:::

## Cauchy sequences and the circle of equivalences

::: definition
$(a_n)$ is a **Cauchy sequence** if $\forall\eps>0\ \exists N\ \forall m,n\ge N:\ |a_m-a_n|<\eps$.
:::

The definition does not mention a limit. It says that the terms eventually agree with *each other*.

::: theorem Cauchy criterion
A real sequence converges if and only if it is a Cauchy sequence.
:::

::: proof
If $a_n\to L$, then $|a_m-a_n|\le|a_m-L|+|L-a_n|<\eps$ for $m,n\ge N(\eps/2)$. Conversely, a Cauchy sequence is bounded (use $\eps=1$ as for convergent sequences). By Bolzano–Weierstrass it has a subsequence $a_{n_k}\to L$. Given $\eps$, choose $N$ from the Cauchy condition with $\eps/2$, and $k$ with $n_k\ge N$ and $|a_{n_k}-L|<\eps/2$. Then $|a_n-L|\le|a_n-a_{n_k}|+|a_{n_k}-L|<\eps$ for $n\ge N$.
:::

In $\Q$ the criterion fails. The decimal truncations $1,\,1.4,\,1.41,\,1.414,\dots$ of $\sqrt2$ form a Cauchy sequence of rationals ($|a_m-a_n|<10^{-\min(m,n)}$) with no rational limit. Completing $\Q$ by adjoining limits of its Cauchy sequences is one of the constructions of $\R$ (real numbers module).

We can now finish the theorem on equivalent forms of completeness stated in the real numbers module.

::: theorem Completeness, revisited
For an ordered field $F$, the following are equivalent: (1) the least upper bound property; (3) monotone convergence; (4) Bolzano–Weierstrass; (5) the Archimedean property together with the convergence of Cauchy sequences.
:::

::: proof
(1)⇒(3) is the monotone convergence theorem. (3)⇒(4): the peak lemma uses only the order, and the monotone subsequence it produces converges by (3).
(4)⇒(5): if $\N$ were bounded, the sequence $(n)$ would have a convergent subsequence. Convergent sequences are Cauchy, but distinct terms of $(n)$ differ by at least $1$, a contradiction. So $F$ is Archimedean, and the proof of the Cauchy criterion above used only (4).
(5)⇒(1): run the bisection from the proof in the real numbers module. It produces $[a_k,b_k]$ with $b_k$ an upper bound of $S$, $[a_k,b_k]\cap S\ne\emptyset$ and $b_k-a_k=2^{-k}(b_0-a_0)$. Then $|a_k-a_m|\le2^{-\min(k,m)}(b_0-a_0)$, and the Archimedean property makes $(a_k)$ Cauchy, so $a_k\to x$ and also $b_k\to x$. The two arguments given there show that $x=\sup S$.
:::

## Exercises

::: exercise Cesàro means
Prove that if $a_n\to L$ then $\frac{a_1+\cdots+a_n}{n}\to L$. Show that the converse fails.
:::

::: solution
Write $\frac1n\sum_{k\le n}(a_k-L)$. Split the sum at $N$, where $|a_k-L|<\eps/2$ for $k>N$. The first $N$ terms contribute $C/n\to0$ and the rest less than $\eps/2$. For the converse, $a_n=(-1)^n$ has Cesàro means tending to $0$ but does not converge.
:::

::: exercise Ratio criterion for sequences
Let $a_n>0$ with $a_{n+1}/a_n\to q<1$. Show that $a_n\to0$. What can you say if $q=1$?
:::

::: solution
Fix $r\in(q,1)$. For $n\ge N$, $a_{n+1}\le ra_n$, so $a_n\le a_Nr^{n-N}\to0$. If $q=1$ nothing follows: $a_n=n$, $a_n=1$ and $a_n=1/n$ all have ratio tending to $1$.
:::

::: exercise
Show that $\limsup(a_n+b_n)\le\limsup a_n+\limsup b_n$ for bounded sequences, and give an example with strict inequality.
:::

::: solution
$\sup_{k\ge n}(a_k+b_k)\le\sup_{k\ge n}a_k+\sup_{k\ge n}b_k$. Let $n\to\infty$. For strict inequality take $a_n=(-1)^n$ and $b_n=-(-1)^n$: the left side is $0$ and the right side is $2$.
:::

::: exercise Contractive sequences
Suppose $|a_{n+2}-a_{n+1}|\le c\,|a_{n+1}-a_n|$ for all $n$, with a fixed $c<1$. Prove that $(a_n)$ converges.
:::

::: solution
By induction $|a_{n+1}-a_n|\le c^{n-1}|a_2-a_1|$. For $m>n$, the triangle inequality and the geometric sum give $|a_m-a_n|\le\sum_{k=n}^{m-1}c^{k-1}|a_2-a_1|\le\frac{c^{n-1}}{1-c}|a_2-a_1|$. So the sequence is Cauchy, and it converges by the Cauchy criterion.
:::

::: exercise Newton's iteration for √2
Let $x_1=2$ and $x_{n+1}=\frac12\big(x_n+\frac2{x_n}\big)$. Show that $(x_n)$ decreases to $\sqrt2$ and that $x_{n+1}-\sqrt2=\frac{(x_n-\sqrt2)^2}{2x_n}$. Roughly how many correct digits does each step add?
:::

::: solution
The identity is a direct computation. It shows $x_{n+1}\ge\sqrt2$ for all $n$. Then $x_{n+1}-x_n=\frac{2-x_n^2}{2x_n}\le0$, so the sequence decreases and is bounded below, and it converges by monotone convergence. Its limit $x$ satisfies $x=\frac12(x+2/x)$, so $x^2=2$. The error is squared at each step (divided by $2x_n\approx2.8$), so the number of correct digits roughly **doubles** at each step. Compare this with the single binary digit per step gained by bisection in the real numbers module.
:::
