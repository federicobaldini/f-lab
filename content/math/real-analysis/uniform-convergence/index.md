<script setup>
import UniformFigure from './components/UniformFigure.vue'
</script>

Many functions in analysis are defined as limits of simpler ones: power series, Fourier series, the Takagi function, the solutions of differential equations. Whether the limit inherits continuity, integrals and derivatives from the approximants depends on **how** the limit is taken. Convergence at each point separately is too weak to preserve any of them. **Uniform convergence**, convergence of the whole graph at once, preserves continuity and integrals, and with an extra hypothesis derivatives as well. This module proves these exchange theorems, gives the counterexamples that make every hypothesis necessary, and supplies the tools (the M-test and Dini's theorem) used in practice.

## Pointwise and uniform convergence

::: definition
Let $f_n,f:D\to\R$. $f_n\to f$ **pointwise** if $f_n(x)\to f(x)$ for every $x\in D$. $f_n\to f$ **uniformly** if
$$
\|f_n-f\|_\infty:=\sup_{x\in D}|f_n(x)-f(x)|\longrightarrow0 .
$$
:::

In quantifiers, pointwise convergence says $\forall x\,\forall\eps\,\exists N$, while uniform convergence says $\forall\eps\,\exists N\,\forall x$: one $N$ must serve every point. This is the same swap that separates continuity from uniform continuity.

::: proposition Uniform Cauchy criterion
$(f_n)$ converges uniformly on $D$ if and only if for every $\eps>0$ there is $N$ with $\|f_n-f_m\|_\infty<\eps$ for all $m,n\ge N$.
:::

::: proof
Necessity follows from the triangle inequality. For sufficiency, each $(f_n(x))$ is a Cauchy sequence of reals, so it converges to some $f(x)$. Letting $m\to\infty$ in $|f_n(x)-f_m(x)|<\eps$ gives $|f_n(x)-f(x)|\le\eps$ for all $x$ and all $n\ge N$.
:::

<UniformFigure />

## What uniform limits preserve

::: theorem Continuity
If each $f_n$ is continuous at $x_0$ and $f_n\to f$ uniformly, then $f$ is continuous at $x_0$.
:::

::: proof
Choose $n$ with $\|f_n-f\|_\infty<\eps/3$, then $\delta$ with $|f_n(x)-f_n(x_0)|<\eps/3$ for $|x-x_0|<\delta$. Then
$$
|f(x)-f(x_0)|\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|+|f_n(x_0)-f(x_0)|<\eps .
$$
:::

So the pointwise limit of $x^n$ on $[0,1]$, which jumps at $1$, proves that this convergence is not uniform. The figure shows it: $\|x^n-f\|_\infty=1$ for every $n$.

::: theorem Integrals
If each $f_n$ is integrable on $[a,b]$ and $f_n\to f$ uniformly, then $f$ is integrable and $\int_a^bf_n\to\int_a^bf$.
:::

::: proof
Let $\eps_n=\|f_n-f\|_\infty$. For any partition, $U(f,P)\le U(f_n,P)+\eps_n(b-a)$ and $L(f,P)\ge L(f_n,P)-\eps_n(b-a)$. Choose $n$ with $\eps_n(b-a)<\eps/3$, then $P$ with $U(f_n,P)-L(f_n,P)<\eps/3$. This gives $U(f,P)-L(f,P)<\eps$, so $f$ is integrable. Finally, $\big|\int f_n-\int f\big|\le(b-a)\eps_n\to0$.
:::

The moving bump $f_n(x)=nxe^{-nx^2}$ shows what goes wrong without uniformity. It tends to $0$ at every point, but $\int_0^2f_n=\frac12(1-e^{-4n})\to\frac12$, and $\|f_n\|_\infty=\sqrt{n/2}\,e^{-1/2}\to\infty$.

::: theorem Derivatives
Let $f_n$ be differentiable on $[a,b]$. Suppose that $(f_n')$ converges uniformly to some $g$, and that $(f_n(x_0))$ converges for some $x_0\in[a,b]$. Then $f_n$ converges uniformly to a differentiable $f$, and $f'=g$.
:::

::: proof
Apply the mean value theorem to $f_n-f_m$:
$$
|(f_n-f_m)(x)-(f_n-f_m)(t)|\le\|f_n'-f_m'\|_\infty\,|x-t| .
$$
With $t=x_0$, this and the convergence of $f_n(x_0)$ show that $(f_n)$ is uniformly Cauchy, so $f_n\to f$ uniformly. Fix $x$ and let $\phi_n(t)=\frac{f_n(t)-f_n(x)}{t-x}$ and $\phi(t)=\frac{f(t)-f(x)}{t-x}$ for $t\ne x$. The displayed inequality (divided by $|t-x|$) says that $(\phi_n)$ is uniformly Cauchy, so $\phi_n\to\phi$ uniformly. Each $\phi_n(t)\to f_n'(x)$ as $t\to x$. Exchanging the two limits, which is justified by uniformity exactly as in the continuity theorem, gives $\lim_{t\to x}\phi(t)=\lim_nf_n'(x)=g(x)$.
:::

The hypothesis is on the derivatives, and it cannot be moved to the functions. $\frac{\sin nx}n\to0$ uniformly, but the derivatives $\cos nx$ do not converge: at $x=\pi$ they alternate between $\pm1$.

## Series of functions

::: theorem Weierstrass M-test
If $|u_k(x)|\le M_k$ for all $x\in D$ and $\sum M_k<\infty$, then $\sum u_k$ converges absolutely and uniformly on $D$.
:::

::: proof
$\big|\sum_{k=n+1}^mu_k(x)\big|\le\sum_{k=n+1}^mM_k$, which is small for large $n$ independently of $x$. Apply the uniform Cauchy criterion.
:::

::: corollary Power series
If $\sum c_kx^k$ has radius of convergence $R=1/\limsup|c_k|^{1/k}$, it converges uniformly on $[-r,r]$ for every $r<R$. Its sum is continuous on $(-R,R)$, and it may be differentiated and integrated term by term there.
:::

::: proof
Choose $r<s<R$. By the root test, $|c_k|s^k\le1$ for large $k$, so $|c_kx^k|\le(r/s)^k$ on $[-r,r]$, and the M-test applies. The differentiated series $\sum kc_kx^{k-1}$ has the same radius, because $k^{1/k}\to1$. So the derivative theorem applies on every $[-r,r]$.
:::

This justifies the term-by-term differentiations used in the Series and Taylor modules. It also proves that Takagi's function is continuous: $\sum2^{-m}\operatorname{dist}(2^mx,\Z)$ is dominated by $\sum2^{-m-1}$.

::: theorem Dini
Let $K$ be compact and let $f_n,f:K\to\R$ be continuous, with $f_n\to f$ pointwise and $f_n(x)$ decreasing in $n$ for each $x$. Then $f_n\to f$ uniformly.
:::

::: proof
Let $g_n=f_n-f\ge0$, which is continuous and decreasing in $n$. Given $\eps$, the sets $U_n=\{x:g_n(x)<\eps\}$ are open, increase with $n$, and cover $K$, since $g_n(x)\to0$. By compactness, $K=U_N$ for some $N$. Then $0\le g_n<\eps$ on $K$ for every $n\ge N$.
:::

All the hypotheses matter: $x^n$ on $[0,1]$ decreases pointwise, but its limit is not continuous; on $[0,1)$ the limit is continuous, but the domain is not compact.

## Exercises

::: exercise
Does $f_n(x)=\frac{x}{1+nx^2}$ converge uniformly on $\R$? Do the derivatives converge?
:::

::: solution
$|f_n(x)|\le\frac{1}{2\sqrt n}$ (maximum at $x=1/\sqrt n$, by AM–GM), so $f_n\to0$ uniformly. But $f_n'(0)=1$ for every $n$, while $f'\equiv0$: the derivatives converge pointwise to a function that is $1$ at $0$ and $0$ elsewhere, not to $f'$.
:::

::: exercise
Show that $\sum_{k\ge1}\frac{\sin kx}{k^2}$ is continuous on $\R$, and that $\sum_k\frac{x^k}{k^2}$ is continuous on $[-1,1]$.
:::

::: solution
Both are dominated by $\sum\frac1{k^2}$, so the M-test gives uniform convergence of continuous partial sums.
:::

::: exercise
Find $\lim_n\int_0^1\frac{nx}{1+n^2x^2}\,\d x$ and decide whether the convergence of the integrand is uniform.
:::

::: solution
The integral is $\frac{\log(1+n^2)}{2n}\to0$, and the integrand tends to $0$ pointwise. But its maximum, at $x=1/n$, is $\frac12$ for every $n$, so the convergence is not uniform. The integrals converge anyway: uniform convergence is sufficient, not necessary.
:::

::: exercise
Use the figure's last preset to explain why $\int_{-3}^3e^x\,\d x=\sum_k\int_{-3}^3\frac{x^k}{k!}\,\d x$, and check the readout numerically.
:::

::: solution
The partial sums converge uniformly on $[-3,3]$, with $\|\cdot\|_\infty$ error $e^3-\sum_{k\le n}\frac{3^k}{k!}\to0$, so the integral theorem applies. The readout's $\int f_n$ approaches $e^3-e^{-3}\approx20.0357$.
:::
