<script setup>
import ImproperFigure from './components/ImproperFigure.vue'
import GammaFigure from './components/GammaFigure.vue'
</script>

The Riemann integral only handles bounded functions on bounded intervals. Many of the integrals that matter, such as $\int_0^\infty e^{-x^2}\d x$, $\int_0^\infty\frac{\sin x}x\d x$ and the Gamma function, have an infinite interval or an integrand that blows up. **An improper integral is a limit of proper ones**, and like a series it may converge absolutely, converge only conditionally, or diverge. This module develops the convergence tests (comparison, Dirichlet, Abel), works through $\int\frac{\sin x}{x}$ with an explicit tail bound, and builds the Gamma function from its integral.

## Definitions

::: definition
Let $f$ be Riemann integrable on every $[a,R]$. The **improper integral** $\int_a^\infty f$ **converges** if $\lim_{R\to\infty}\int_a^Rf$ exists in $\R$. Similarly, if $f$ is integrable on every $[a+\eps,b]$ but unbounded near $a$, then $\int_a^bf:=\lim_{\eps\to0^+}\int_{a+\eps}^bf$. An integral that is improper at both ends is split at an interior point, and both halves must converge. It **converges absolutely** if $\int|f|$ converges.
:::

::: proposition Cauchy criterion
$\int_a^\infty f$ converges if and only if for every $\eps>0$ there is $R_0$ with $\big|\int_R^Sf\big|<\eps$ for all $S>R\ge R_0$. In particular, absolute convergence implies convergence.
:::

::: proof
$F(R)=\int_a^Rf$ has a limit as $R\to\infty$ if and only if it satisfies the Cauchy condition along every sequence $R_n\to\infty$, which is the stated criterion. For the second claim, $\big|\int_R^Sf\big|\le\int_R^S|f|$.
:::

## Comparison and the p-integrals

::: theorem Comparison
If $0\le f\le g$ on $[a,\infty)$ and $\int_a^\infty g$ converges, so does $\int_a^\infty f$. If $f,g>0$ and $f/g\to c\in(0,\infty)$, then the two integrals converge or diverge together.
:::

::: proof
$R\mapsto\int_a^Rf$ increases and is bounded by $\int_a^\infty g$, so it converges, as for monotone sequences. The limit form follows from $\frac c2g\le f\le2cg$ for large $x$.
:::

::: example p-integrals
$\int_1^Rx^{-p}\,\d x=\frac{R^{1-p}-1}{1-p}$ for $p\ne1$, and $=\log R$ for $p=1$. Hence $\int_1^\infty x^{-p}$ converges iff $p>1$, with value $\frac1{p-1}$ and tail $\int_R^\infty x^{-p}=\frac{R^{1-p}}{p-1}$. At the other end, $\int_0^1x^{-p}$ converges iff $p<1$. The two conditions are opposite, so $\int_0^\infty x^{-p}$ diverges for every $p$.
:::

## Conditional convergence

::: theorem The integral of sin x / x
$\int_0^\infty\frac{\sin x}x\,\d x$ converges, with tail bound $\big|\int_R^\infty\frac{\sin x}x\,\d x\big|\le\frac2R$. It does **not** converge absolutely.
:::

::: proof
Near $0$ the integrand extends continuously by $1$. For $S>R>0$, integrate by parts:
$$
\int_R^S\frac{\sin x}x\,\d x=\Big[-\frac{\cos x}x\Big]_R^S-\int_R^S\frac{\cos x}{x^2}\,\d x .
$$
In absolute value this is at most $\frac1R+\frac1S+\big(\frac1R-\frac1S\big)=\frac2R$. By the Cauchy criterion the integral converges, and letting $S\to\infty$ gives the tail bound.
For absolute divergence, on $[(k-1)\pi,k\pi]$ we have $\frac{|\sin x|}x\ge\frac{|\sin x|}{k\pi}$, and $\int_{(k-1)\pi}^{k\pi}|\sin x|=2$. So $\int_0^{N\pi}\frac{|\sin x|}x\ge\frac2\pi\sum_{k\le N}\frac1k\to\infty$.
:::

The value is $\frac\pi2$. The cleanest proof integrates $e^{iz}/z$ around an indented semicircle, and is given in the residue theorem module. The figure checks the value and the tail bound numerically.

<ImproperFigure />

The integration by parts above is a special case of a general test.

::: theorem Dirichlet and Abel tests
Let $f$ be continuous on $[a,\infty)$ and $g$ continuously differentiable and monotone.

1. (Dirichlet) If $F(R)=\int_a^Rf$ is bounded and $g(x)\to0$, then $\int_a^\infty fg$ converges.
2. (Abel) If $\int_a^\infty f$ converges and $g$ is bounded, then $\int_a^\infty fg$ converges.
:::

