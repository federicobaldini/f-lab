<script setup>
import EpsilonDeltaGame from './components/EpsilonDeltaGame.vue'
import ThomaeFigure from './components/ThomaeFigure.vue'
</script>

Continuity is a **promise about small errors**: if the input is known to within $\delta$, the output is known to within $\eps$. The ε–δ definition makes this a game, in which the reader chooses $\eps$ and the function must answer with a $\delta$. This module studies when the answer exists at a point, when one $\delta$ serves every point (**uniform continuity**), and what continuity buys on compact and connected domains: maxima and intermediate values. It ends with the strange ways a function can fail to be continuous. There is a function continuous exactly at the irrationals, but none continuous exactly at the rationals.

## Limits of functions

::: definition
Let $f:D\to\R$ and let $x_0$ be a limit point of $D$. Then $\lim_{x\to x_0}f(x)=L$ means: for every $\eps>0$ there is $\delta>0$ such that $|f(x)-L|<\eps$ for all $x\in D$ with $0<|x-x_0|<\delta$.
:::

::: theorem Sequential criterion
$\lim_{x\to x_0}f(x)=L$ if and only if $f(x_n)\to L$ for every sequence $x_n\in D\setminus\{x_0\}$ with $x_n\to x_0$.
:::

::: proof
($\Rightarrow$) Given $\eps$, take $\delta$ from the definition and $N$ with $|x_n-x_0|<\delta$ for $n\ge N$. ($\Leftarrow$) If the limit statement fails, some $\eps>0$ admits no $\delta$. In particular, $\delta=\frac1n$ fails for each $n$, giving $x_n$ with $0<|x_n-x_0|<\frac1n$ and $|f(x_n)-L|\ge\eps$. This sequence tends to $x_0$, but $f(x_n)\not\to L$.
:::

::: example
$\sin(1/x)$ has no limit at $0$: along $x_n=\frac1{2\pi n}$ it is $0$, and along $x_n=\frac1{2\pi n+\pi/2}$ it is $1$. On the other hand, $x\sin(1/x)\to0$ by the squeeze $|x\sin(1/x)|\le|x|$.
:::

## Continuity

::: definition
$f:D\to\R$ is **continuous at** $x_0\in D$ if for every $\eps>0$ there is $\delta>0$ such that $|f(x)-f(x_0)|<\eps$ for all $x\in D$ with $|x-x_0|<\delta$. $f$ is **continuous** if it is continuous at every point of $D$.
:::

By the sequential criterion, $f$ is continuous at $x_0$ if and only if $x_n\to x_0$ implies $f(x_n)\to f(x_0)$. Sums, products, quotients (where the denominator is nonzero) and compositions of continuous functions are therefore continuous, by the corresponding facts about sequences.

::: proposition Topological characterisation
$f:\R\to\R$ is continuous if and only if $f^{-1}(U)$ is open for every open $U$.
:::

::: proof
($\Rightarrow$) Let $x\in f^{-1}(U)$. Some $(f(x)-\eps,f(x)+\eps)\subseteq U$, and the corresponding $\delta$-interval around $x$ lies in $f^{-1}(U)$. ($\Leftarrow$) $f^{-1}\big((f(x_0)-\eps,f(x_0)+\eps)\big)$ is open and contains $x_0$, so it contains some $(x_0-\delta,x_0+\delta)$.
:::

This form contains no ε or δ, and it is how continuity is defined between topological spaces.

<EpsilonDeltaGame />

The figure computes the **largest** admissible $\delta$, written $\delta_{\max}(\eps,x_0)$. For $x^2$ the closed form is $\delta=\sqrt{x_0^2+\eps}-|x_0|$: the worst case is on the side away from $0$, where the graph is steeper. It shrinks as $|x_0|$ grows, and this is the whole story of uniform continuity, which comes below.

## Continuous functions on compact and connected sets

::: theorem
If $K$ is compact and $f:K\to\R$ is continuous, then $f(K)$ is compact. In particular $f$ is bounded and attains its maximum and minimum (**extreme value theorem**).
:::

::: proof
Let $f(x_n)$ be a sequence in $f(K)$. Since $K$ is sequentially compact, some subsequence $x_{n_k}\to x\in K$, and then $f(x_{n_k})\to f(x)\in f(K)$. So $f(K)$ is sequentially compact. Hence it is closed and bounded, and it contains its supremum and infimum.
:::

::: theorem Intermediate value theorem
If $f:[a,b]\to\R$ is continuous and $c$ lies strictly between $f(a)$ and $f(b)$, then $f(s)=c$ for some $s\in(a,b)$.
:::

