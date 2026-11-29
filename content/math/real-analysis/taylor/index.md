<script setup>
import TaylorExplorer from './components/TaylorExplorer.vue'
</script>

The derivative gives the best *linear* approximation of a function. Taylor's theorem continues this to every degree: **the polynomial that matches $n$ derivatives at a point approximates the function with an error that is controlled by the $(n+1)$-st derivative.** This module proves the theorem in its three classical forms and turns it into error bounds that can actually be used. It then confronts a fact that complex analysis explains and real analysis cannot: a function can be infinitely differentiable without being equal to its Taylor series.

## Taylor polynomials

::: definition
If $f$ is $n$ times differentiable at $a$, its **Taylor polynomial** of degree $n$ at $a$ is
$$
P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k,
$$
the unique polynomial of degree at most $n$ with $P_n^{(k)}(a)=f^{(k)}(a)$ for $k=0,\dots,n$. The **remainder** is $R_n=f-P_n$.
:::

::: theorem Taylor, Peano form
If $f^{(n)}(a)$ exists, then $R_n(x)=o\big((x-a)^n\big)$ as $x\to a$.
:::

::: proof
For $n=1$ this is the definition of the derivative. For $n\ge2$, $f^{(n-1)}$ exists near $a$, and $R_n^{(k)}(a)=0$ for $k\le n$. Apply L'Hôpital's rule $n-1$ times to $R_n(x)/(x-a)^n$. The denominators' derivatives $\frac{n!}{(n-k)!}(x-a)^{n-k}$ do not vanish for $x\ne a$. This reduces the limit to
$$
\lim_{x\to a}\frac{R_n^{(n-1)}(x)}{n!\,(x-a)}=\frac1{n!}\lim_{x\to a}\frac{R_n^{(n-1)}(x)-R_n^{(n-1)}(a)}{x-a}=\frac{R_n^{(n)}(a)}{n!}=0 .
$$
:::

The Peano form is qualitative: it says how fast the error vanishes, but gives no number. For numbers we need more derivatives on an interval.

::: theorem Taylor, Lagrange form
If $f^{(n)}$ is continuous on the closed interval between $a$ and $x$, and $f^{(n+1)}$ exists in its interior, then
$$
R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}\qquad\text{for some }\xi\text{ strictly between }a\text{ and }x .
$$
:::