::: proof
(1) Say $|F|\le B$ and $g\downarrow0$, so $g'\le0$. Integrating by parts, $\int_a^Rfg=F(R)g(R)-\int_a^RFg'$. The first term tends to $0$. The integrand $Fg'$ is absolutely integrable, because $\int_a^\infty|Fg'|\le B\int_a^\infty(-g')=Bg(a)$. So the integral converges.
(2) $g$ is monotone and bounded, so it has a limit $L$, and $fg=f\,(g-L)+Lf$. The second term has a convergent integral. The first falls under (1), since $F$ is bounded (its limit exists) and $g-L\to0$ monotonically.
:::

So $\int_1^\infty\frac{\sin x}{x^p}$ converges for every $p>0$, absolutely only for $p>1$. With the substitution $x=t^2$, the Fresnel integral $\int_0^\infty\sin(t^2)\,\d t=\frac12\int_0^\infty\frac{\sin x}{\sqrt x}\,\d x$ also converges, even though its integrand does not tend to $0$ in absolute value.

## The Gamma function

::: definition
For $s>0$, $\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,\d t$.
:::

::: proposition
The integral converges if and only if $s>0$. Moreover $\Gamma(s+1)=s\,\Gamma(s)$, $\Gamma(1)=1$, and hence $\Gamma(n+1)=n!$.
:::

::: proof
Near $0$, $t^{s-1}e^{-t}\le t^{s-1}$, which is integrable iff $s>0$ (p-integrals). Near $\infty$, $t^{s-1}e^{-t}\le e^{-t/2}$ for large $t$, because $t^{s-1}e^{-t/2}\to0$. For the functional equation, integrate by parts: $\int_\eps^Rt^se^{-t}\d t=\big[-t^se^{-t}\big]_\eps^R+s\int_\eps^Rt^{s-1}e^{-t}\d t$, and the boundary terms vanish in the limit. Finally $\Gamma(1)=\int_0^\infty e^{-t}=1$.
:::

::: proposition Tail bound
For $s\ge1$ and $R>s-1$: $\displaystyle\int_R^\infty t^{s-1}e^{-t}\,\d t\le\frac{R^{s-1}e^{-R}}{1-(s-1)/R}$. For $0<s<1$ the bound $R^{s-1}e^{-R}$ holds.
:::

::: proof
By concavity of $\log$, $\log t\le\log R+\frac{t-R}R$. So for $s\ge1$, $t^{s-1}\le R^{s-1}e^{(s-1)(t-R)/R}$, and the integrand is at most $R^{s-1}e^{-R}e^{-(t-R)(1-(s-1)/R)}$, whose integral over $[R,\infty)$ is the stated bound. For $s<1$, $t^{s-1}\le R^{s-1}$ on $[R,\infty)$.
:::

The substitution $t=x^2$ gives $\Gamma(\tfrac12)=2\int_0^\infty e^{-x^2}\d x=\sqrt\pi$. Evaluating the Gaussian integral needs a double integral in polar coordinates, which is outside the one-variable theory. Then $\Gamma(\tfrac32)=\tfrac12\sqrt\pi$, and so on.

<GammaFigure />

::: proposition Log-convexity
$\log\Gamma$ is convex on $(0,\infty)$: $\Gamma(\lambda x+(1-\lambda)y)\le\Gamma(x)^\lambda\,\Gamma(y)^{1-\lambda}$ for $\lambda\in[0,1]$.
:::

::: proof
Write $t^{\lambda x+(1-\lambda)y-1}e^{-t}=\big(t^{x-1}e^{-t}\big)^\lambda\big(t^{y-1}e^{-t}\big)^{1-\lambda}$, and apply Hölder's inequality $\int uv\le\big(\int u^p\big)^{1/p}\big(\int v^q\big)^{1/q}$ with $p=1/\lambda$ and $q=1/(1-\lambda)$.
:::

::: theorem Bohr–Mollerup
$\Gamma$ is the unique function $f:(0,\infty)\to(0,\infty)$ with $f(1)=1$, $f(s+1)=sf(s)$, and $\log f$ convex.
:::

So among all the functions that interpolate the factorials, log-convexity singles out $\Gamma$. The Gamma and Zeta module of Complex Analysis extends $\Gamma$ to a meromorphic function on $\C$, with poles at $0,-1,-2,\dots$. Compare the preset $\Gamma(z)$ in the phase-portrait explorer.

## Exercises

::: exercise
Evaluate $\int_0^1\log x\,\d x$ and $\int_0^\infty x^ne^{-x}\,\d x$.
:::

::: solution
$\int_\eps^1\log x=\big[x\log x-x\big]_\eps^1=-1-\eps\log\eps+\eps\to-1$. The second is $\Gamma(n+1)=n!$.
:::

::: exercise
For which $p$ does $\int_2^\infty\frac{\d x}{x(\log x)^p}$ converge?
:::

::: solution
Substitute $u=\log x$: it becomes $\int_{\log2}^\infty u^{-p}\,\d u$, which converges iff $p>1$. This matches the condensation result for $\sum\frac1{n(\log n)^p}$ in the Series module, via the integral test.
:::

::: exercise
Show that $\int_0^\infty\frac{\sin x}{x}\,\d x=\int_0^\infty\frac{\sin^2x}{x^2}\,\d x$, assuming both converge.
:::

::: solution
Integrate by parts with $u=\sin^2x$ and $\d v=x^{-2}\d x$: $\int_\eps^R\frac{\sin^2x}{x^2}=\Big[-\frac{\sin^2x}x\Big]_\eps^R+\int_\eps^R\frac{2\sin x\cos x}{x}=o(1)+\int_{2\eps}^{2R}\frac{\sin t}t\,\d t$, using $2\sin x\cos x=\sin2x$ and $t=2x$. Let $\eps\to0$ and $R\to\infty$.
:::

::: exercise
Using the figure, estimate how large $R$ must be for $\int_0^R\frac{\sin x}x$ to be within $10^{-3}$ of $\pi/2$ according to the proved bound, and compare with the actual error.
:::

::: solution
The bound gives $R\ge2000$. The actual error oscillates with an envelope of about $\frac1R$ (the leading term of the integration by parts is $\frac{\cos R}R$), so $R\approx1000$ already suffices at most points. The bound is off by a factor of about $2$.
:::
