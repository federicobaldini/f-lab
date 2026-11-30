<script setup>
import ExpBaseFigure from './components/ExpBaseFigure.vue'
import CircleFigure from './components/CircleFigure.vue'
</script>

The earlier modules used $e^x$, $\log x$, $\sin x$ and $\cos x$ together with their derivatives, as facts from calculus. This module defines them and proves those facts. **Two power series, $\sum x^n/n!$ and its alternating even and odd parts, define every elementary function, and their properties all follow from two differential equations: $f'=f$ and $f''=-f$.** The functional equation of the exponential, the laws of real powers, the periodicity of sine and cosine, and the number $\pi$ are all derived from the series. The tools are the ones built so far: series, power series differentiated term by term, the mean value theorem and the intermediate value theorem.

## The exponential function

::: definition
The **exponential function** is
$$
\exp x=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\cdots\qquad(x\in\R).
$$
:::

By the ratio test the series converges absolutely for every $x$, since $\frac{|x|^{n+1}/(n+1)!}{|x|^n/n!}=\frac{|x|}{n+1}\to0$. Its radius of convergence is infinite. By the power series corollary of the [uniform convergence module](/math/real-analysis/uniform-convergence), $\exp$ is differentiable on $\R$, and differentiating term by term gives the series back:
$$
\exp'=\exp,\qquad\exp0=1 .\tag{1}
$$

Everything else follows from (1).

::: theorem The exponential is the solution of f′ = f
If $f:\R\to\R$ is differentiable with $f'=f$, then $f(x)=f(0)\exp x$ for all $x$.
:::

::: proof
First, $\exp x\exp(-x)=1$: the derivative of $x\mapsto\exp x\exp(-x)$ is $\exp x\exp(-x)-\exp x\exp(-x)=0$, so it is constant by the mean value theorem, with value $1$ at $0$. In particular $\exp$ never vanishes. Now $g(x)=f(x)\exp(-x)$ has $g'=f\exp(-x)-f\exp(-x)=0$, so $g\equiv g(0)=f(0)$.
:::

::: theorem Functional equation of the exponential
$\exp(x+y)=\exp x\,\exp y$ for all $x,y\in\R$.
:::

::: proof
Fix $y$. The function $f(x)=\exp(x+y)$ satisfies $f'=f$ and $f(0)=\exp y$. By the previous theorem $f(x)=\exp y\,\exp x$.
:::

The uniqueness argument does what a direct proof from the series would do with the Cauchy product of two series, and avoids it (exercise 1).

::: corollary Properties of exp
1. $\exp x>0$ and $\exp(-x)=1/\exp x$ for all $x$.
2. $\exp$ is strictly increasing, and $\exp x\to\infty$ as $x\to\infty$, $\exp x\to0$ as $x\to-\infty$.
3. $\exp$ is a bijection from $\R$ onto $(0,\infty)$.
4. For every $n\ge0$, $x^n/\exp x\to0$ as $x\to\infty$: the exponential beats every power.
:::

::: proof
(1) $\exp x\exp(-x)=1$ was shown above. $\exp$ is continuous, never zero and equal to $1$ at $0$, so by the intermediate value theorem it is positive. (2) $\exp'=\exp>0$, so $\exp$ is strictly increasing by the mean value theorem. For $x\ge0$ all terms of the series are non-negative, so $\exp x\ge1+x\to\infty$, and $\exp(-x)=1/\exp x\to0$. (3) Injectivity follows from (2). Every $y>0$ lies between $\exp(-R)$ and $\exp R$ for large $R$, so it is a value by the intermediate value theorem. (4) For $x>0$, $\exp x>\frac{x^{n+1}}{(n+1)!}$, so $\frac{x^n}{\exp x}<\frac{(n+1)!}{x}\to0$.
:::

::: definition
**Euler's number** is $e=\exp1=\sum_{n\ge0}\frac1{n!}=2.71828\ldots$
:::

The functional equation gives $\exp n=e^n$ for integers $n$ and then $(\exp\frac pq)^q=\exp p=e^p$. So $\exp\frac pq$ is the positive $q$-th root of $e^p$, which is what $e^{p/q}$ means. The function $\exp$ is therefore the continuous extension of $r\mapsto e^r$ from $\Q$ to $\R$, and we write $e^x=\exp x$ for every real $x$. The [Taylor module](/math/real-analysis/taylor) shows that $e$ is irrational.

