<script setup>
import HalfPlaneLab from './components/HalfPlaneLab.vue'
import SquareSeries from './components/SquareSeries.vue'
</script>

**The integral of a function around a cycle sees only one coefficient at each singularity: the coefficient of $(z-a)^{-1}$, the residue.** All other Laurent terms have primitives and integrate to zero. The residue theorem turns this into a formula: the integral is $2\pi i$ times the sum of residues, each weighted by a winding number. This module proves it and shows how to compute residues. It then uses the theorem to evaluate real integrals that have no elementary primitive and to sum series. In every application the work is the same: choose a contour, and show that the part you do not want tends to zero.

## Residues

::: definition
Let $a$ be an isolated singularity of $f$, with Laurent series $\sum c_n(z-a)^n$ on $D^*(a,r)$. The **residue** of $f$ at $a$ is $\Res_af=c_{-1}$. By the coefficient formula of the Laurent module,
$$
\Res_af=\frac1{2\pi i}\oint_{|z-a|=\rho}f(z)\,\d z\qquad(0<\rho<r).
$$
:::

At a removable singularity the residue is $0$. At an essential singularity it must be read off the Laurent series. For instance $\Res_0e^{1/z}=1$, since $e^{1/z}=1+\frac1z+\cdots$. At poles there are formulas that avoid computing the whole series:

::: proposition Computing residues
1. If $a$ is a simple pole, $\Res_af=\lim_{z\to a}(z-a)f(z)$.
2. If $a$ is a pole of order at most $m$, then $\displaystyle\Res_af=\frac1{(m-1)!}\lim_{z\to a}\frac{\d^{m-1}}{\d z^{m-1}}\Big[(z-a)^mf(z)\Big]$.
3. If $g,h$ are holomorphic near $a$, with $h(a)=0\ne h'(a)$, then $\Res_a\frac gh=\frac{g(a)}{h'(a)}$.
:::