::: proof
Say $f(a)<c<f(b)$. Let $S=\{x\in[a,b]:f(x)<c\}$, which contains $a$ and is bounded by $b$, and let $s=\sup S$.
If $f(s)<c$: then $s<b$, and by continuity $f<c$ on some $[s,s+\delta)$, so $S$ contains points beyond its supremum. This is impossible.
If $f(s)>c$: then $s>a$, and by continuity $f>c$ on some $(s-\delta,s]$. Then no point of $S$ lies in $(s-\delta,s]$, so $s-\delta$ is an upper bound of $S$, contradicting $s=\sup S$.
Hence $f(s)=c$.
:::

Equivalently, a continuous image of a connected set is connected, and the connected subsets of $\R$ are the intervals (topology module). All the hypotheses matter: $f(x)=x$ on $(0,1)$ has no maximum, $1/x$ on $(0,1]$ is unbounded, and on $[0,1]\cup[2,3]$ a continuous function can jump over values.

::: corollary
Every continuous $f:[0,1]\to[0,1]$ has a fixed point. Every polynomial of odd degree has a real root.
:::

::: proof
Apply the intermediate value theorem to $g(x)=f(x)-x$, which satisfies $g(0)\ge0\ge g(1)$. For the second claim, $p(x)\to\pm\infty$ with opposite signs as $x\to\pm\infty$.
:::

## Uniform continuity

::: definition
$f:D\to\R$ is **uniformly continuous** if for every $\eps>0$ there is $\delta>0$ such that $|f(x)-f(y)|<\eps$ for **all** $x,y\in D$ with $|x-y|<\delta$.
:::

The difference from continuity is a single swap of quantifiers: $\delta$ may depend on $\eps$, but not on the point. In the language of the figure, $f$ is uniformly continuous if and only if $\inf_{x_0}\delta_{\max}(\eps,x_0)>0$ for every $\eps$, i.e. the lower profile stays away from $0$.

::: theorem Heine–Cantor
A continuous function on a compact set is uniformly continuous.
:::

::: proof
Suppose not. Then for some $\eps>0$ there are $x_n,y_n\in K$ with $|x_n-y_n|<\frac1n$ but $|f(x_n)-f(y_n)|\ge\eps$. Pass to a subsequence with $x_{n_k}\to x\in K$. Then also $y_{n_k}\to x$, and continuity gives $f(x_{n_k})-f(y_{n_k})\to f(x)-f(x)=0$, a contradiction.
:::

::: example
1. $1/x$ on $(0,2]$ is continuous but not uniformly continuous: $\delta_{\max}(\eps,x_0)=\frac{\eps x_0^2}{1+\eps x_0}\to0$ as $x_0\to0$. The domain is not compact.
2. $x^2$ on $\R$ is not uniformly continuous ($x_n=n$, $y_n=n+\frac1n$), but it is on every $[-R,R]$.
3. A **Lipschitz** function ($|f(x)-f(y)|\le K|x-y|$) is uniformly continuous with $\delta=\eps/K$. The converse fails: $\sqrt x$ on $[0,4]$ is uniformly continuous ($\delta\ge\eps^2$), but $\frac{\sqrt x-\sqrt0}{x-0}\to\infty$.
:::

## Kinds of discontinuity

At a point of discontinuity, $f$ may have a **removable** discontinuity (the limit exists but differs from $f(x_0)$), a **jump** (both one-sided limits exist and differ), or an **essential** discontinuity (some one-sided limit does not exist, as for $\sin(1/x)$ at $0$).

::: theorem Monotone functions
A monotone $f:(a,b)\to\R$ has only jump discontinuities, and at most countably many of them.
:::

::: proof
Say $f$ is increasing. By the approximation property, $f(x^-)=\sup_{t<x}f(t)$ and $f(x^+)=\inf_{t>x}f(t)$ exist, and $f(x^-)\le f(x)\le f(x^+)$. So $f$ is discontinuous at $x$ exactly when $f(x^-)<f(x^+)$, a jump. For $x<y$, $f(x^+)\le f(y^-)$, so the open intervals $(f(x^-),f(x^+))$ are pairwise disjoint. Choosing a rational in each gives an injection from the set of discontinuities into $\Q$.
:::

::: definition Thomae's function
$T(x)=\frac1q$ if $x=\frac pq$ in lowest terms with $q\ge1$, and $T(x)=0$ if $x$ is irrational.
:::

