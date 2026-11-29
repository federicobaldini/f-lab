<script setup>
import BernsteinFigure from './components/BernsteinFigure.vue'
</script>

Polynomials are the simplest functions there are: finitely many coefficients, computable with additions and multiplications alone. Continuous functions can be wild, as the nowhere differentiable functions of the differentiation module show. Yet **every continuous function on a closed interval is a uniform limit of polynomials.** This module proves the theorem constructively, with explicit polynomials and an explicit error bound, using an argument that comes from probability. It then places the result in its general setting, the Stone–Weierstrass theorem.

## The theorem

::: theorem Weierstrass approximation theorem
For every continuous $f:[a,b]\to\R$ and every $\eps>0$ there is a polynomial $p$ with $\|f-p\|_\infty<\eps$.
:::

An affine change of variable reduces the theorem to $[0,1]$. Weierstrass's original proof convolved $f$ with a Gaussian kernel. The proof below, due to S. N. Bernstein, writes the approximating polynomials down explicitly.

## Bernstein polynomials

::: definition
The **Bernstein polynomial** of degree $n$ of $f:[0,1]\to\R$ is
$$
B_nf(x)=\sum_{k=0}^nf\!\left(\tfrac kn\right)b_{n,k}(x),\qquad b_{n,k}(x)=\binom nkx^k(1-x)^{n-k}.
$$
:::

::: intuition A weighted average of samples
For fixed $x$, the weights $b_{n,k}(x)$ are the probabilities that a coin with heads-probability $x$ shows $k$ heads in $n$ tosses. So $B_nf(x)=\mathbb E\big[f(S_n/n)\big]$, where $S_n$ is the number of heads. By the law of large numbers, $S_n/n$ concentrates at $x$. Hence $B_nf(x)$ should approach $f(x)$, uniformly in $x$ if $f$ is uniformly continuous. The proof makes this precise without any probability theory.
:::

::: lemma Moments
$\sum_kb_{n,k}(x)=1$, $\sum_k\frac kn\,b_{n,k}(x)=x$, and $\sum_k\big(\frac kn-x\big)^2b_{n,k}(x)=\frac{x(1-x)}n\le\frac1{4n}$.
:::

::: proof
The first identity is the binomial theorem applied to $(x+(1-x))^n$. Differentiating $\sum_k\binom nkx^ky^{n-k}=(x+y)^n$ with respect to $x$, multiplying by $x$ and setting $y=1-x$ gives $\sum_kk\,b_{n,k}=nx$. Doing this twice gives $\sum_kk(k-1)b_{n,k}=n(n-1)x^2$. Expanding $\big(\frac kn-x\big)^2$ and combining the three sums yields $x^2+\frac{x-x^2}{n}-2x^2+x^2=\frac{x(1-x)}n$.
:::

::: theorem Bernstein, with an error bound
Let $f$ be continuous on $[0,1]$ with modulus of continuity $\omega(\delta)=\sup_{|x-y|\le\delta}|f(x)-f(y)|$. For every $n$ and every $\delta>0$,
$$
\|B_nf-f\|_\infty\le\omega(\delta)+\frac{\|f\|_\infty}{2n\delta^2}.
$$
In particular $B_nf\to f$ uniformly. For Lipschitz $f$ (constant $L$), taking $\delta=n^{-1/3}$ gives $\|B_nf-f\|_\infty\le\big(L+\tfrac12\|f\|_\infty\big)n^{-1/3}$.
:::

::: proof
By the first identity,
$$
|B_nf(x)-f(x)|=\Big|\sum_k\big(f(\tfrac kn)-f(x)\big)b_{n,k}(x)\Big|\le\sum_{|k/n-x|<\delta}\omega(\delta)\,b_{n,k}+\sum_{|k/n-x|\ge\delta}2\|f\|_\infty\,b_{n,k}.
$$
The first sum is at most $\omega(\delta)$. In the second, $1\le\frac{(k/n-x)^2}{\delta^2}$, so by the third identity it is at most $\frac{2\|f\|_\infty}{\delta^2}\cdot\frac1{4n}$. The bound is uniform in $x$. Since $f$ is uniformly continuous (Heine–Cantor), $\omega(\delta)\to0$ as $\delta\to0$. Given $\eps$, choose $\delta$ with $\omega(\delta)<\eps/2$, then $n$ large.
:::

::: proposition Smooth functions converge faster
If $f\in C^2[0,1]$, then $\|B_nf-f\|_\infty\le\frac{\|f''\|_\infty}{8n}$.
:::

::: proof
By Taylor's theorem, $f(\frac kn)=f(x)+f'(x)(\frac kn-x)+\frac12f''(\xi_k)(\frac kn-x)^2$. Multiply by $b_{n,k}$ and sum: the constant term reproduces $f(x)$, the linear term vanishes by the second identity, and the quadratic term is at most $\frac12\|f''\|_\infty\frac{x(1-x)}n\le\frac{\|f''\|_\infty}{8n}$.
:::

