<script setup>
import DarbouxFigure from './components/DarbouxFigure.vue'
</script>

The area under a graph is squeezed between two staircases: one built on the highest value over each piece of a partition, one on the lowest. **A function is integrable when the two staircases can be made to agree as closely as we like.** This module develops the Riemann integral in Darboux's formulation, proves that continuous and monotone functions are integrable, and tests the definition against Thomae's function, the indicator of the Cantor set and the Dirichlet function. It ends with both halves of the fundamental theorem of calculus, under hypotheses as weak as the proofs allow, and with the integral test promised in the Series module.

## Darboux sums

::: definition
Let $f:[a,b]\to\R$ be bounded. A **partition** $P$ is a finite set $a=x_0<x_1<\cdots<x_n=b$. With $M_k=\sup_{[x_{k-1},x_k]}f$ and $m_k=\inf_{[x_{k-1},x_k]}f$, the **upper** and **lower Darboux sums** are
$$
U(f,P)=\sum_{k=1}^nM_k(x_k-x_{k-1}),\qquad L(f,P)=\sum_{k=1}^nm_k(x_k-x_{k-1}).
$$
:::

::: lemma
If $P\subseteq Q$ (a refinement), then $L(f,P)\le L(f,Q)\le U(f,Q)\le U(f,P)$. For any two partitions, $L(f,P_1)\le U(f,P_2)$.
:::

::: proof
Adding one point $y$ inside $[x_{k-1},x_k]$ replaces $M_k(x_k-x_{k-1})$ by $M'(y-x_{k-1})+M''(x_k-y)$, where $M',M''\le M_k$ are suprema over smaller sets. So $U$ can only decrease, and dually $L$ can only increase. Induct on the number of added points. For the second claim, compare both partitions with their common refinement $P_1\cup P_2$.
:::

::: definition Riemann integral
The **upper** and **lower integrals** are $\overline{\int}f=\inf_PU(f,P)$ and $\underline{\int}f=\sup_PL(f,P)$. By the lemma, $\underline\int f\le\overline\int f$. $f$ is **(Riemann) integrable** if they are equal, and the common value is $\int_a^bf$.
:::

::: theorem Riemann's criterion
A bounded $f$ is integrable if and only if for every $\eps>0$ there is a partition $P$ with $U(f,P)-L(f,P)<\eps$.
:::

::: proof
If such partitions exist, then $0\le\overline\int f-\underline\int f\le U(f,P)-L(f,P)<\eps$ for every $\eps$. Conversely, if $f$ is integrable, choose $P_1,P_2$ with $U(f,P_1)<\int f+\frac\eps2$ and $L(f,P_2)>\int f-\frac\eps2$, and take $P=P_1\cup P_2$.
:::

## Which functions are integrable

::: theorem
Continuous functions on $[a,b]$ are integrable. So are monotone functions.
:::

::: proof
*Continuous.* By Heine–Cantor, $f$ is uniformly continuous. Given $\eps$, choose $\delta$ with $|f(x)-f(y)|<\frac{\eps}{b-a}$ whenever $|x-y|<\delta$, and a partition with mesh less than $\delta$. Each $M_k-m_k<\frac\eps{b-a}$, since $f$ attains both on the closed piece. So $U-L<\eps$.
*Monotone.* For increasing $f$ and the uniform partition into $n$ pieces, $M_k=f(x_k)$ and $m_k=f(x_{k-1})$. The difference telescopes: $U-L=\frac{b-a}n\big(f(b)-f(a)\big)\to0$.
:::

From the criterion one also gets the familiar properties, with routine proofs: linearity, monotonicity ($f\le g\Rightarrow\int f\le\int g$), additivity over adjacent intervals, integrability of $|f|$ and of products, and $\big|\int f\big|\le\int|f|$.

Integrability tolerates a great deal of discontinuity, and the figure measures exactly how much.

<DarbouxFigure />

::: example Three test cases on [0, 1]
1. **Thomae's function** $T$ (continuity module) is integrable, with $\int_0^1T=0$. Every lower sum is $0$, because every piece contains irrationals. Given $\eps$, only finitely many points, say $K$, have $T\ge\eps/2$. Cover them by pieces of total length less than $\frac\eps2$: there $T\le1$, elsewhere $T<\frac\eps2$, so $U<\eps$.
2. **The indicator of the Cantor set** $\mathbf1_C$ is integrable with integral $0$, although it is discontinuous at every point of $C$, an uncountable set. Every lower sum is $0$, since $C$ contains no interval. On the partition into $3^d$ equal pieces, the pieces meeting $C$ are the $2^d$ intervals of $C_d$ together with at most $2\cdot2^d$ neighbours that touch $C$ only at a shared endpoint. So $U\le3\,(2/3)^d\to0$.
3. **The Dirichlet function** $\mathbf1_\Q$ is not integrable: every piece contains rationals and irrationals, so $U=1$ and $L=0$ for every partition.
:::

What separates the first two from the third is not the *number* of discontinuities but their *size*.

::: definition
$E\subseteq\R$ has **measure zero** if for every $\eps>0$ it is covered by countably many open intervals of total length less than $\eps$.
:::

Countable sets have measure zero (cover the $k$-th point by an interval of length $\eps2^{-k-1}$), and so does the Cantor set, which lies inside $C_d$ of total length $(2/3)^d$.

::: theorem Lebesgue's criterion
A bounded function on $[a,b]$ is Riemann integrable if and only if its set of discontinuities has measure zero.
:::

