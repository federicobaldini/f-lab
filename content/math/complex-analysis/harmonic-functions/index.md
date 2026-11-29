<script setup>
import DirichletLab from './components/DirichletLab.vue'
import ExitFigure from './components/ExitFigure.vue'
</script>

**A harmonic function on a disc is determined by its boundary values, through an explicit average, the Poisson integral, and every continuous boundary function arises this way.** Harmonic functions are the real parts of holomorphic functions, so they inherit the rigidity of complex analysis: mean values, the maximum principle, smoothness. They also solve the most basic boundary-value problem of physics: steady temperature, electrostatic potential, ideal flow. This module develops that theory on the disc, solves the Dirichlet problem there, proves Harnack's inequality and the Schwarz reflection principle, and shows that the Poisson kernel is the exit distribution of Brownian motion.

## Harmonic functions and conjugates

::: definition
A real function $u\in C^2(\Omega)$ on an open set $\Omega\subseteq\C$ is **harmonic** if $\Delta u=u_{xx}+u_{yy}=0$. A harmonic $v$ is a **harmonic conjugate** of $u$ if $u+iv$ is holomorphic.
:::

Real and imaginary parts of holomorphic functions are harmonic (holomorphy module). The converse holds on simply connected domains:

::: theorem
Let $\Omega$ be simply connected and $u$ harmonic on $\Omega$. Then $u=\Re f$ for some holomorphic $f$ on $\Omega$, unique up to adding an imaginary constant.
:::

::: proof
Let $g=u_x-iu_y$. Its real and imaginary parts are $C^1$ and satisfy the Cauchy–Riemann equations: $(u_x)_x=u_{xx}=-u_{yy}=(-u_y)_y$ by $\Delta u=0$, and $(u_x)_y=u_{xy}=-(-u_y)_x$. So $g$ is holomorphic. On a simply connected domain it has a primitive $F$ (contour-integrals module). Then $(\Re F)_x=\Re F'=u_x$ and $(\Re F)_y=-\Im F'=u_y$, so $\Re F-u$ is constant, and $f=F-\text{const}$ works. If $\Re f_1=\Re f_2$, then $f_1-f_2$ is holomorphic with zero real part, hence an imaginary constant.
:::

On $\C\setminus\{0\}$ the theorem fails for $u=\log|z|$: a conjugate would be a continuous branch of $\arg z$, which does not exist. Every disc is simply connected, so **every harmonic function is locally the real part of a holomorphic function**. In particular harmonic functions are $C^\infty$, even real-analytic. They satisfy the mean value property
$$
u(a)=\frac1{2\pi}\int_0^{2\pi}u(a+re^{it})\,\d t\qquad(\overline D(a,r)\subset\Omega),
$$
which is the real part of the mean value property of $f$ (Cauchy-formula module). By the first proof in the maximum-modulus module, the mean value property implies:

::: theorem Maximum principle
If $u$ is harmonic on a domain $\Omega$ and attains its maximum or minimum at an interior point, then $u$ is constant. If $\Omega$ is bounded and $u$ is continuous on $\overline\Omega$, then $\min_{\partial\Omega}u\le u\le\max_{\partial\Omega}u$ on $\Omega$.
:::

Consequently the **Dirichlet problem** (given continuous $h$ on $\partial\Omega$, find $u$ harmonic on $\Omega$ and continuous on $\overline\Omega$ with $u=h$ on $\partial\Omega$) has at most one solution: the difference of two solutions is harmonic with zero boundary values, hence $0$.

## The Poisson integral

For $z\in\D$ and $\zeta=e^{i\theta}$, the **Poisson kernel** is
$$
P(z,\zeta)=\frac{1-|z|^2}{|\zeta-z|^2}=\Re\frac{\zeta+z}{\zeta-z},\qquad P(re^{it},e^{i\theta})=\frac{1-r^2}{1-2r\cos(\theta-t)+r^2}.
$$
It is positive, harmonic in $z$ (the real part of a holomorphic function), and $\frac1{2\pi}\int_0^{2\pi}P(z,e^{i\theta})\,\d\theta=1$, because $\Re\frac{\zeta+z}{\zeta-z}=1+2\sum_{n\ge1}r^n\cos n(\theta-t)$ and the cosines integrate to $0$.