<BernsteinFigure />

The figure shows that the bound is valid but pessimistic: for $|x-\tfrac12|$ the true error decays like $n^{-1/2}$, not $n^{-1/3}$. It also shows that the theorem does not care about smoothness: Takagi's nowhere differentiable function is approximated as well. And it shows the practical drawback. Even for $e^x$ the error is only $O(1/n)$, far slower than the geometric convergence of Chebyshev interpolation for analytic functions (Trefethen, *ATAP*, Ch. 8). Bernstein polynomials prove the theorem but are not how one approximates in practice.

## Consequences

::: corollary Moments determine a continuous function
If $f\in C[0,1]$ and $\int_0^1f(x)x^n\,\d x=0$ for every $n\ge0$, then $f\equiv0$.
:::

::: proof
By linearity $\int fp=0$ for every polynomial $p$. Choose polynomials $p_n\to f$ uniformly. Then $\int f^2=\lim\int fp_n=0$, so $f\equiv0$ by continuity.
:::

::: corollary
$C[0,1]$ with the sup norm is separable: polynomials with rational coefficients form a countable dense set.
:::

::: example Not on unbounded intervals
On $\R$ the theorem fails. If polynomials $p_n$ converged uniformly on $\R$ to some $f$, then for large $m,n$ the difference $p_n-p_m$ would be a *bounded* polynomial, hence constant. So $f$ would itself be a polynomial. Thus $\sin x$ and $e^x$ are not uniform limits of polynomials on $\R$.
:::

## The general setting

::: theorem Stone–Weierstrass
Let $K$ be a compact Hausdorff space and $\mathcal A\subseteq C(K,\R)$ a subalgebra that contains the constants and separates points (for $x\ne y$ some $g\in\mathcal A$ has $g(x)\ne g(y)$). Then $\mathcal A$ is dense in $C(K,\R)$ for the sup norm.
:::

Polynomials on $[a,b]$ are the case $\mathcal A=\R[x]$. Taking $K$ to be the circle, the trigonometric polynomials $\sum_{|k|\le N}(a_k\cos kx+b_k\sin kx)$ are dense in the continuous $2\pi$-periodic functions. This does *not* mean that the Fourier series of a continuous function converges uniformly; in general it does not. Polynomials in several variables are dense in $C(K)$ for compact $K\subseteq\R^d$.

::: remark Best approximation
Among polynomials of degree at most $n$ there is a unique $p^*$ minimising $\|f-p\|_\infty$ on $[a,b]$. It is characterised by **equioscillation**: $f-p^*$ attains its maximum absolute value with alternating signs at at least $n+2$ points. The Bernstein polynomials are far from best. Their merit is the explicit construction and the positivity of the weights.
:::

## Exercises

::: exercise
Compute $B_n(x^2)$ and show directly that $B_n(x^2)\to x^2$ uniformly.
:::

::: solution
By the moment identities, $B_n(x^2)=\sum\frac{k^2}{n^2}b_{n,k}=\frac{x(1-x)}n+x^2$. So $\|B_n(x^2)-x^2\|_\infty=\frac1{4n}$. This agrees with the $C^2$ bound $\frac{\|f''\|}{8n}=\frac2{8n}$, with equality.
:::

::: exercise
Show that if $f$ is increasing then so is $B_nf$.
:::

::: solution
Differentiating term by term and regrouping gives $(B_nf)'(x)=n\sum_{k=0}^{n-1}\big(f(\tfrac{k+1}n)-f(\tfrac kn)\big)b_{n-1,k}(x)$. Each difference is $\ge0$ and each weight is $\ge0$.
:::

::: exercise
Using the figure's "your function", build a function with a sharp spike. Where is the Bernstein error largest, and how does it compare with the bound?
:::

::: solution
The error concentrates at the corners, where $f$ is not differentiable, and is largest at the sharpest one. The orange bound uses the steepest slope as Lipschitz constant, so it grows with the spike. It stays above the measured error, but by a widening margin.
:::

::: exercise
Prove that $|x|$ on $[-1,1]$ is a uniform limit of polynomials without using the theorem: approximate $\sqrt t$ on $[0,1]$ by the iteration $p_0=0$, $p_{k+1}(t)=p_k(t)+\frac12\big(t-p_k(t)^2\big)$, and substitute $t=x^2$.
:::

::: solution
By induction, $0\le p_k(t)\le\sqrt t$ and $p_k$ increases in $k$. So $p_k$ converges pointwise to the fixed point of the iteration, which is $\sqrt t$. Each $p_k$ is a polynomial, and by Dini's theorem (continuous, monotone, continuous limit, compact domain) the convergence is uniform. Then $p_k(x^2)\to|x|$ uniformly on $[-1,1]$.
:::