::: remark Numerical aside: how the figures sum the series
For $x\ge0$ the terms of $\sum x^n/n!$ are positive, and summing them in floating point gives $\exp x$ to within a few units in the last place. For $x<0$ the terms alternate, and at $x=-20$ the largest term, $20^{20}/20!\approx4.3\cdot10^7$, is about $10^{16}$ times larger than the sum $e^{-20}\approx2.1\cdot10^{-9}$. The rounding errors of the large terms do not cancel, and the computed sum has no correct digits. The figures therefore use $\exp x=1/\exp(-x)$ for $x<0$, which is property (1) above. The test file checks both: the direct sum at $-20$ is off by more than $0.1\%$, and the reciprocal agrees with the library value to $10^{-14}$.
:::

## The logarithm

::: lemma Inverse functions
Let $f$ be continuous and strictly monotone on an interval $I$. Then $J=f(I)$ is an interval and $f^{-1}:J\to I$ is continuous and strictly monotone in the same direction. If $f$ is differentiable at $y_0$ in the interior of $I$ with $f'(y_0)\ne0$, then $f^{-1}$ is differentiable at $x_0=f(y_0)$ and $(f^{-1})'(x_0)=1/f'(y_0)$.
:::

::: proof
Replacing $f$ by $-f$ if necessary, assume $f$ is increasing. $J$ is an interval by the intermediate value theorem, and $g=f^{-1}$ is strictly increasing. A monotone function has only jump discontinuities ([continuity module](/math/real-analysis/continuity)), and a jump of $g$ would leave a gap in $g(J)=I$, which is an interval. So $g$ is continuous. For the derivative, use Carathéodory's form from the [differentiation module](/math/real-analysis/differentiation): $f(y)-f(y_0)=\varphi(y)(y-y_0)$ with $\varphi$ continuous at $y_0$ and $\varphi(y_0)=f'(y_0)\ne0$. For $y\ne y_0$, $\varphi(y)>0$ because $f$ is strictly increasing, so $\varphi$ vanishes nowhere near $y_0$. Substituting $y=g(x)$,
$$
g(x)-g(x_0)=\frac{x-x_0}{\varphi(g(x))},
$$
and $1/\varphi\circ g$ is continuous at $x_0$, because $g$ is. Carathéodory's form then gives $g'(x_0)=1/\varphi(y_0)$.
:::

::: definition
The **natural logarithm** $\log:(0,\infty)\to\R$ is the inverse of $\exp:\R\to(0,\infty)$.
:::

::: theorem Properties of log
1. $\log$ is differentiable, with $\log'x=\dfrac1x$, and $\log x=\displaystyle\int_1^x\frac{\d t}t$ for $x>0$.
2. $\log(xy)=\log x+\log y$ for $x,y>0$.
3. $\log$ is strictly increasing and maps $(0,\infty)$ onto $\R$.
4. For every $\alpha>0$, $\dfrac{\log x}{x^\alpha}\to0$ as $x\to\infty$, and $x^\alpha\log x\to0$ as $x\to0^+$.
:::

::: proof
(1) By the lemma, $\log'x=1/\exp'(\log x)=1/\exp(\log x)=1/x$. This derivative is continuous on $(0,\infty)$, so the [fundamental theorem](/math/real-analysis/riemann-integral), part II, gives $\log x-\log1=\int_1^x\frac{\d t}{t}$, and $\log1=0$. (2) Apply $\exp$ to both sides and use the functional equation. (3) is the lemma. (4) uses real powers, defined in the next section with $x^\alpha=\exp(\alpha\log x)$. Put $t=\alpha\log x$, so that $t\to\infty$ as $x\to\infty$. Then $\frac{\log x}{x^\alpha}=\frac{t}{\alpha\exp t}\to0$ by property (4) of $\exp$. The second limit follows by replacing $x$ with $1/x$.
:::

Many texts start the other way: they define $\log x=\int_1^x\frac{\d t}t$, prove $\log(xy)=\log x+\log y$ by a substitution, and define $\exp$ as the inverse. Property (1) shows that both routes give the same functions. The series route makes the trigonometric functions available in the same framework.