::: theorem Poisson formula and the Dirichlet problem on the disc
(a) If $u$ is harmonic on a neighbourhood of $\overline\D$, then $u(z)=\frac1{2\pi}\int_0^{2\pi}P(z,e^{i\theta})u(e^{i\theta})\,\d\theta$ for $z\in\D$.

(b) If $h$ is continuous on $\T$, then $u=P[h]$, defined by the same integral with $h$ in place of $u$, is harmonic on $\D$, and setting $u=h$ on $\T$ gives a continuous function on $\overline\D$.
:::

::: proof
(a) Write $u=\Re f$ near $\overline\D$. For $z\in\D$, apply the mean value property to $f\circ\varphi_{-z}$, where $\varphi_{-z}(w)=\frac{w+z}{1+\bar zw}$ is the disc automorphism with $\varphi_{-z}(0)=z$. This gives $f(z)=\frac1{2\pi}\int f(\varphi_{-z}(e^{is}))\,\d s$. Substituting $e^{i\theta}=\varphi_{-z}(e^{is})$, a computation gives $\d s=P(z,e^{i\theta})\,\d\theta$. Taking real parts gives the formula.

(b) $u$ is harmonic, since we may differentiate under the integral, and $P$ is harmonic in $z$. For continuity at $\zeta_0=e^{i\theta_0}$: given $\eps>0$, choose $\delta$ with $|h(\zeta)-h(\zeta_0)|<\eps$ for $|\zeta-\zeta_0|<\delta$. Since $P$ has integral $1$,
$$
|u(z)-h(\zeta_0)|\le\frac1{2\pi}\int_{|\zeta-\zeta_0|<\delta}P\,|h-h(\zeta_0)|\,\d\theta+\frac1{2\pi}\int_{|\zeta-\zeta_0|\ge\delta}P\,|h-h(\zeta_0)|\,\d\theta\le\eps+2\|h\|_\infty\sup_{|\zeta-\zeta_0|\ge\delta}P(z,\zeta).
$$
For $|z-\zeta_0|<\delta/2$ and $|\zeta-\zeta_0|\ge\delta$, $|\zeta-z|\ge\delta/2$, so $P(z,\zeta)\le\frac{4(1-|z|^2)}{\delta^2}\to0$ as $z\to\zeta_0$.
:::

So $\{P(\cdot r,\cdot)\}$ is an **approximate identity**: as $r\to1$ the kernel concentrates at one point, and $P[h](re^{it})\to h(e^{it})$. In Fourier terms, if $h(e^{i\theta})=\sum\hat h(n)e^{in\theta}$, then $P[h](re^{it})=\sum\hat h(n)r^{|n|}e^{int}$: the Poisson integral damps the $n$-th Fourier mode by $r^{|n|}$. This is **Abel summation** of the Fourier series, as in the Abel theorem of the power-series module.

<DirichletLab />

Things to try:

- **Smooth data.** With $\cos\theta+\frac12\sin3\theta$, the extension is the harmonic polynomial $\Re z+\frac12\Im z^3$. The profile at radius $r$ is $r\cos\theta+\frac12r^3\sin3\theta$: each mode shrinks by $r^{|n|}$.
- **No overshoot.** With the step, the profile tends to the step, and at the jumps it passes through $0$. It never leaves $[-1,1]$: the maximum principle forbids it.
- **Mean value.** Drag the knots. $u(0)$ always equals the mean of $h$, and the heat map has no hot spot inside: every local extremum of $u$ is on the circle.

### Harmonic measure and Brownian motion