The proof splits the discontinuities by the size of the oscillation, as in the corollary of Baire's theorem in the continuity module, and uses the compactness of each set $\{\omega_f\ge\frac1n\}$. The criterion explains the three examples at once: Thomae's discontinuities form $\Q\cap[0,1]$, which is countable; those of $\mathbf1_C$ form $C$, which has measure zero; those of $\mathbf1_\Q$ form all of $[0,1]$.

## The fundamental theorem of calculus

::: theorem Fundamental theorem, part I
Let $f$ be integrable on $[a,b]$ and $F(x)=\int_a^xf$. Then $F$ is Lipschitz continuous. If $f$ is continuous at $c$, then $F$ is differentiable at $c$ and $F'(c)=f(c)$.
:::

::: proof
$|F(y)-F(x)|=\big|\int_x^yf\big|\le\sup|f|\cdot|y-x|$. If $f$ is continuous at $c$, then for $|t-c|<\delta$ we have $|f(t)-f(c)|<\eps$, so
$$
\left|\frac{F(c+h)-F(c)}h-f(c)\right|=\left|\frac1h\int_c^{c+h}\big(f(t)-f(c)\big)\d t\right|\le\eps\quad(0<|h|<\delta).
$$
:::

::: theorem Fundamental theorem, part II
If $F$ is differentiable on $[a,b]$ and $F'=f$ is integrable, then $\int_a^bf=F(b)-F(a)$.
:::

::: proof
For any partition, the mean value theorem gives $\xi_k\in(x_{k-1},x_k)$ with $F(x_k)-F(x_{k-1})=f(\xi_k)(x_k-x_{k-1})$. Summing, $F(b)-F(a)=\sum f(\xi_k)\Delta x_k$, which lies between $L(f,P)$ and $U(f,P)$. Since $f$ is integrable, the only number between all lower and all upper sums is $\int f$.
:::

::: remark Why the hypothesis "F′ integrable" is needed
Part II does **not** assume $F'$ continuous; this is its strength. It does assume $F'$ integrable, and this cannot be dropped: there are differentiable functions whose derivative is bounded but not Riemann integrable (Volterra's construction, built on a Cantor-like set of positive measure). Removing this hypothesis is one of the motivations for the Lebesgue integral.
:::

::: corollary Integration by parts and the integral remainder
If $u,v$ have continuous derivatives, then $\int_a^buv'=\big[uv\big]_a^b-\int_a^bu'v$. Applying this $n$ times to $f(x)-f(a)=\int_a^xf'(t)\,\d t$ gives Taylor's theorem with integral remainder, completing the Taylor module:
$$
f(x)=\sum_{k\le n}\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac1{n!}\int_a^xf^{(n+1)}(t)(x-t)^n\,\d t\qquad(f\in C^{n+1}).
$$
:::

## The integral test

::: theorem Integral test
Let $f:[1,\infty)\to[0,\infty)$ be decreasing. Then for every $N$,
$$
\int_1^{N+1}f\le\sum_{n=1}^Nf(n)\le f(1)+\int_1^Nf .
$$
So $\sum f(n)$ converges if and only if $\int_1^Rf$ stays bounded as $R\to\infty$.
:::

::: proof
$f$ is monotone, so it is integrable on every $[n,n+1]$, where $f(n+1)\le f\le f(n)$. Integrating gives $f(n+1)\le\int_n^{n+1}f\le f(n)$. Sum the right inequality over $n=1,\dots,N$ for the lower bound, and the left one over $n=1,\dots,N-1$ for the upper bound.
:::

This proves the bounds drawn in the p-series figure of the Series module. For $f(x)=1/x$ they give $\log(N+1)\le H_N\le1+\log N$.

## Exercises

::: exercise
Compute $\int_0^1x\,\d x$ directly from Darboux sums on the uniform partition.
:::

::: solution
$U=\frac1n\sum_{k=1}^n\frac kn=\frac{n+1}{2n}$ and $L=\frac{n-1}{2n}$. Both tend to $\frac12$, and $U-L=\frac1n$.
:::

::: exercise
Show that if $f\ge0$ is continuous on $[a,b]$ and $\int_a^bf=0$, then $f\equiv0$. Is continuity needed?
:::

::: solution
If $f(c)>0$, continuity gives $f>\frac{f(c)}2$ on an interval of length $\ell>0$ around $c$, so $\int f\ge\frac{f(c)}2\ell>0$. Continuity is needed: Thomae's function is $\ge0$, not identically $0$, and has integral $0$.
:::

::: exercise
Show that changing an integrable function at finitely many points changes neither its integrability nor its integral.
:::

::: solution
The difference $g$ is zero except at finitely many points, where it is bounded by some $B$. Put each such point inside a piece of length $\eps/(2kB)$, where $k$ is the number of points. Then $U(g)-L(g)<\eps$ and $|U(g)|,|L(g)|<\eps$, so $\int g=0$, and linearity finishes the proof.
:::

::: exercise Mean value theorem for integrals
If $f$ is continuous on $[a,b]$, show that $\int_a^bf=f(\xi)(b-a)$ for some $\xi$.
:::

::: solution
With $m=\min f$ and $M=\max f$, we have $m(b-a)\le\int f\le M(b-a)$. So $\frac1{b-a}\int f$ lies between two values of $f$, and the intermediate value theorem provides $\xi$.
:::