## Real powers

::: definition
For $a>0$ and $x\in\R$, the **real power** is $a^x=\exp(x\log a)$. For $a\ne1$, the **logarithm to base $a$** is $\log_a y=\dfrac{\log y}{\log a}$, the inverse of $x\mapsto a^x$.
:::

For $a=e$ this gives back $e^x=\exp x$, since $\log e=1$. For $x=p/q$ rational, $(a^{p/q})^q=\exp(p\log a)=a^p$ by the functional equation, so $a^{p/q}$ is the positive $q$-th root of $a^p$. The definition therefore agrees with the elementary one on $\Q$.

::: proposition Laws of real powers
For $a,b>0$ and $x,y\in\R$:
$$
\begin{gathered}
a^{x+y}=a^xa^y,\qquad(a^x)^y=a^{xy},\qquad(ab)^x=a^xb^x,\\
\dv{}{x}a^x=a^x\log a,\qquad\dv{}{x}x^\alpha=\alpha x^{\alpha-1}\quad(x>0).
\end{gathered}
$$
:::

::: proof
The first three follow from the functional equation and $\log(ab)=\log a+\log b$, using $\log a^x=x\log a$. For the derivatives use the chain rule: $\dv{}{x}\exp(x\log a)=\log a\,\exp(x\log a)$, and $\dv{}{x}\exp(\alpha\log x)=\exp(\alpha\log x)\cdot\frac{\alpha}{x}=\alpha x^{\alpha-1}$.
:::

The formula $(a^x)'=a^x\log a$ says that every exponential grows at a rate proportional to its own size, with the constant $\log a$. The base $e$ is the one for which the constant is $1$. This is why $e$ is the natural base.

<ExpBaseFigure />

The real powers are the only continuous functions that turn sums into products.

::: theorem Continuous exponential functions
Let $f:\R\to\R$ be continuous, not identically zero, with $f(x+y)=f(x)f(y)$ for all $x,y$. Then $a=f(1)>0$ and $f(x)=a^x$ for all $x$.
:::

::: proof
$f(x)=f(x/2)^2\ge0$. If $f(x_0)=0$ for some $x_0$, then $f(x)=f(x_0)f(x-x_0)=0$ for all $x$, which is excluded. So $f>0$, and $g=\log f$ is continuous with $g(x+y)=g(x)+g(y)$. By induction $g(nx)=ng(x)$ for $n\in\N$. Also $g(0)=0$ and $g(-x)=-g(x)$, so this holds for $n\in\Z$. With $x=\frac1q$, $g(1)=qg(\frac1q)$, so $g(\frac pq)=\frac pq\,g(1)$. Thus $g(r)=r\,g(1)$ for every $r\in\Q$, and by continuity and the density of $\Q$, $g(x)=x\,g(1)=x\log a$ for all $x$. Hence $f(x)=\exp(x\log a)=a^x$.
:::

::: remark Continuity cannot be dropped
$\R$ is a vector space over $\Q$. With the axiom of choice it has a basis $B$ (a **Hamel basis**). Any function on $B$ extends to a $\Q$-linear map $g:\R\to\R$, and such a $g$ satisfies $g(x+y)=g(x)+g(y)$. If $g$ maps two basis elements $b_1,b_2$ to $g(b_1)=b_1$ and $g(b_2)=0$, then $g$ is not of the form $x\mapsto cx$. Then $\exp\circ g$ satisfies the functional equation and is not a real power, so it is discontinuous. Hamel introduced such bases in 1905 to construct exactly these discontinuous solutions. The graph of a discontinuous additive $g$ is dense in the plane. Weak regularity already forces linearity: an additive $g$ that is bounded above or below on some interval, or Lebesgue measurable, is of the form $x\mapsto cx$. The construction is not explicit, because it uses the axiom of choice. In Solovay's model of set theory, where every set of reals is measurable, every solution is continuous.
:::

## Sine, cosine and π

::: definition
The **cosine** and **sine** functions are
$$
\begin{gathered}
\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}=1-\frac{x^2}2+\frac{x^4}{24}-\cdots,\\
\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\frac{x^3}6+\frac{x^5}{120}-\cdots
\end{gathered}
$$
:::