::: theorem
$T$ is discontinuous at every rational point and continuous at every irrational point.
:::

::: proof
At $x_0=\frac pq$, $T(x_0)=\frac1q>0$, but there are irrationals arbitrarily close to $x_0$ where $T=0$. Now let $x_0$ be irrational and $\eps>0$. Only finitely many points of $[x_0-1,x_0+1]$ satisfy $T\ge\eps$: they are fractions with $q\le1/\eps$, and for each such $q$ there are at most $2q+1$ of them. None of them equals $x_0$, so their minimum distance $\delta$ to $x_0$ is positive. Then $|T(x)-T(x_0)|=T(x)<\eps$ whenever $|x-x_0|<\delta$.
:::

<ThomaeFigure />

The reverse is impossible, and the reason is a theorem about the structure of $\R$ itself.

::: theorem Baire category theorem
$\R$ is not a countable union of closed sets with empty interior.
:::

::: proof
Let $F_1,F_2,\dots$ be closed with empty interior. Any open interval contains a closed subinterval missing $F_1$: the interval is not contained in $F_1$, and the complement of $F_1$ is open. Choose such an $I_1$, then a closed $I_2\subseteq I_1$ missing $F_2$, and so on. By the nested interval property some $x$ lies in every $I_n$, and so in no $F_n$.
:::

::: corollary
No function $f:\R\to\R$ is continuous at exactly the rational points.
:::

::: proof
Let $\omega_f(x)=\lim_{\delta\to0}\sup\{|f(y)-f(z)|:y,z\in(x-\delta,x+\delta)\}$ be the oscillation of $f$ at $x$. Then $f$ is continuous at $x$ if and only if $\omega_f(x)=0$, and each set $U_n=\{\omega_f<\frac1n\}$ is open. So the set of continuity points is $\bigcap_nU_n$. If this were $\Q$, each $U_n$ would be open and dense, so $\R\setminus U_n$ would be closed with empty interior. Then $\R=\bigcup_n(\R\setminus U_n)\cup\bigcup_{q\in\Q}\{q\}$ would be a countable union of closed sets with empty interior, contradicting Baire.
:::

## Exercises

::: exercise
Show that $f$ is uniformly continuous on a bounded open interval $(a,b)$ if and only if it extends to a continuous function on $[a,b]$.
:::

::: solution
If $f$ is uniformly continuous and $x_n\to a$, then $(f(x_n))$ is Cauchy (pair the terms using the uniform $\delta$), so it has a limit. That limit is independent of the sequence (interleave two sequences), and defining $f(a)$ to be it gives a continuous extension. The same holds at $b$. Conversely, a continuous extension to $[a,b]$ is uniformly continuous by Heine–Cantor.
:::

::: exercise
Show that a continuous injective function on an interval is strictly monotone.
:::

::: solution
If not, there are $x<y<z$ with $f(y)$ not between $f(x)$ and $f(z)$. Say $f(y)>\max(f(x),f(z))$. A value $c$ slightly below $f(y)$ but above $\max(f(x),f(z))$ is attained on $(x,y)$ and also on $(y,z)$, by the intermediate value theorem. This contradicts injectivity.
:::

::: exercise
Where is the Dirichlet function $\mathbf 1_\Q$ continuous? And $x\,\mathbf 1_\Q(x)$?
:::

::: solution
$\mathbf 1_\Q$ is continuous nowhere: every interval contains rationals (value $1$) and irrationals (value $0$). $x\mathbf 1_\Q(x)$ is continuous exactly at $0$, since $|x\mathbf 1_\Q(x)|\le|x|$, while at $x_0\ne0$ the values along rationals and along irrationals tend to $x_0$ and $0$ respectively.
:::

::: exercise
Using the figure, estimate $\inf_{x_0}\delta_{\max}(\eps,x_0)$ for $\sqrt x$ on $[0,4]$ and $\eps=0.1$, then prove that it equals $\eps^2$.
:::

::: solution
At $x_0=0$, $|\sqrt x-0|<\eps$ exactly when $x<\eps^2$, so $\delta_{\max}=\eps^2$. Elsewhere, the exact formula is $\min(2\eps\sqrt{x_0}-\eps^2,\ 2\eps\sqrt{x_0}+\eps^2)$ when $\sqrt{x_0}\ge\eps$, and at least $\eps^2$ otherwise. The left-hand constraint $2\eps\sqrt{x_0}-\eps^2\ge\eps^2$ holds because $\sqrt{x_0}\ge\eps$. So the infimum is $\eps^2$, attained at $x_0=0$.
:::
