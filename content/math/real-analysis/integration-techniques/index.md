<script setup>
import RationalLab from './components/RationalLab.vue'
import WallisFigure from './components/WallisFigure.vue'
</script>

The fundamental theorem turns an integral into a difference $F(b)-F(a)$, once a primitive $F$ is known. Finding primitives has no algorithm comparable to differentiation, but it has a toolkit, and **every tool in it is a rule of differentiation read backwards**. Integration by parts is the product rule. Substitution is the chain rule. Partial fractions reduce every rational function to a handful of terms whose primitives are a logarithm, a power or an arctangent. This module states each technique with the hypotheses under which it holds, shows how it fails when a hypothesis is dropped, and ends with the limit of the toolkit: $e^{-x^2}$ has no primitive that can be written with elementary functions, and this can be proved.

## Primitives

::: definition
Let $f$ be defined on an interval $I$. A **primitive** (or **antiderivative**) of $f$ on $I$ is a differentiable function $F:I\to\R$ with $F'=f$ on $I$.
:::

::: proposition Primitives on an interval
1. Two primitives of $f$ on an interval differ by a constant.
2. Every continuous $f$ on an interval has a primitive, namely $F(x)=\int_c^xf$ for any fixed $c\in I$.
3. If $F$ is a primitive of $f$ on $[a,b]$ and $f$ is integrable, then $\int_a^bf=F(b)-F(a)$.
:::

::: proof
(1) The difference has derivative $0$ on an interval, so it is constant by the mean value theorem. (2) is part I and (3) is part II of the [fundamental theorem](/math/real-analysis/riemann-integral).
:::