Both series are dominated by the exponential series of $|x|$, so they converge for all $x$ and may be differentiated term by term:
$$
\cos'=-\sin,\qquad\sin'=\cos,\qquad\cos0=1,\qquad\sin0=0 .\tag{2}
$$

Also, $\cos$ is even and $\sin$ is odd. Both satisfy $f''=-f$, and this equation does for them what $f'=f$ did for $\exp$.

::: theorem Solutions of f″ = −f
If $f$ is twice differentiable on $\R$ with $f''=-f$, then $f=f(0)\cos+f'(0)\sin$. In particular, $\cos^2x+\sin^2x=1$ for all $x$.
:::

::: proof
For the identity, $(\cos^2+\sin^2)'=-2\cos\sin+2\sin\cos=0$, and the value at $0$ is $1$. For the first claim, $h=f-f(0)\cos-f'(0)\sin$ satisfies $h''=-h$ and $h(0)=h'(0)=0$. Then $(h^2+h'^2)'=2hh'+2h'h''=0$, so $h^2+h'^2\equiv0$, and $h\equiv0$.
:::

::: corollary Addition formulas
$\cos(x+y)=\cos x\cos y-\sin x\sin y$ and $\sin(x+y)=\sin x\cos y+\cos x\sin y$.
:::

::: proof
Fix $y$. The function $f(x)=\cos(x+y)$ satisfies $f''=-f$, $f(0)=\cos y$ and $f'(0)=-\sin y$. The theorem gives the first formula. The second is its derivative with respect to $x$, with the sign changed.
:::

So far nothing says that these functions are periodic. Periodicity, and the number $\pi$, come from the first positive zero of $\cos$.

::: theorem The first zero of the cosine
$\cos$ has exactly one zero in $(0,2)$.
:::

::: proof
For $0<x\le2$, the terms $\frac{x^{2n+1}}{(2n+1)!}$ of the sine series decrease in $n$, because $x^2<(2n+2)(2n+3)$. By the alternating series bound ([series module](/math/real-analysis/series)), $\sin x\ge x-\frac{x^3}6=x\big(1-\frac{x^2}6\big)>0$. So $\cos'=-\sin<0$ on $(0,2]$, and $\cos$ is strictly decreasing on $[0,2]$. At $x=2$ the terms $\frac{2^{2n}}{(2n)!}$ decrease from $n=1$ on ($2,\frac23,\frac4{45},\ldots$), so $\cos2\le1-2+\frac23=-\frac13<0$. Since $\cos0=1>0$, the intermediate value theorem gives a zero in $(0,2)$, and strict monotonicity makes it unique.
:::

::: definition
The number **π** is twice the first positive zero of $\cos$.
:::

Since $\sin>0$ on $(0,2]$ and $\cos^2+\sin^2=1$, $\sin\frac\pi2=1$. The addition formulas with $y=\frac\pi2$ then give
$$
\cos\big(x+\tfrac\pi2\big)=-\sin x,\qquad\sin\big(x+\tfrac\pi2\big)=\cos x .
$$
Applying this twice and four times gives $\cos(x+\pi)=-\cos x$, $\sin(x+\pi)=-\sin x$, and periodicity with period $2\pi$.

::: theorem The unit circle
1. The zeros of $\sin$ are exactly the points $k\pi$, $k\in\Z$, and the zeros of $\cos$ are the points $\frac\pi2+k\pi$.
2. $2\pi$ is the smallest positive period of $\sin$ and $\cos$.
3. The map $t\mapsto(\cos t,\sin t)$ sends $[0,2\pi)$ bijectively onto the unit circle $\{(x,y):x^2+y^2=1\}$.
4. This parametrisation has unit speed, so the arc from $t=0$ to $t=s$ has length $s$, and the circle has circumference $2\pi$.
:::