::: proof
(2) $(z-a)^mf(z)=\sum_{n\ge-m}c_n(z-a)^{n+m}$ is holomorphic near $a$, and $c_{-1}$ is its coefficient of $(z-a)^{m-1}$, which is the $(m-1)$-th derivative at $a$ divided by $(m-1)!$. (1) is the case $m=1$. (3) $\frac gh$ has at most a simple pole at $a$, and $(z-a)\frac{g(z)}{h(z)}=\frac{g(z)}{(h(z)-h(a))/(z-a)}\to\frac{g(a)}{h'(a)}$.
:::

::: example
$\Res_i\frac1{1+z^2}=\frac1{2i}$ by (3). $\Res_0\frac{e^z}{z^3}=\frac12$ by (2), or directly from $e^z=1+z+\frac{z^2}2+\cdots$. $\Res_n\pi\cot\pi z=\frac{\pi\cos\pi n}{\pi\cos\pi n}=1$ for every $n\in\Z$ by (3). This last example is the one that turns residues into sums.
:::

## The residue theorem

::: theorem Residue theorem
Let $\Omega$ be open, $S\subset\Omega$ a finite set, and $f$ holomorphic on $\Omega\setminus S$. Let $\Gamma$ be a cycle in $\Omega\setminus S$ that is null-homologous in $\Omega$. Then
$$
\frac1{2\pi i}\oint_\Gamma f(z)\,\d z=\sum_{a\in S}n(\Gamma,a)\Res_af .
$$
:::

::: proof
For each $a\in S$ let $P_a(z)=\sum_{n\ge1}c^{(a)}_{-n}(z-a)^{-n}$ be the principal part of $f$ at $a$. It converges on $\C\setminus\{a\}$ (its Laurent series in $1/(z-a)$ has infinite radius), so $P_a$ is holomorphic there. Then $g=f-\sum_{a\in S}P_a$ has only removable singularities in $S$, so it extends to a holomorphic function on $\Omega$, and $\oint_\Gamma g=0$ by Cauchy's theorem (homology version). For each $a$, the series $P_a$ converges uniformly on the compact set $\Gamma^*$, so it can be integrated term by term. The terms with $n\ge2$ have primitives on $\C\setminus\{a\}$ and integrate to $0$, while the term $c_{-1}^{(a)}(z-a)^{-1}$ gives $2\pi i\,n(\Gamma,a)\,c_{-1}^{(a)}$.
:::

The theorem also holds when $S$ is infinite but has no accumulation point in $\Omega$. Only finitely many $a\in S$ have $n(\Gamma,a)\ne0$, since $\{z:n(\Gamma,z)\ne0\}\cup\Gamma^*$ is a compact subset of $\Omega$. For the polygon lab of the contour-integrals module this is exactly its proposition, with $c_k$ the residue at a simple pole $a_k$.

## Real integrals

The method: complete the real segment $[-R,R]$ to a closed contour, apply the residue theorem, and show that the added part tends to $0$ as $R\to\infty$.

### Rational functions

::: proposition
Let $P,Q$ be polynomials with $\deg Q\ge\deg P+2$ and no real zeros of $Q$. Then
$$
\int_{-\infty}^{\infty}\frac{P(x)}{Q(x)}\,\d x=2\pi i\sum_{\Im a>0}\Res_a\frac PQ .
$$
:::

::: proof
Let $\gamma_R$ be the segment $[-R,R]$ followed by the half-circle $C_R^+:\ \theta\mapsto Re^{i\theta}$, $0\le\theta\le\pi$. For $R$ larger than the moduli of all zeros of $Q$, the residue theorem gives $\oint_{\gamma_R}P/Q=2\pi i\sum_{\Im a>0}\Res_a$, independently of $R$. Since $|P(z)/Q(z)|\le K|z|^{-2}$ for large $|z|$, the ML inequality gives $\big|\int_{C_R^+}P/Q\big|\le\pi R\cdot KR^{-2}\to0$. The integral converges absolutely, so it is the limit of $\int_{-R}^R$.
:::

For $\frac1{1+x^4}$, the poles in the upper half-plane are $e^{i\pi/4}$ and $e^{3i\pi/4}$. With $\Res_a\frac1{1+z^4}=\frac1{4a^3}=-\frac a4$, the integral is $-\frac{2\pi i}4\big(e^{i\pi/4}+e^{3i\pi/4}\big)=-\frac{\pi i}2\cdot i\sqrt2=\frac\pi{\sqrt2}$.

<HalfPlaneLab />

Things to try:

- **The identity holds for every $R$.** With $\frac1{1+z^4}$, move $R$: the segment and arc integrals both change, but their sum stays exactly $2\pi i\sum\Res$ once $R>1$. For $R<1$ no pole is enclosed and the sum is $0$.
- **The arc must vanish.** The log–log plot shows the arc integral decaying like $R^{-3}$, under the ML bound. With $\frac z{1+z^2}$ the degree condition fails by one. The arc integral tends to $i\pi$, not $0$, and $\int_{-R}^R\frac x{1+x^2}\d x=0$ (an odd function) is not $2\pi i\sum\Res=i\pi$.
- **Which half-plane.** With $\frac{e^{ikz}}{1+z^2}$, make $k$ negative. The arc integral now grows like $e^{|k|R}$, and closing upward is useless. The limit of the segment integral is $\pi e^{-|k|}$, the value obtained by closing in the lower half-plane.

### Fourier integrals and Jordan’s lemma

For $\int\frac{\cos kx}{1+x^2}\,\d x$ the integrand $\frac{\cos kz}{1+z^2}$ grows like $e^{|k||\Im z|}$ in both half-planes. The trick is to integrate $\frac{e^{ikz}}{1+z^2}$ instead and take the real part at the end. For $k>0$, $|e^{ikz}|=e^{-k\Im z}\le1$ in the upper half-plane.

::: lemma Jordan’s lemma
Let $k>0$, and let $g$ be continuous on $C_R^+$ with $|g|\le M(R)$ there. Then
$$
\Big|\int_{C_R^+}g(z)e^{ikz}\,\d z\Big|\le\frac{\pi M(R)}k .
$$
:::

::: proof
With $z=Re^{i\theta}$, $|e^{ikz}|=e^{-kR\sin\theta}$ and $|\d z|=R\,\d\theta$. On $[0,\frac\pi2]$, $\sin\theta\ge\frac{2\theta}\pi$ by concavity. So
$$
\int_0^\pi e^{-kR\sin\theta}R\,\d\theta=2R\int_0^{\pi/2}e^{-kR\sin\theta}\,\d\theta\le2R\int_0^{\pi/2}e^{-2kR\theta/\pi}\,\d\theta<\frac\pi k .
$$
:::

The ML inequality would give the bound $\pi RM(R)$. Jordan's lemma saves a factor of $R$, so $M(R)\to0$ suffices, rather than $RM(R)\to0$. For $g=\frac1{1+z^2}$ and $k>0$, the only enclosed pole is $i$, with residue $\frac{e^{-k}}{2i}$. Hence
$$
\int_{-\infty}^\infty\frac{\cos kx}{1+x^2}\,\d x=\Re\Big(2\pi i\cdot\frac{e^{-k}}{2i}\Big)=\pi e^{-|k|},
$$
where $k<0$ follows by symmetry ($\cos$ is even), or by closing in the lower half-plane. The answer is not smooth at $k=0$. This reflects the fact that $\frac1{1+x^2}$ decays only like $x^{-2}$: the smoothness of a Fourier transform is governed by the decay of the function, and its decay by the smoothness and analyticity of the function.

### Trigonometric integrals

An integral $\int_0^{2\pi}R(\cos\theta,\sin\theta)\,\d\theta$, with $R$ rational, is a contour integral over the unit circle already. Put $z=e^{i\theta}$, $\cos\theta=\frac12(z+z^{-1})$, $\sin\theta=\frac1{2i}(z-z^{-1})$ and $\d\theta=\frac{\d z}{iz}$.

::: example
For $a>1$,
$$
\int_0^{2\pi}\frac{\d\theta}{a+\cos\theta}=\oint_{|z|=1}\frac{2\,\d z}{i(z^2+2az+1)}=\frac{2\pi}{\sqrt{a^2-1}}.
$$
The roots of $z^2+2az+1$ are $z_\pm=-a\pm\sqrt{a^2-1}$. Their product is $1$ and $|z_-|>1$, so only $z_+$ lies inside the circle. The residue there is $\frac2i\cdot\frac1{z_+-z_-}=\frac1{i\sqrt{a^2-1}}$, and multiplying by $2\pi i$ gives the result.
:::

### Poles on the contour

::: lemma Small arcs
Let $a$ be a simple pole of $f$, and let $C_\eps$ be an arc of the circle $|z-a|=\eps$ of angle $\alpha$, traversed counter-clockwise. Then $\int_{C_\eps}f\,\d z\to i\alpha\Res_af$ as $\eps\to0$.
:::

::: proof
Write $f=\frac c{z-a}+g$ with $g$ holomorphic near $a$, hence bounded by some $K$. Then $\int_{C_\eps}\frac{c\,\d z}{z-a}=ic\alpha$ exactly, and $\big|\int_{C_\eps}g\big|\le K\alpha\eps\to0$.
:::

::: example The Dirichlet integral
$\displaystyle\int_0^\infty\frac{\sin x}x\,\d x=\frac\pi2$. Integrate $f(z)=\frac{e^{iz}}z$ over the contour made of $[-R,-\eps]$, the upper half-circle of radius $\eps$ around $0$ traversed clockwise, $[\eps,R]$, and $C_R^+$. It encloses no pole, so the total is $0$. On $C_R^+$, Jordan's lemma with $M(R)=\frac1R$ gives a contribution of at most $\frac\pi R$. The small half-circle is traversed clockwise, so it contributes $-i\pi\Res_0f=-i\pi$ in the limit. The two segments combine to $\int_\eps^R\frac{e^{ix}-e^{-ix}}x\,\d x=2i\int_\eps^R\frac{\sin x}x\,\d x$. Letting $\eps\to0$ and $R\to\infty$ gives $2i\int_0^\infty\frac{\sin x}x\,\d x-i\pi=0$.
:::

Note that $\frac{\sin x}x$ is not absolutely integrable on $(0,\infty)$, so the result is an improper Riemann integral (see the improper-integrals module).

### Branch cuts

::: example A keyhole contour
For $0<s<1$,
$$
\int_0^\infty\frac{x^{s-1}}{1+x}\,\d x=\frac\pi{\sin\pi s}.
$$
:::

::: proof
On $\C\setminus[0,\infty)$ use the branch $z^{s-1}=e^{(s-1)\log z}$ with $\arg z\in(0,2\pi)$, and let $f(z)=\frac{z^{s-1}}{1+z}$. Its only pole is $-1=e^{i\pi}$, with residue $e^{i\pi(s-1)}$. Take the keyhole contour: the ray segment from $\eps$ to $R$ at angle $\delta$, the circle $|z|=R$ counter-clockwise to angle $2\pi-\delta$, the ray segment back from $R$ to $\eps$ at angle $2\pi-\delta$, and the circle $|z|=\eps$ clockwise. It encloses $-1$ once. As $\delta\to0$ the boundary values of the branch converge uniformly on $[\eps,R]$: to $x^{s-1}$ from above, and to $x^{s-1}e^{2\pi i(s-1)}$ from below. On the circles, $|f|\le\frac{R^{s-1}}{R-1}$ and $|f|\le\frac{\eps^{s-1}}{1-\eps}$, so by ML the circle integrals are $O(R^{s-1})$ and $O(\eps^s)$, and both tend to $0$ because $0<s<1$. Writing $I$ for the integral, this gives
$$
\big(1-e^{2\pi i(s-1)}\big)I=2\pi i\,e^{i\pi(s-1)},\qquad I=\frac{2\pi i\,e^{i\pi(s-1)}}{1-e^{2\pi is}}=\frac{-2\pi i}{e^{-i\pi s}-e^{i\pi s}}=\frac\pi{\sin\pi s}.
$$
:::

## Summing series

$\pi\cot\pi z$ has a simple pole with residue $1$ at every integer. Multiplying it by $f$ and integrating over a large contour therefore produces $\sum f(n)$, plus the residues at the poles of $f$.

::: lemma
Let $C_N$ be the boundary of the square with vertices $(N+\frac12)(\pm1\pm i)$. Then $|\pi\cot\pi z|\le\pi\coth\frac\pi2$ on $C_N$, for every $N\ge0$.
:::

::: proof
For $z=x+iy$, $|\cos\pi z|^2=\cos^2\pi x+\sinh^2\pi y\le\cosh^2\pi y$ and $|\sin\pi z|^2=\sin^2\pi x+\sinh^2\pi y$. On the horizontal sides, $|y|=N+\frac12\ge\frac12$, so $|\cot\pi z|\le\coth\pi|y|\le\coth\frac\pi2$. On the vertical sides $x=\pm(N+\frac12)$, $\cos\pi x=0$ and $\sin^2\pi x=1$, so $|\cot\pi z|=\frac{|\sinh\pi y|}{\cosh\pi y}\le1<\coth\frac\pi2$.
:::

::: theorem
Let $f$ be meromorphic on $\C$ with finitely many poles, none of them at an integer, and $|f(z)|\le K|z|^{-2}$ for large $|z|$. Then
$$
\sum_{n\in\Z}f(n)=-\sum_{a\text{ pole of }f}\Res_a\big(\pi\cot(\pi z)f(z)\big).
$$
If $f$ has a pole at some integers, the same holds with the sum taken over the other integers and the residues at all poles of $f$ (integers included).
:::

::: proof
For large $N$, $C_N$ encloses all poles of $f$, and the residue theorem gives
$$
\frac1{2\pi i}\oint_{C_N}\pi\cot(\pi z)f(z)\,\d z=\sum_{|n|\le N}f(n)+\sum_a\Res_a\big(\pi\cot(\pi z)f(z)\big).
$$
By the lemma and ML, the left side is at most $\frac1{2\pi}\cdot8(N+\frac12)\cdot\pi\coth\frac\pi2\cdot K(N+\frac12)^{-2}\to0$. The series converges absolutely, so its symmetric partial sums converge to its sum.
:::

For $f(z)=\frac1{z^2}$ the pole is at the integer $0$, where $\pi z\cot\pi z=1-\frac{(\pi z)^2}3-\cdots$ gives $\Res_0\frac{\pi\cot\pi z}{z^2}=-\frac{\pi^2}3$. Hence $\sum_{n\ne0}\frac1{n^2}=\frac{\pi^2}3$, i.e.
$$
\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6 .
$$

<SquareSeries />

::: remark Partial fractions of the cotangent
The same argument applied to $\frac{\pi\cot\pi z}{z-w}$, for fixed $w\notin\Z$, gives the partial-fraction expansion $\pi\cot\pi w=\frac1w+\sum_{n\ge1}\frac{2w}{w^2-n^2}$, i.e. the decomposition of $\pi\cot\pi w$ into its principal parts. (Here $\frac1{z-w}$ decays only like $|z|^{-1}$, but pairing $n$ with $-n$ restores convergence.) Comparing its Taylor coefficients at $0$ with those of $\pi w\cot\pi w$ gives all values $\zeta(2k)$ as rational multiples of $\pi^{2k}$, in terms of Bernoulli numbers. The gamma-and-zeta module takes this further.
:::

## Exercises

::: exercise
Compute (a) $\Res_i\frac1{(z^2+1)^2}$; (b) $\Res_0\frac1{z\sin z}$; (c) $\Res_0\cot z$; (d) $\Res_0z^2\sin\frac1z$.
:::

::: solution
(a) Write $\frac1{(z^2+1)^2}=\frac{(z+i)^{-2}}{(z-i)^2}$. By formula (2) with $m=2$, the residue is $\frac{\d}{\d z}(z+i)^{-2}\big|_{i}=-2(2i)^{-3}=-\frac{2}{-8i}=-\frac i4$. (b) $z\sin z$ is even, so $\frac1{z\sin z}$ is even and its Laurent series has only even powers: the residue is $0$. (c) $\frac{\cos z}{\sin z}$ with a simple zero of $\sin$: $\frac{\cos0}{\cos0}=1$. (d) $z^2\sin\frac1z=z-\frac1{6z}+\cdots$, so the residue is $-\frac16$.
:::

::: exercise
Show that $\displaystyle\int_0^\infty\frac{\d x}{(1+x^2)^2}=\frac\pi4$.
:::

::: solution
The integrand is even, so the integral is half of $\int_{\R}$. By the proposition on rational functions this equals $\frac12\cdot2\pi i\Res_i\frac1{(1+z^2)^2}=\pi i\cdot\big(-\frac i4\big)=\frac\pi4$, using exercise 1(a).
:::

::: exercise Reading the lab
In the lab, choose $\frac z{1+z^2}$. Explain why the arc integral tends to $i\pi$ and not to $0$, and why its distance from $i\pi$ decays like $R^{-2}$.
:::

::: solution
For $|z|>1$, $\frac z{1+z^2}=\frac1z\cdot\frac1{1+z^{-2}}=\frac1z-\frac1{z^3}+\cdots$. Over $C_R^+$, $\int\frac{\d z}z=i\pi$ exactly, and the remainder is $O(|z|^{-3})$ on a path of length $\pi R$, so its integral is $O(R^{-2})$. The lab's sum stays at $2\pi i\cdot\frac12=i\pi$ (the residue at $i$), while the segment integral is $0$ by oddness.
:::

::: exercise
Using $\pi z\cot\pi z=1-\frac{(\pi z)^2}3-\frac{(\pi z)^4}{45}-\cdots$, show that $\sum_{n\ge1}\frac1{n^4}=\frac{\pi^4}{90}$.
:::

::: solution
$\frac{\pi\cot\pi z}{z^4}=\frac1{z^5}\big(1-\frac{\pi^2z^2}3-\frac{\pi^4z^4}{45}-\cdots\big)$ has residue $-\frac{\pi^4}{45}$ at $0$. By the theorem, $\sum_{n\ne0}\frac1{n^4}=\frac{\pi^4}{45}$, and by symmetry $\sum_{n\ge1}\frac1{n^4}=\frac{\pi^4}{90}$.
:::

::: exercise The reflection formula
Assume the Beta-integral identity $\Gamma(s)\Gamma(1-s)=\int_0^\infty\frac{t^{s-1}}{1+t}\,\d t$ for $0<s<1$ (it follows from $\Gamma(s)\Gamma(1-s)=\int_0^\infty\!\!\int_0^\infty x^{s-1}y^{-s}e^{-x-y}\,\d x\,\d y$ and the substitution $x=ty$). Deduce $\Gamma(s)\Gamma(1-s)=\frac\pi{\sin\pi s}$ for $0<s<1$, and explain why it then holds for all $s\in\C\setminus\Z$.
:::

::: solution
By the keyhole example, the integral equals $\frac\pi{\sin\pi s}$. Both sides are meromorphic on $\C$ with poles only at the integers. $\Gamma$ is meromorphic with poles at $0,-1,-2,\dots$, so $\Gamma(s)\Gamma(1-s)$ has poles only at integers, and so does $\frac\pi{\sin\pi s}$. They agree on the interval $(0,1)$, which has accumulation points in the connected set $\C\setminus\Z$. By the identity theorem they agree on all of $\C\setminus\Z$.
:::