For a fixed $z\in\D$, the measure $\omega_z=\frac1{2\pi}P(z,e^{i\theta})\,\d\theta$ on $\T$ is the **harmonic measure** of $\D$ seen from $z$: $u(z)=\int h\,\d\omega_z$. It has a probabilistic meaning, discovered by Kakutani (1944): **$\omega_z$ is the distribution of the point where Brownian motion started at $z$ first leaves $\D$.** So $P[h](z)$ is the expected value of $h$ at the exit point. Formally, $t\mapsto u(B_t)$ is a martingale when $u$ is harmonic (Itô's formula, since $\Delta u=0$), and optional stopping at the exit time gives $u(z)=\mathbb E_z[h(B_\tau)]$.

<ExitFigure />

The simulation uses the walk-on-spheres method of Muller (1956). It does not follow the path step by step. From the current point it jumps to the exit point from the largest disc that fits inside $\D$, which is uniformly distributed on that circle by symmetry, and repeats until it is within a tolerance of the boundary. For the unit disc this is exact up to that tolerance. The same method solves the Dirichlet problem on domains where no Poisson kernel is known, and the expected number of jumps grows only like the logarithm of the inverse tolerance.

## Harnack and Schwarz

::: theorem Harnack’s inequality
Let $u\ge0$ be harmonic on a neighbourhood of $\overline D(a,R)$. For $|z-a|=r<R$,
$$
\frac{R-r}{R+r}\,u(a)\le u(z)\le\frac{R+r}{R-r}\,u(a).
$$
:::

::: proof
Scale to $a=0$, $R=1$. For $|z|=r$, $\frac{1-r}{1+r}\le P(z,\zeta)=\frac{1-r^2}{|\zeta-z|^2}\le\frac{1+r}{1-r}$, since $1-r\le|\zeta-z|\le1+r$. Multiply by $u(\zeta)\ge0$, integrate, and use $u(0)=\frac1{2\pi}\int u$.
:::

::: corollary Harnack’s principle
Let $u_1\le u_2\le\cdots$ be harmonic on a domain $\Omega$. Then either $u_n\to\infty$ locally uniformly, or $u_n$ converges locally uniformly to a harmonic function.
:::

::: proof
Apply Harnack's inequality to $u_n-u_m\ge0$ ($n\ge m$) on discs. If $u_n(a)$ converges at one point, then $u_n-u_m$ is small on a disc around $a$, and the set of points where $u_n$ converges is open. Its complement, where $u_n\to\infty$, is open by the left inequality. $\Omega$ is connected, so one of the two sets is empty. The limit has the mean value property on small circles, and it is harmonic by the converse below.
:::

::: theorem Converse of the mean value property
A continuous function $u$ on $\Omega$ that satisfies the mean value property on all sufficiently small circles is harmonic.
:::

::: proof
On a disc $\overline D\subset\Omega$, let $v=P[u|_{\partial D}]$, transported to $D$ by translation and scaling. Then $u-v$ is continuous on $\overline D$, vanishes on $\partial D$, and has the small-circle mean value property inside. The first proof of the maximum principle uses only this property, so $u-v\le0$ and $v-u\le0$. Hence $u=v$ is harmonic on $D$.
:::

::: theorem Schwarz reflection principle
Let $\Omega$ be a domain symmetric under $z\mapsto\bar z$, $\Omega^+=\Omega\cap\{\Im z>0\}$, and $I=\Omega\cap\R$. If $f$ is continuous on $\Omega^+\cup I$, holomorphic on $\Omega^+$, and real on $I$, then $F(z)=f(z)$ on $\Omega^+\cup I$, $F(z)=\overline{f(\bar z)}$ for $\Im z<0$ defines a holomorphic function on $\Omega$.
:::

::: proof
Let $v=\Im f$, extended by $v(z)=-v(\bar z)$ to $\Omega$. It is continuous, with $v=0$ on $I$. It satisfies the mean value property on small circles centred off $\R$ (harmonicity), and on circles centred on $I$ (by the odd symmetry, both sides equal $0$). By the converse of the mean value property, $v$ is harmonic on $\Omega$. On a disc $D$ centred on $I$, let $g$ be holomorphic with $\Im g=v$ (theorem above), normalised so that $\Re g=\Re f$ at one point of $D^+$. Then $g-f$ is holomorphic on $D^+$ with zero imaginary part, hence a real constant, which is zero. So $g=f$ on $D^+$. The function $\overline{g(\bar z)}$ is holomorphic with imaginary part $-v(\bar z)=v(z)$, and it agrees with $g$ on $D\cap\R$ (where $g$ is real), so it is $g$. So $g=F$ on $D$, and $F$ is holomorphic.
:::

Composing with Möbius maps gives reflection across circular arcs. This is the tool behind the extension of a Riemann map across straight sides in the Schwarz–Christoffel formula.

## Exercises

::: exercise
Find a harmonic conjugate of $u(x,y)=e^x\cos y+x^2-y^2$, and the holomorphic function $f$ with $\Re f=u$ and $f(0)=1$.
:::

::: solution
$u=\Re(e^z+z^2)$, so $v=e^x\sin y+2xy$ (plus a constant), and $f(z)=e^z+z^2$, which already satisfies $f(0)=1$.
:::

::: exercise
Solve the Dirichlet problem on $\D$ with boundary data $h(e^{i\theta})=\cos^2\theta$.
:::

::: solution
$\cos^2\theta=\frac12+\frac12\cos2\theta$, and each Fourier mode is damped by $r^{|n|}$: $u=\frac12+\frac12r^2\cos2\theta=\frac12+\frac12\Re z^2=\frac12+\frac12(x^2-y^2)$. It is harmonic and has the right boundary values.
:::

::: exercise Reading the figure
In the Brownian-motion figure, put $z$ at $0.8$ on the real axis. Predict the height of the peak of the exit density at $\theta=0$ and the probability of exiting in the left half-circle.
:::

::: solution
$P(0.8,1)/2\pi=\frac{1-0.64}{(1-0.8)^2}\cdot\frac1{2\pi}=\frac9{2\pi}\approx1.43$. For the left half-circle, rotate by $-\frac\pi2$: the left arc becomes the upper arc, and $z$ becomes $-0.8i$. The step preset gives the harmonic extension of $\pm1$ on the upper and lower arcs, $u=\frac2\pi\arctan2(2y,1-|z|^2)$, so the harmonic measure of the upper arc is $\frac{1+u}2$. At $-0.8i$, $u=\frac2\pi\arctan2(-1.6,0.36)\approx-0.859$, so the probability is about $0.070$.
:::

::: exercise
Show that a harmonic function on $\C$ that is bounded below is constant (Liouville for harmonic functions).
:::

::: solution
Adding a constant, assume $u\ge0$. Harnack on $D(0,R)$ with $|z|=r$: $\frac{R-r}{R+r}u(0)\le u(z)\le\frac{R+r}{R-r}u(0)$. Let $R\to\infty$: $u(z)=u(0)$.
:::

::: exercise Research direction: Dirichlet on general domains
Perron's method defines, for any bounded domain $\Omega$ and continuous $h$ on $\partial\Omega$, the supremum of all subharmonic functions lying below $h$ on the boundary. Explain why this supremum is harmonic (use Harnack's principle), and give an example of a domain where it fails to attain the boundary values (consider the punctured disc).
:::

::: solution
The family is closed under maxima and under replacing a function by its Poisson integral on a small disc (harmonic lifting). An increasing sequence from the family, lifted on a fixed disc, converges to a harmonic function by Harnack's principle, and that limit agrees with the supremum. On the punctured disc $\D\setminus\{0\}$ with $h=0$ on $\T$ and $h(0)=1$, the only candidate harmonic function is $0$: a harmonic function bounded near an isolated point extends harmonically across it (removable singularity theorem for harmonic functions). So the boundary value $1$ at $0$ is not attained, and $0$ is an **irregular** boundary point. Regularity is characterised by Wiener's criterion, or equivalently by Brownian motion: $a$ is regular iff Brownian motion started at $a$ leaves $\Omega$ immediately.
:::