::: proof
(1) $\sin>0$ on $(0,\frac\pi2]$, and $\sin(\frac\pi2+x)=\cos x>0$ for $0\le x<\frac\pi2$, because $\cos$ is decreasing on $[0,\frac\pi2]$ with its zero at $\frac\pi2$. So $\sin>0$ on $(0,\pi)$. By $\sin(x+\pi)=-\sin x$, $\sin<0$ on $(\pi,2\pi)$, and periodicity gives the zeros of $\sin$. Those of $\cos$ follow from $\cos x=\sin(x+\frac\pi2)$.
(2) If $p>0$ is a period of $\sin$, then $\sin p=\sin0=0$ and $\sin(\frac\pi2+p)=\sin\frac\pi2$, that is $\cos p=1$. By (1), $p=k\pi$, and $\cos k\pi=(-1)^k$ forces $k$ even. The same argument works for $\cos$.
(3) $\cos'=-\sin<0$ on $(0,\pi)$, so $\cos$ maps $[0,\pi]$ decreasingly onto $[-1,1]$. Given $(x,y)$ on the circle, there is a unique $t\in[0,\pi]$ with $\cos t=x$, and $\sin t=\sqrt{1-x^2}=|y|$ because $\sin\ge0$ there. If $y\ge0$, $t$ is the required parameter. If $y<0$, then $t\in(0,\pi)$ and $2\pi-t\in(\pi,2\pi)$ works, since $\cos(2\pi-t)=\cos t$ and $\sin(2\pi-t)=-\sin t$. Uniqueness in $[0,2\pi)$ follows from the signs of $\sin$ on $(0,\pi)$ and $(\pi,2\pi)$.
(4) The velocity $(-\sin t,\cos t)$ has length $1$. For a curve with continuous derivative, the length (the supremum of the lengths of inscribed polygons) equals $\int_0^s|\gamma'(t)|\,\d t$, which is $s$ here.
:::

So the analytic $\pi$ is the geometric one: half the circumference of the unit circle. The figure checks the definition numerically and shows that it fails for any truncation of the series. A polynomial has finitely many zeros and is never periodic, so it cannot trace a circle more than once.

<CircleFigure />

Things to try:

- Set $N=1$. Then $C_1(t)=1-\frac{t^2}2$ vanishes at $\sqrt2$, and the curve leaves the circle almost at once.
- Raise $N$ one step at a time and watch twice the first zero of $C_N$ approach $\pi$. The error falls by about two orders of magnitude per step, as fast as the first omitted term $\frac{(\pi/2)^{2N+2}}{(2N+2)!}$.
- With $N=16$, move $t$: $C_N^2+S_N^2$ stays green, and the length of the arc equals $t$.
- With $N=6$, drag $t$ past $5$: the curve spirals away. The truncation error at $t$ is about $\frac{t^{2N+2}}{(2N+2)!}$, which is still large there.

::: remark Euler's formula
Splitting the series of $\exp(ix)$ into even and odd terms, with $i^{2n}=(-1)^n$, gives $e^{ix}=\cos x+i\sin x$. This is the complex exponential of the [complex functions module](/math/complex-analysis/complex-functions), where it is defined as $e^{x+iy}=e^x(\cos y+i\sin y)$. The two definitions agree, so the real definitions here are its foundation. In $\C$, the identities $\cos^2+\sin^2=1$ and the addition formulas become the single functional equation of $\exp$, and periodicity becomes $e^{2\pi i}=1$.
:::

## Inverse trigonometric and hyperbolic functions

The trigonometric functions are not injective, so their inverses are defined on intervals where they are monotone. On those intervals the lemma on inverse functions gives continuity and the derivatives.

::: definition
- The **arcsine** $\arcsin:[-1,1]\to[-\frac\pi2,\frac\pi2]$ is the inverse of $\sin$ on $[-\frac\pi2,\frac\pi2]$, where $\sin'=\cos>0$ in the interior.
- The **arccosine** $\arccos:[-1,1]\to[0,\pi]$ is the inverse of $\cos$ on $[0,\pi]$.
- The **tangent** is $\tan x=\frac{\sin x}{\cos x}$ for $\cos x\ne0$. The **arctangent** $\arctan:\R\to(-\frac\pi2,\frac\pi2)$ is the inverse of $\tan$ on $(-\frac\pi2,\frac\pi2)$.
:::

::: proposition Derivatives of the inverse trigonometric functions
$$
\begin{gathered}
\arcsin'x=\frac1{\sqrt{1-x^2}},\qquad\arccos'x=-\frac1{\sqrt{1-x^2}}\qquad(|x|<1),\\
\arctan'x=\frac1{1+x^2}\qquad(x\in\R).
\end{gathered}
$$
:::