::: proof
Fix $x$ and, for $t$ between $a$ and $x$, let $F(t)=f(x)-\sum_{k\le n}\frac{f^{(k)}(t)}{k!}(x-t)^k$ and $G(t)=(x-t)^{n+1}$. Then $F(x)=G(x)=0$, $F(a)=R_n(x)$ and $G(a)=(x-a)^{n+1}$. Differentiating, the sum telescopes:
$$
F'(t)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n,\qquad G'(t)=-(n+1)(x-t)^n .
$$
Cauchy's mean value theorem on the interval between $a$ and $x$ gives $\frac{F(a)-F(x)}{G(a)-G(x)}=\frac{F'(\xi)}{G'(\xi)}=\frac{f^{(n+1)}(\xi)}{(n+1)!}$, which is the claim.
:::

::: remark Integral form
If $f^{(n+1)}$ is continuous, then also $R_n(x)=\frac1{n!}\int_a^x f^{(n+1)}(t)(x-t)^n\,\d t$. This form, proved in the Riemann integral module by repeated integration by parts, is sharper than Lagrange's when the sign of the integrand varies.
:::

<TaylorExplorer />

## Error bounds in practice

The Lagrange form becomes a bound once $|f^{(n+1)}|$ is bounded between $a$ and $x$: $|R_n(x)|\le\frac{M_{n+1}}{(n+1)!}|x-a|^{n+1}$.

::: example
1. $e^x$ at $a=0$: $|f^{(n+1)}(\xi)|=e^\xi\le e^{\max(x,0)}$, so $|R_n(x)|\le e^{\max(x,0)}\frac{|x|^{n+1}}{(n+1)!}\to0$ for **every** $x$, because $\frac{|x|^n}{n!}\to0$ (the ratio of consecutive terms tends to $0$). Hence $e^x=\sum_k\frac{x^k}{k!}$ on all of $\R$. In particular $e=\sum_k\frac1{k!}$, and $0<e-\sum_{k\le n}\frac1{k!}<\frac{3}{(n+1)!}$.
2. $\sin$ and $\cos$: all derivatives are bounded by $1$, so the series converge to the functions everywhere. At $x=10$ convergence is slow to start: the error is still above $3$ for $n=21$ and drops below $0.1$ only at $n=25$. The bound $\frac{|x|^{n+1}}{(n+1)!}$ first grows, then collapses.
3. $\log(1+x)$, $0\le x\le1$: $|f^{(n+1)}(\xi)|=\frac{n!}{(1+\xi)^{n+1}}\le n!$, so $|R_n(x)|\le\frac{x^{n+1}}{n+1}$. At $x=1$:
$$
1-\tfrac12+\tfrac13-\tfrac14+\cdots=\log2,
$$
the value announced in the Series module, with error at most $\frac1{n+1}$.
:::

## Taylor series and analyticity

::: definition
A $C^\infty$ function $f$ is **(real) analytic** at $a$ if its Taylor series $\sum\frac{f^{(k)}(a)}{k!}(x-a)^k$ converges to $f(x)$ for all $x$ in some neighbourhood of $a$.
:::

There are two ways for a smooth function to fail to be analytic. Its Taylor series might have a small radius of convergence, or it might converge to the wrong function. Real analysis sees both. Only complex analysis explains them.

::: example The radius is decided off the real line
$\frac1{1+x^2}=\sum_k(-1)^kx^{2k}$ for $|x|<1$, and the series diverges for $|x|>1$ because its terms do not tend to $0$. Yet the function is smooth and bounded on all of $\R$. Nothing happens at $x=\pm1$. The obstruction is the pair of complex poles $\pm i$, at distance $1$ from the origin. By the Cauchy–Hadamard formula and the Cauchy integral formula (power series and Cauchy integral formula modules), the radius of convergence at $a$ is the distance from $a$ to the nearest complex singularity.
:::

::: theorem A smooth, non-analytic function
Let $f(x)=e^{-1/x^2}$ for $x\ne0$ and $f(0)=0$. Then $f\in C^\infty(\R)$ and $f^{(n)}(0)=0$ for every $n$. So its Taylor series at $0$ is identically $0$, which converges everywhere but agrees with $f$ only at $x=0$.
:::

::: proof
By induction, for $x\ne0$, $f^{(n)}(x)=p_n(1/x)\,e^{-1/x^2}$ for some polynomial $p_n$: differentiate and use $\frac{\d}{\d x}e^{-1/x^2}=\frac2{x^3}e^{-1/x^2}$. For every $k$, $t^ke^{-t^2}\to0$ as $|t|\to\infty$, because $e^{t^2}\ge\frac{t^{2m}}{m!}$ for every $m$. Hence $\frac{f^{(n)}(h)-0}{h}=\frac1h\,p_n(1/h)\,e^{-1/h^2}\to0$. So, inductively, $f^{(n+1)}(0)$ exists and equals $0$. Continuity of each $f^{(n)}$ at $0$ follows the same way.
:::

::: intuition Why ℂ explains it
Along the imaginary axis, $e^{-1/z^2}$ at $z=iy$ equals $e^{1/y^2}\to\infty$. So $f$ has no complex-differentiable extension near $0$: the origin is an *essential singularity* (compare $e^{1/z}$ in the phase-portrait module). Real smoothness cannot see this, because it only looks along one line.
:::

::: theorem Borel's lemma
For every sequence $(c_n)$ of real numbers there is $f\in C^\infty(\R)$ with $f^{(n)}(0)=c_n$ for all $n$.
:::

So the Taylor series of a smooth function can be any formal power series at all, including ones with radius of convergence $0$, such as $\sum n!\,x^n$. The proof glues the monomials $\frac{c_n}{n!}x^n$ together with smooth cut-off functions built from $e^{-1/x^2}$, choosing the supports small enough that the series converges in every $C^k$ norm.

## Exercises

::: exercise The irrationality of e
Suppose $e=p/q$ with $q\ge2$. Show that $q!\big(e-\sum_{k\le q}\frac1{k!}\big)$ is an integer strictly between $0$ and $1$.
:::

::: solution
It is an integer, since $q!e=p\,(q-1)!$ and every $\frac{q!}{k!}$ with $k\le q$ is an integer. By the series for $e$, it equals $\sum_{k>q}\frac{q!}{k!}=\frac1{q+1}+\frac1{(q+1)(q+2)}+\cdots$. This is positive and less than $\sum_{j\ge1}(q+1)^{-j}=\frac1q<1$.
:::

::: exercise
How large must $n$ be so that $\sum_{k\le n}\frac1{k!}$ approximates $e$ to within $10^{-10}$?
:::

::: solution
The tail is $\sum_{k>n}\frac1{k!}<\frac1{(n+1)!}\cdot\frac{n+2}{n+1}$. We need $(n+1)!\gtrsim10^{10}$: $13!\approx6.2\cdot10^9$ is not enough, and $14!\approx8.7\cdot10^{10}$ is. So $n=13$ terms after $k=0$ suffice.
:::

::: exercise
Show that $x-\frac{x^3}6\le\sin x\le x$ for $x\ge0$.
:::

::: solution
With Lagrange at $a=0$: $\sin x=x-\frac{\cos\xi}{6}x^3\ge x-\frac{x^3}{6}$, and $\sin x=x-\frac{\sin\eta}{2}x^2$ with $\eta\in(0,x)$. The second gives $\sin x\le x$ for $0\le x\le\pi$, and for $x>\pi$, $\sin x\le1<x$.
:::

::: exercise
In the figure, select $\log(1+x)$ and take $x=-0.8$. Check that the Taylor polynomials do converge to $\log(0.2)$ although the Lagrange bound explodes. Prove convergence on $(-1,0)$ directly.
:::

::: solution
For $-1<x<0$, the series $-\sum_k\frac{|x|^k}{k}$ is dominated by the geometric series, and it equals $\log(1+x)$ because both sides have derivative $\frac1{1+x}$ (differentiate the series term by term, justified in the uniform convergence module) and both vanish at $0$. The Lagrange form is simply too crude there: $\xi$ might lie near $x$, where $(1+\xi)^{-(n+1)}$ is huge.
:::