All three statements need care. In (1) the domain must be an interval: on $\R\setminus\{0\}$ the functions $\log|x|$ and $\log|x|+\mathbf 1_{x>0}$ are both primitives of $\frac1x$. In (2) continuity cannot simply be dropped: a function with a jump has no primitive at all, because derivatives have the intermediate value property (Darboux's theorem, [differentiation module](/math/real-analysis/differentiation)). In (3), $F$ must be a primitive on the *whole* closed interval. The figure in the partial fractions section shows what happens when it is not.

The notation $\int f(x)\,\d x$ for "a primitive of $f$" is convenient. It always refers to an interval on which the formula is valid, and it is defined only up to an additive constant.

## Integration by parts

::: theorem Integration by parts
Let $u,v$ be differentiable on $[a,b]$ with $u'$ and $v'$ integrable. Then $uv'$ and $u'v$ are integrable and
$$
\int_a^bu\,v'=\big[uv\big]_a^b-\int_a^bu'\,v .
$$
:::

::: proof
$u$ and $v$ are continuous, hence integrable, and products of integrable functions are integrable. So $(uv)'=u'v+uv'$ is integrable, and part II of the fundamental theorem gives $\int_a^b(u'v+uv')=u(b)v(b)-u(a)v(a)$.
:::

This is slightly more general than the version in the Riemann integral module, which assumed $u'$ and $v'$ continuous. The derivatives may be discontinuous, as long as they are integrable.

::: example
1. $\int\log x\,\d x$: take $u=\log x$ and $v=x$. Then $\int\log x\,\d x=x\log x-\int x\cdot\frac1x\,\d x=x\log x-x$ on $(0,\infty)$.
2. $\int e^x\sin x\,\d x$: integrating by parts twice gives $\int e^x\sin x=e^x\sin x-e^x\cos x-\int e^x\sin x$. The integral reappears with the opposite sign, so $\int e^x\sin x\,\d x=\frac12e^x(\sin x-\cos x)$.
3. Polynomial times exponential: $\int x^ne^x\,\d x=x^ne^x-n\int x^{n-1}e^x\,\d x$. After $n$ steps this gives $e^x$ times a polynomial of degree $n$.
:::

### The Wallis integrals

Integration by parts often gives a recursion rather than a closed form. The classic example decides the value of an infinite product.

::: proposition Wallis integrals
Let $I_n=\int_0^{\pi/2}\sin^nx\,\d x$. Then $I_0=\frac\pi2$, $I_1=1$, and $I_n=\frac{n-1}{n}I_{n-2}$ for $n\ge2$. Hence
$$
I_{2n}=\frac{(2n-1)(2n-3)\cdots1}{2n(2n-2)\cdots2}\cdot\frac\pi2,\qquad I_{2n+1}=\frac{2n(2n-2)\cdots2}{(2n+1)(2n-1)\cdots3}.
$$
:::

::: proof
Write $\sin^nx=\sin^{n-1}x\cdot\sin x$ and integrate by parts with $u=\sin^{n-1}x$ and $v=-\cos x$. The boundary term vanishes at $0$ and $\frac\pi2$, so
$$
I_n=(n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,\d x=(n-1)(I_{n-2}-I_n),
$$
using $\cos^2=1-\sin^2$. Solve for $I_n$.
:::

::: theorem Wallis product
Let $W_n=\displaystyle\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}=\frac21\cdot\frac23\cdot\frac43\cdot\frac45\cdots\frac{2n}{2n-1}\cdot\frac{2n}{2n+1}$. Then
$$
W_n\le\frac\pi2\le W_n\Big(1+\frac1{2n}\Big),\qquad\text{so}\qquad\frac\pi2=\prod_{k=1}^\infty\frac{(2k)^2}{(2k-1)(2k+1)} .
$$
:::

::: proof
On $[0,\frac\pi2]$, $0\le\sin x\le1$, so $\sin^{2n+1}\le\sin^{2n}\le\sin^{2n-1}$ and $I_{2n+1}\le I_{2n}\le I_{2n-1}$. From the formulas above, $\frac{I_{2n}}{I_{2n+1}}=\frac{\pi/2}{W_n}$, and $\frac{I_{2n-1}}{I_{2n+1}}=\frac{2n+1}{2n}$. Dividing the chain of inequalities by $I_{2n+1}$ gives $1\le\frac{\pi/2}{W_n}\le1+\frac1{2n}$.
:::

<WallisFigure />

The product appears in John Wallis's *Arithmetica Infinitorum* (1656), where it was found by interpolation, without a proof in the modern sense. The integrals above make it a theorem, and the bound shows why it is useless for computing $\pi$: the error decreases only like $1/n$. Its value is theoretical. It fixes the constant $\sqrt{2\pi}$ in Stirling's formula, and it gives the size of the central binomial coefficients (exercise 5).

## Change of variables

::: theorem Change of variables
Let $\varphi:[\alpha,\beta]\to\R$ be differentiable with $\varphi'$ integrable, and let $f$ be continuous on an interval $I$ that contains $\varphi([\alpha,\beta])$. Then
$$
\int_\alpha^\beta f(\varphi(t))\,\varphi'(t)\,\d t=\int_{\varphi(\alpha)}^{\varphi(\beta)}f(x)\,\d x .
$$
:::

::: proof
$f$ has a primitive $F$ on $I$ (fundamental theorem, part I). By the chain rule, $F\circ\varphi$ is differentiable on $[\alpha,\beta]$ with derivative $f(\varphi(t))\varphi'(t)$. This is integrable, as the product of a continuous function and an integrable one. Part II gives $\int_\alpha^\beta f(\varphi)\varphi'=F(\varphi(\beta))-F(\varphi(\alpha))=\int_{\varphi(\alpha)}^{\varphi(\beta)}f$.
:::

The map $\varphi$ need not be injective or monotone: where it runs backwards, the two sides cancel in the same way. Used from left to right, the theorem recognises a derivative inside the integrand, as in $\int2x\cos(x^2)\,\d x=\sin(x^2)$. Used from right to left, it *introduces* a new variable $x=\varphi(t)$. In that direction one needs $\alpha,\beta$ with $\varphi(\alpha)=a$ and $\varphi(\beta)=b$, which is guaranteed when $\varphi$ is a strictly monotone bijection onto $[a,b]$.

::: example The area of the disc
With $x=\sin t$ for $t\in[-\frac\pi2,\frac\pi2]$, where $\cos t\ge0$ and so $\sqrt{1-\sin^2t}=\cos t$,
$$
\int_{-1}^1\sqrt{1-x^2}\,\d x=\int_{-\pi/2}^{\pi/2}\cos^2t\,\d t=\int_{-\pi/2}^{\pi/2}\frac{1+\cos2t}2\,\d t=\frac\pi2 .
$$
So the unit disc has area $\pi$. The [elementary functions module](/math/real-analysis/elementary-functions) defined $\pi$ through the zero of the cosine and showed that the unit circle has circumference $2\pi$. The same number is the area, as geometry requires.
:::

::: example A substitution that fails
The integral $\int_{-1}^1\frac{\d x}{1+x^2}=\arctan1-\arctan(-1)=\frac\pi2$ is positive. The substitution $x=\frac1t$, with $\d x=-\frac{\d t}{t^2}$, seems to turn it into
$$
\int_{-1}^{1}\frac{1}{1+1/t^2}\cdot\Big(-\frac1{t^2}\Big)\d t=-\int_{-1}^1\frac{\d t}{1+t^2}=-\frac\pi2 .
$$
The error is in the hypotheses. $\varphi(t)=\frac1t$ is not defined at $t=0\in[-1,1]$, and the image of $[-1,0)\cup(0,1]$ is $(-\infty,-1]\cup[1,\infty)$, not $[-1,1]$. The theorem asks for a $\varphi$ differentiable on the whole interval $[\alpha,\beta]$, and this hypothesis cannot be dropped.
:::

::: remark The half-angle substitution
On $(-\pi,\pi)$, the substitution $t=\tan\frac x2$ gives $\sin x=\frac{2t}{1+t^2}$, $\cos x=\frac{1-t^2}{1+t^2}$ and $\d x=\frac{2\,\d t}{1+t^2}$, by the double-angle formulas. It turns every rational function of $\sin x$ and $\cos x$ into a rational function of $t$, which the next section integrates completely.
:::

## Partial fractions

A **rational function** is a quotient $P/Q$ of polynomials with $Q\ne0$. Dividing $P$ by $Q$ with remainder writes it as a polynomial plus $R/Q$ with $\deg R<\deg Q$, so only that case needs work. The decomposition is cleanest over $\C$, where $Q$ splits into linear factors by the fundamental theorem of algebra (proved in [Cauchy's integral formula](/math/complex-analysis/cauchy-integral-formula) and used here without proof).

::: theorem Partial fraction decomposition
Let $Q=(x-z_1)^{m_1}\cdots(x-z_r)^{m_r}$ with distinct $z_j\in\C$, and let $\deg P<\deg Q$. There are unique constants $c_{jk}\in\C$ with
$$
\frac{P(x)}{Q(x)}=\sum_{j=1}^r\sum_{k=1}^{m_j}\frac{c_{jk}}{(x-z_j)^k}.
$$
:::

::: proof
*Existence*, by induction on $\deg Q$. Write $Q=(x-z)^mR$ with $z=z_1$, $m=m_1$ and $R(z)\ne0$, and put $c=P(z)/R(z)$. Then $P-cR$ vanishes at $z$, so $P-cR=(x-z)P_1$ with $\deg P_1<\deg Q-1$, and
$$
\frac PQ=\frac{c}{(x-z)^m}+\frac{P_1}{(x-z)^{m-1}R}.
$$
The last fraction has a denominator of smaller degree, and the induction hypothesis applies to it.
*Uniqueness.* Suppose a nontrivial combination $\sum c_{jk}(x-z_j)^{-k}$ is identically $0$. Choose $j$ and the largest $k$ with $c_{jk}\ne0$, multiply by $(x-z_j)^k$, and let $x\to z_j$. Every other term tends to $0$, so $c_{jk}=0$, a contradiction.
:::

The proof is also an algorithm. At a simple root $a$ ($m=1$) it gives $c=P(a)/R(a)=P(a)/Q'(a)$, since $Q'(a)=R(a)$. This is the **cover-up rule**: cover the factor $x-a$ in $Q$ and evaluate the rest at $a$.

For real $P$ and $Q$ the non-real roots come in conjugate pairs $z,\bar z$, and $(x-z)(x-\bar z)=(x+p)^2+d^2$ with $p=-\Re z$ and $d=|\Im z|>0$. This is a real quadratic with no real root.

::: theorem Real partial fractions
Let $P,Q$ be real with $\deg P<\deg Q$, and
$$
Q=\prod_i(x-a_i)^{m_i}\prod_j q_j^{n_j},\qquad q_j=(x+p_j)^2+d_j^2,
$$
with distinct real $a_i$, distinct pairs $(p_j,d_j)$ and $d_j>0$. There are unique real constants with
$$
\frac PQ=\sum_i\sum_{k=1}^{m_i}\frac{A_{ik}}{(x-a_i)^k}+\sum_j\sum_{k=1}^{n_j}\frac{B_{jk}x+C_{jk}}{q_j^k}.
$$
:::

::: proof
*Existence.* Take the complex decomposition. Conjugating it gives a decomposition of $\overline{P/Q}=P/Q$ (for real $x$), so by uniqueness the coefficient of $(x-\bar z)^{-k}$ is $\bar c$ when that of $(x-z)^{-k}$ is $c$, and the coefficients at real roots are real. Each conjugate pair combines into a real fraction:
$$
\frac{c}{(x-z)^k}+\frac{\bar c}{(x-\bar z)^k}=\frac{2\Re\big(c\,(x-\bar z)^k\big)}{q^k}=\frac{N(x)}{q^k},
$$
with $N$ real of degree at most $k<2k$. Dividing $N$ repeatedly by $q$ writes it as $N=\sum_{i<k}(B_ix+C_i)q^i$, so $\frac N{q^k}=\sum_{i<k}\frac{B_ix+C_i}{q^{k-i}}$, which is of the required form.
*Uniqueness.* The right side is a linear map from $\R^n$, $n=\deg Q$, to the $n$-dimensional space of quotients $R/Q$ with $\deg R<n$. Existence says it is surjective, so it is injective.
:::

Each term has an explicit primitive, on every interval that contains no real root of $Q$:
$$
\int\frac{\d x}{(x-a)^k}=\begin{cases}\log|x-a|,&k=1,\\[2pt]-\dfrac{1}{(k-1)(x-a)^{k-1}},&k\ge2.\end{cases}
$$
For a quadratic factor, write $Bx+C=B(x+p)+(C-Bp)$. The first part has the primitive $\frac B2\log q$ (for $k=1$) or $-\frac{B}{2(k-1)q^{k-1}}$ (for $k\ge2$). For the second part, the substitution $x+p=d\,u$ reduces everything to the integrals $J_k(u)=\int_0^u\frac{\d t}{(1+t^2)^k}$.

::: proposition Reduction formula
$J_1(u)=\arctan u$, and for $k\ge1$
$$
J_{k+1}(u)=\frac{u}{2k(1+u^2)^k}+\frac{2k-1}{2k}J_k(u).
$$
:::

::: proof
Integrate by parts, integrating the factor $1$ and differentiating $(1+t^2)^{-k}$: $J_k(u)=\frac{u}{(1+u^2)^k}+2k\int_0^u\frac{t^2}{(1+t^2)^{k+1}}\d t$. Write $t^2=(1+t^2)-1$, so the last integral is $J_k-J_{k+1}$, and solve for $J_{k+1}$.
:::

::: corollary Primitives of rational functions
On every interval without real poles, a primitive of a real rational function is a rational function plus a finite linear combination of terms $\log|x-a|$, $\log\big((x+p)^2+d^2\big)$ and $\arctan\frac{x+p}{d}$.
:::

So the integration of rational functions is complete, apart from one step: finding the roots of $Q$. For $\deg Q\ge5$ they cannot in general be written in radicals, but they can always be computed numerically, and the rational part of the primitive can even be found without them, using only polynomial division and greatest common divisors.

<RationalLab />

Things to try:

- $\frac1{x^3+1}$: the cover-up rule gives the coefficient $\frac13$ at the real pole $-1$. The quadratic $x^2-x+1$ contributes a logarithm and an arctangent. Integrate over $[0,1]$ and compare with exercise 2.
- $\frac1{x^4+1}$: the denominator has no real root, but it factors over $\R$ as $(x^2+\sqrt2x+1)(x^2-\sqrt2x+1)$. Widen $[a,b]$ to $[-3,3]$: the primitive is bounded, and $F(3)-F(-3)\approx2.197$ is within $0.025$ of $\frac{\pi}{\sqrt2}\approx2.221$, the value of $\int_{-\infty}^\infty\frac{\d x}{x^4+1}$ (exercise: compute the limits of $F$ at $\pm\infty$).
- $\frac{x^4}{x^2+1}$: here $\deg P\ge\deg Q$, and the division gives the polynomial part $x^2-1$.
- $\frac1{x^2}$ on $[-1,1]$: the formula gives $F(1)-F(-1)=-2$ for a positive integrand. The integrand is unbounded, $F=-\frac1x$ is not a primitive on $[-1,1]$, and the fundamental theorem says nothing. The readout turns red whenever $[a,b]$ contains a pole.

The readout compares $F(b)-F(a)$ with Gauss–Legendre quadrature on 128 panels, which does not use the decomposition at all. The test file checks that the two agree to better than $10^{-10}$ even with an endpoint $0.01$ from a pole, the closest the sliders allow, where the integrand of $\frac1{x^2}$ is $10^4$.

## Integrals without elementary primitives

The corollary above integrates every rational function in terms of $\log$ and $\arctan$. It is natural to hope that every function built from the elementary functions has an elementary primitive. This hope is false, and it can be proved false.

::: definition
Informally, an **elementary function** is one built from rational functions by finitely many arithmetic operations, compositions with $\exp$ and $\log$, and solutions of polynomial equations (which include roots). The trigonometric functions and their inverses are elementary, because over $\C$ they are expressed through $\exp$ and $\log$.
:::

Making this precise requires differential algebra: one works with fields of functions closed under differentiation, extended one step at a time by an exponential, a logarithm or an algebraic element. In that language Liouville proved, in the 1830s, the following criterion. It is stated here without proof. Rosenlicht (1972) gives an accessible account.

::: theorem Liouville's criterion
Let $f,g$ be rational functions with complex coefficients, and let $g$ be non-constant. Then $f\,e^g$ has an elementary primitive if and only if there is a rational function $R$ with
$$
R'+g'R=f .
$$
In that case $R\,e^g$ is a primitive.
:::

The "if" direction is a one-line check: $(Re^g)'=(R'+g'R)e^g$. The content of the theorem is the "only if" direction: if any elementary primitive exists, then one of this simple form exists. With it, non-existence becomes a question about rational functions.

::: proposition Two non-elementary primitives
Neither $e^{-x^2}$ nor $\dfrac{e^x}{x}$ has an elementary primitive.
:::

::: proof
For $e^{-x^2}$ we have $f=1$ and $g=-x^2$. Suppose $R'-2xR=1$ with $R$ rational. If $R$ had a pole of order $m\ge1$ at some $z\in\C$, then $R'$ would have a pole of order $m+1$ there and $2xR$ one of order at most $m$, so $R'-2xR$ would have a pole at $z$. But $1$ has none. So $R$ is a polynomial. If $R\ne0$ has degree $d$, then $2xR$ has degree $d+1$ and $R'$ degree less than $d$, so $R'-2xR$ has degree $d+1\ge1$, not $0$. If $R=0$, the left side is $0\ne1$. No $R$ exists.

For $\frac{e^x}{x}$ we have $f=\frac1x$ and $g=x$, and need $R'+R=\frac1x$. If $R$ has a pole of order $m\ge1$ at $0$, then $R'+R$ has a pole of order $m+1\ge2$ at $0$, while $\frac1x$ has a pole of order $1$. If $R$ has no pole at $0$, neither does $R'+R$. Both cases are impossible.
:::

::: corollary
The function $\frac1{\log x}$ has no elementary primitive on $(1,\infty)$.
:::

::: proof
If $G$ were an elementary primitive of $\frac1{\log x}$, then $G(e^u)$ would be elementary, with derivative $\frac{e^u}{u}$ by the chain rule. This contradicts the proposition.
:::

These integrals define new functions, which are as legitimate as $\log$ and $\arctan$, which are themselves integrals of rational functions. The **error function** $\operatorname{erf}x=\frac2{\sqrt\pi}\int_0^xe^{-t^2}\d t$ is central to probability. The **logarithmic integral** $\int_2^x\frac{\d t}{\log t}$ is the approximation to the number of primes up to $x$ that appears in the prime number theorem. Both are computed from their power series or by quadrature, as the [improper integrals module](/math/real-analysis/improper-integrals) does for the Gamma function.

::: remark Research connection: the Risch algorithm
Liouville's theory was turned into a decision procedure by Risch (1969): given an elementary function, it decides whether an elementary primitive exists, and finds one if it does. Computer algebra systems implement parts of it. The setting is differential algebra, which studies fields of functions closed under differentiation much as Galois theory studies fields closed under the arithmetic operations. The impossibility results above are its analogues of the insolvability of the quintic by radicals.
:::

## Exercises

::: exercise
Compute $\int x^2e^x\,\d x$ and $\int_0^1x\log x\,\d x$.
:::

::: solution
Twice by parts: $\int x^2e^x=x^2e^x-2\int xe^x=x^2e^x-2xe^x+2e^x=(x^2-2x+2)e^x$. For the second, on $[\eps,1]$ with $u=\log x$ and $v=\frac{x^2}2$: $\int_\eps^1x\log x=\big[\frac{x^2}2\log x\big]_\eps^1-\int_\eps^1\frac x2=-\frac{\eps^2}2\log\eps-\frac14+\frac{\eps^2}4\to-\frac14$. The integrand is continuous on $[0,1]$ once we set it to $0$ at $0$, so this is the Riemann integral.
:::

::: exercise
Show that $\int_0^1\frac{\d x}{x^3+1}=\frac13\log2+\frac{\pi}{3\sqrt3}$, and check the value in the figure.
:::

::: solution
$\frac1{x^3+1}=\frac{1/3}{x+1}+\frac{-\frac13x+\frac23}{x^2-x+1}$. Write $-\frac13x+\frac23=-\frac16(2x-1)+\frac12$ and $x^2-x+1=(x-\frac12)^2+\frac34$. A primitive is
$$
\frac13\log(x+1)-\frac16\log(x^2-x+1)+\frac1{\sqrt3}\arctan\frac{2x-1}{\sqrt3}.
$$
Between $0$ and $1$: $\frac13\log2-0+\frac1{\sqrt3}\big(\frac\pi6+\frac\pi6\big)=\frac13\log2+\frac\pi{3\sqrt3}\approx0.8356488$. The figure, with $a=0$ and $b=1$, shows the same number.
:::

::: exercise
Use the half-angle substitution to show that $\int_0^{\pi/2}\frac{\d x}{2+\cos x}=\frac{\pi}{3\sqrt3}$.
:::

::: solution
With $t=\tan\frac x2$, $t$ runs over $[0,1]$, $2+\cos x=\frac{3+t^2}{1+t^2}$ and $\d x=\frac{2\,\d t}{1+t^2}$. The integral becomes $\int_0^1\frac{2\,\d t}{3+t^2}=\frac2{\sqrt3}\arctan\frac1{\sqrt3}=\frac2{\sqrt3}\cdot\frac\pi6=\frac\pi{3\sqrt3}$. The substitution is valid because $x\mapsto\tan\frac x2$ is a $C^1$ bijection from $[0,\frac\pi2]$ onto $[0,1]$.
:::

::: exercise
Using Liouville's criterion, decide which of $x\,e^{-x^2}$ and $x^2e^{-x^2}$ has an elementary primitive.
:::

::: solution
For $x\,e^{-x^2}$, $R=-\frac12$ solves $R'-2xR=x$, and $-\frac12e^{-x^2}$ is a primitive. For $x^2e^{-x^2}$ we need $R'-2xR=x^2$. As in the proof above, $R$ has no poles, so it is a polynomial. Comparing degrees, $\deg R=1$, so $R=\alpha x+\beta$. Then $\alpha-2\alpha x^2-2\beta x=x^2$ forces $\alpha=-\frac12$, $\beta=0$, and then the constant term $\alpha=-\frac12$ should be $0$. So $x^2e^{-x^2}$ has no elementary primitive. Integrating by parts, $\int x^2e^{-x^2}=-\frac x2e^{-x^2}+\frac12\int e^{-x^2}$, which confirms this.
:::

::: exercise Central binomial coefficients
Show that $nI_nI_{n-1}=\frac\pi2$ for all $n\ge1$. Deduce that $\binom{2n}{n}4^{-n}\sim\frac1{\sqrt{\pi n}}$ as $n\to\infty$.
:::

::: solution
By the recursion, $nI_nI_{n-1}=(n-1)I_{n-2}I_{n-1}$, so this quantity is constant, equal to $1\cdot I_1I_0=\frac\pi2$. The formula for $I_{2n}$ reads $I_{2n}=\binom{2n}n4^{-n}\cdot\frac\pi2$. From $I_{2n+1}\le I_{2n}\le I_{2n-1}$ and $\frac{I_{2n-1}}{I_{2n+1}}\to1$ we get $I_{2n}\sim I_{2n+1}$, so $I_{2n}^2\sim I_{2n}I_{2n+1}=\frac{\pi}{2(2n+1)}\sim\frac\pi{4n}$. Hence $\binom{2n}n4^{-n}=\frac2\pi I_{2n}\sim\frac2\pi\sqrt{\frac\pi{4n}}=\frac1{\sqrt{\pi n}}$. In probability this is the chance that a fair coin tossed $2n$ times shows exactly $n$ heads.
:::