::: proof
For $y=\arcsin x\in(-\frac\pi2,\frac\pi2)$, $\cos y>0$, so $\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}$, and the lemma gives $\arcsin'x=1/\cos y$. The case of $\arccos$ is the same, with $\sin y>0$ on $(0,\pi)$. For $\tan$, the quotient rule gives $\tan'=\frac{\cos^2+\sin^2}{\cos^2}=1+\tan^2>0$ on $(-\frac\pi2,\frac\pi2)$. As $x\to\frac\pi2^-$, $\sin x\to1$ and $\cos x\to0^+$, so $\tan x\to+\infty$, and by oddness $\tan x\to-\infty$ as $x\to-\frac\pi2^+$. So $\tan$ maps $(-\frac\pi2,\frac\pi2)$ onto $\R$, and $\arctan'x=\frac1{1+\tan^2y}=\frac1{1+x^2}$.
:::

So the inverse trigonometric functions have algebraic derivatives, like $\log$. This is why they appear as primitives of rational and algebraic functions in the [techniques of integration](/math/real-analysis/integration-techniques) module. The fundamental theorem gives $\arctan x=\int_0^x\frac{\d t}{1+t^2}$, and this yields a series for $\pi$.

::: proposition A series for π/4
$$
\frac\pi4=1-\frac13+\frac15-\frac17+\cdots,
$$
and the error after $n$ terms lies between $\frac1{2(2n+1)}$ and $\frac1{2n+1}$.
:::

::: proof
From $\cos(\frac\pi2-x)=\sin x$ (addition formula) with $x=\frac\pi4$, $\cos\frac\pi4=\sin\frac\pi4$, so $\tan\frac\pi4=1$ and $\arctan1=\frac\pi4$. The finite geometric sum gives, for every $t$,
$$
\frac1{1+t^2}=\sum_{k<n}(-1)^kt^{2k}+\frac{(-1)^nt^{2n}}{1+t^2}.
$$
Integrate over $[0,1]$: $\frac\pi4=\sum_{k<n}\frac{(-1)^k}{2k+1}+(-1)^n\int_0^1\frac{t^{2n}}{1+t^2}\,\d t$. Since $1\le1+t^2\le2$ on $[0,1]$, the last integral lies between $\frac1{2(2n+1)}$ and $\frac1{2n+1}$.
:::

The lower bound shows that the series converges slowly: a million terms give only six correct digits.

::: definition
The **hyperbolic cosine**, **hyperbolic sine** and **hyperbolic tangent** are the functions
$$
\cosh x=\frac{e^x+e^{-x}}2,\qquad\sinh x=\frac{e^x-e^{-x}}2,\qquad\tanh x=\frac{\sinh x}{\cosh x}.
$$
:::

They are the even and odd parts of $\exp$, with series $\sum\frac{x^{2n}}{(2n)!}$ and $\sum\frac{x^{2n+1}}{(2n+1)!}$: the cosine and sine series without the signs. They satisfy $\cosh'=\sinh$, $\sinh'=\cosh$, and $\cosh^2-\sinh^2=1$, so $t\mapsto(\cosh t,\sinh t)$ traces the right branch of the hyperbola $x^2-y^2=1$.

::: proposition Inverse hyperbolic functions
$\sinh$ maps $\R$ bijectively onto $\R$, $\cosh$ maps $[0,\infty)$ bijectively onto $[1,\infty)$, and $\tanh$ maps $\R$ bijectively onto $(-1,1)$. Their inverses are
$$
\begin{gathered}
\operatorname{arsinh}y=\log\big(y+\sqrt{y^2+1}\big),\qquad\operatorname{arcosh}y=\log\big(y+\sqrt{y^2-1}\big),\\
\operatorname{artanh}y=\frac12\log\frac{1+y}{1-y},
\end{gathered}
$$
with derivatives $\frac1{\sqrt{y^2+1}}$, $\frac1{\sqrt{y^2-1}}$ ($y>1$) and $\frac1{1-y^2}$.
:::

::: proof
$\sinh'=\cosh>0$, and $\sinh x\to\pm\infty$ as $x\to\pm\infty$. To solve $\sinh x=y$, put $u=e^x>0$: then $u^2-2yu-1=0$, whose only positive root is $u=y+\sqrt{y^2+1}$. For $\cosh$ on $[0,\infty)$, $\cosh'=\sinh>0$ for $x>0$, and $u^2-2yu+1=0$ has the root $u=y+\sqrt{y^2-1}\ge1$, which corresponds to $x\ge0$. For $\tanh=\frac{u^2-1}{u^2+1}=y$, $u^2=\frac{1+y}{1-y}$. The derivatives follow from the lemma, or by differentiating the formulas.
:::

::: remark e and π are transcendental
Neither $e$ nor $\pi$ is a root of a nonzero polynomial with integer coefficients. Hermite proved this for $e$ in 1873, and Lindemann for $\pi$ in 1882. Lindemann's theorem shows that the circle cannot be squared with ruler and compass.
:::

## Exercises

::: exercise The functional equation from the series
Prove $\exp(x+y)=\exp x\exp y$ directly from the series, using the binomial theorem and the Cauchy product of two absolutely convergent series.
:::

::: solution
For absolutely convergent series, $\big(\sum a_n\big)\big(\sum b_n\big)=\sum_n\sum_{k\le n}a_kb_{n-k}$: the products $a_kb_j$ form an absolutely convergent double series, which may be summed in any order. With $a_k=\frac{x^k}{k!}$ and $b_j=\frac{y^j}{j!}$, the $n$-th term is $\sum_{k\le n}\frac{x^ky^{n-k}}{k!(n-k)!}=\frac{(x+y)^n}{n!}$ by the binomial theorem.
:::

::: exercise
Compute the derivative of $x^x$ on $(0,\infty)$ and show that $x^x\to1$ as $x\to0^+$.
:::

::: solution
$x^x=\exp(x\log x)$, so $(x^x)'=x^x(\log x+1)$. As $x\to0^+$, $x\log x\to0$ by property (4) of $\log$ with $\alpha=1$, and $\exp$ is continuous at $0$, so $x^x\to e^0=1$.
:::

::: exercise
Show that $\big(1+\frac xn\big)^n\to e^x$ for every real $x$.
:::

::: solution
For $n>|x|$, $n\log\big(1+\frac xn\big)=x\cdot\frac{\log(1+h)-\log1}{h}$ with $h=\frac xn\to0$ (for $x\ne0$). The difference quotient tends to $\log'1=1$. So $n\log(1+\frac xn)\to x$, and by continuity of $\exp$, $(1+\frac xn)^n=\exp\big(n\log(1+\frac xn)\big)\to e^x$.
:::

::: exercise
In the circle figure, find the smallest $N$ for which twice the first zero of $C_N$ agrees with $\pi$ to within $10^{-6}$. Explain the answer with the alternating series bound.
:::

::: solution
$N=5$: the readout gives an error of about $9\cdot10^{-7}$, against about $5\cdot10^{-5}$ for $N=4$. Near $x_0=\frac\pi2$, $\cos x_0-C_N(x_0)$ is bounded by the first omitted term $\frac{x_0^{2N+2}}{(2N+2)!}$, which is about $2.5\cdot10^{-5}$ for $N=4$ and $4.7\cdot10^{-7}$ for $N=5$. Since $|C_N'|\approx\sin x_0=1$ there, the zero moves by about the same amount, and doubling gives errors of about $5\cdot10^{-5}$ and $9.4\cdot10^{-7}$, as the readout shows.
:::

::: exercise
Prove that $\arcsin x+\arccos x=\frac\pi2$ for $x\in[-1,1]$, and that $\arctan x+\arctan\frac1x=\frac\pi2$ for $x>0$.
:::

::: solution
In both cases the derivative of the left side is $0$ on the open interval: $\frac1{\sqrt{1-x^2}}-\frac1{\sqrt{1-x^2}}$, and $\frac1{1+x^2}-\frac1{x^2}\cdot\frac1{1+1/x^2}$. So each is constant. At $x=0$ the first is $0+\frac\pi2$, and at $x=1$ the second is $\frac\pi4+\frac\pi4$. The first identity extends to $x=\pm1$ by continuity.
:::
