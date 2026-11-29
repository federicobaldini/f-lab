<script setup>
import LocalLinearization from './components/LocalLinearization.vue'
</script>

The definition of the complex derivative looks the same as the real one. It is a much stronger condition. A map $\R^2\to\R^2$ is differentiable when it looks *linear* at small scales. It is complex-differentiable when it looks like a **rotation followed by a scaling**. This module makes that precise and derives the Cauchy–Riemann equations and Wirtinger calculus from it. It also shows exactly where the analogy with real analysis breaks down.

## The complex derivative

::: definition
Let $\Omega\subseteq\C$ be open and $f:\Omega\to\C$. $f$ is **complex-differentiable** at $z_0\in\Omega$ if
$$
f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}{h}
$$
exists, with $h\to0$ in $\C$. $f$ is **holomorphic** on $\Omega$ if it is complex-differentiable at every point of $\Omega$. A function holomorphic on all of $\C$ is **entire**.
:::

Equivalently, $f(z_0+h)=f(z_0)+f'(z_0)h+o(|h|)$. The usual algebra carries over verbatim: differentiability implies continuity, and the sum, product, quotient and chain rules hold with the same proofs. Hence polynomials are entire with $(z^n)'=nz^{n-1}$, and rational functions are holomorphic off their poles.

::: example Conjugation is nowhere complex-differentiable
For $f(z)=\bar z$ the difference quotient is $\bar h/h$. It equals $1$ for real $h$ and $-1$ for imaginary $h$, so the limit does not exist at any point, although $f$ is a smooth isometry of $\R^2$.
:::

The difference between "smooth" and "holomorphic" is a condition on the derivative as a *linear map*.

## Cauchy–Riemann as ℂ-linearity

Identify $\C=\R^2$. Recall that $f$ is **real-differentiable** (Fréchet) at $z_0$ if there is an $\R$-linear map $Df(z_0):\R^2\to\R^2$ with $f(z_0+h)=f(z_0)+Df(z_0)h+o(|h|)$. Its matrix is the Jacobian $\left(\begin{smallmatrix}u_x&u_y\\v_x&v_y\end{smallmatrix}\right)$, where $u=\Re f$ and $v=\Im f$.

::: theorem Cauchy–Riemann
Let $f=u+iv$. The following are equivalent:

1. $f$ is complex-differentiable at $z_0$;
2. $f$ is real-differentiable at $z_0$ and $Df(z_0)$ is $\C$-linear;
3. $f$ is real-differentiable at $z_0$ and
$$
u_x=v_y,\qquad u_y=-v_x \qquad\text{at } z_0.
$$

In this case $f'(z_0)=u_x+iv_x=f_x(z_0)=-i\,f_y(z_0)$.
:::

::: proof
(1)⇒(2): $h\mapsto f'(z_0)h$ is $\C$-linear, and the defining expansion says it is the real derivative.
(2)⇒(1): a $\C$-linear map $\C\to\C$ is multiplication by some $a\in\C$. Then $f(z_0+h)-f(z_0)-ah=o(|h|)$, which is complex differentiability with $f'(z_0)=a$.
(2)⇔(3): by the matrix model of $\C$ in the first module, a real $2\times2$ matrix is $\C$-linear iff it has the form $\left(\begin{smallmatrix}a&-b\\b&a\end{smallmatrix}\right)$, i.e. iff $u_x=v_y$ and $u_y=-v_x$. The formula for $f'$ is the first column: $f'(z_0)=a+ib=u_x+iv_x$.
:::

::: corollary
If $u,v\in C^1(\Omega)$ satisfy the Cauchy–Riemann equations on $\Omega$, then $f=u+iv$ is holomorphic on $\Omega$.
:::

::: proof
Continuous partial derivatives imply real differentiability, so the theorem applies at every point.
:::

The hypothesis of real differentiability in (3) cannot be dropped. The existence of partial derivatives satisfying the equations is far weaker:

::: example Cauchy–Riemann without continuity
Let $f(z)=e^{-z^{-4}}$ for $z\neq0$ and $f(0)=0$. On the real and imaginary axes $z^4=x^4$ or $y^4$, so $f$ restricted to each axis is the real function $e^{-t^{-4}}$ (extended by $0$), which is smooth with all derivatives $0$ at the origin. Hence $u_x=u_y=v_x=v_y=0$ at $0$. Away from $0$, $f$ is holomorphic. So the Cauchy–Riemann equations hold **at every point of $\C$**. But on the diagonal $z=re^{i\pi/4}$ we have $z^{4}=-r^4$ and $f(z)=e^{r^{-4}}\to\infty$. So $f$ is not even continuous at $0$.
:::

::: example Continuity is not enough at a single point
$f(x+iy)=\sqrt{|xy|}$ is continuous, and it satisfies the Cauchy–Riemann equations at $0$ (all four partials vanish). It is not complex-differentiable there: along $h=t(1+i)$ the quotient is $|t|/\big(t(1+i)\big)$, which has no limit.
:::

::: theorem Looman–Menchoff
If $f$ is **continuous** on an open set $\Omega$, its partial derivatives exist at **every** point of $\Omega$, and they satisfy the Cauchy–Riemann equations everywhere in $\Omega$, then $f$ is holomorphic on $\Omega$.
:::

The proof requires the Baire category theorem and some real-variable theory. See Gray–Morris (1978) for a complete and readable account. The two examples above show that neither hypothesis can be weakened to hold only at one point or without continuity.

## Wirtinger calculus

Any $\R$-linear map $A:\C\to\C$ can be written uniquely as
$$
Ah=\alpha h+\beta\bar h,\qquad \alpha=\tfrac12\big(A(1)-iA(i)\big),\quad \beta=\tfrac12\big(A(1)+iA(i)\big).
$$
Indeed $\{h,\bar h\}$ is a $\C$-basis of the $\C$-vector space of $\R$-linear maps $\C\to\C$, which has complex dimension $2$. $A$ is $\C$-linear iff $\beta=0$, and *anti*-linear iff $\alpha=0$. Applied to $A=Df(z_0)$, with $A(1)=f_x$ and $A(i)=f_y$:

::: definition Wirtinger derivatives
$$
\partial f=\frac{\partial f}{\partial z}:=\frac12\big(f_x-i f_y\big),\qquad \dbar f=\frac{\partial f}{\partial\bar z}:=\frac12\big(f_x+i f_y\big),
$$
so that $Df(z_0)h=\partial f(z_0)\,h+\dbar f(z_0)\,\bar h$.
:::

::: proposition
For $f$ real-differentiable at $z_0$:

1. $f$ is complex-differentiable at $z_0$ $\iff$ $\dbar f(z_0)=0$, and then $f'(z_0)=\partial f(z_0)$.
2. $\det Df(z_0)=|\partial f|^2-|\dbar f|^2$.
3. $\partial z=1,\ \dbar z=0,\ \partial\bar z=0,\ \dbar\bar z=1$; $\;\overline{\partial f}=\dbar\bar f$; and $\partial,\dbar$ obey the Leibniz and chain rules, e.g. $\dbar(g\circ f)=(\partial g\circ f)\,\dbar f+(\dbar g\circ f)\,\overline{\partial f}$.
4. $\Delta=\partial_x^2+\partial_y^2=4\,\partial\dbar$ on $C^2$ functions.
:::

::: proof
(1) is the theorem above in this notation. (2): write $\partial f=a$ and $\dbar f=b$. Expanding $h\mapsto ah+b\bar h$ in the basis $(1,i)$ gives a matrix with determinant $|a|^2-|b|^2$. (3) and (4) are direct computations from the definitions.
:::

Wirtinger calculus lets one treat $z$ and $\bar z$ *as if* they were independent variables. For example, $f(z)=|z|^2=z\bar z$ has $\dbar f=z$. It is complex-differentiable **only at $z=0$**, so it is holomorphic nowhere, since holomorphy is a condition on open sets.

## Geometry: rotation and scaling, and conformality

At a point where $\dbar f=0$ and $f'(z_0)=re^{i\theta}\neq0$, the derivative $Df(z_0)$ is a rotation by $\theta$ composed with a dilation by $r$. Needham calls this the **amplitwist**. Infinitesimal squares go to squares and circles to circles. In general, $Df(z_0)$ maps the unit circle onto an ellipse with semi-axes $|\partial f|+|\dbar f|$ and $\big||\partial f|-|\dbar f|\big|$.

<LocalLinearization />

::: theorem Conformality
Let $f$ be complex-differentiable at $z_0$ with $f'(z_0)\ne0$. If $\gamma_1,\gamma_2$ are curves with $\gamma_k(0)=z_0$ that are differentiable at $0$ with $\gamma_k'(0)\neq0$, then the oriented angle from $(f\circ\gamma_1)'(0)$ to $(f\circ\gamma_2)'(0)$ equals the oriented angle from $\gamma_1'(0)$ to $\gamma_2'(0)$.
:::

::: proof
By the chain rule $(f\circ\gamma_k)'(0)=f'(z_0)\gamma_k'(0)$. Then $\arg\frac{(f\circ\gamma_2)'(0)}{(f\circ\gamma_1)'(0)}=\arg\frac{\gamma_2'(0)}{\gamma_1'(0)}$.
:::

The converse shows that conformality *characterises* holomorphy among real-differentiable maps:

::: theorem
Let $f$ be real-differentiable at $z_0$ with $A=Df(z_0)$ invertible. If $A$ preserves oriented angles between all pairs of nonzero vectors, then $f$ is complex-differentiable at $z_0$ and $f'(z_0)=A(1)$.
:::

::: proof
Let $B=A(1)^{-1}A$. Then $B$ is $\R$-linear, preserves oriented angles and fixes $1$. Write $Bh=\alpha h+\beta\bar h$ with $\alpha+\beta=1$. Angle preservation for the pair $(1,i)$ gives $B(i)=(\alpha-\beta)i\in i\,\R_{>0}$. Together with $\alpha+\beta=1$, this makes $\alpha$ and $\beta$ real and $\rho:=\alpha-\beta>0$. Then $B(e^{it})=\cos t+i\rho\sin t$. Its argument must be $t$ for all $t$, which forces $\rho=1$, so $\beta=0$ and $B=\id$. Hence $A$ is multiplication by $A(1)$, which is $\C$-linear.
:::

::: remark Beltrami coefficient and quasiconformal maps
For an orientation-preserving map ($|\dbar f|<|\partial f|$), the **Beltrami coefficient** $\mu=\dbar f/\partial f$ records the infinitesimal ellipse. $|\mu|$ fixes its eccentricity through the dilatation $K=\frac{1+|\mu|}{1-|\mu|}$ (ratio of the axes), and $\arg\mu$ fixes its orientation. A homeomorphism with $\|\mu\|_\infty<1$ is **quasiconformal**. The measurable Riemann mapping theorem (Ahlfors–Bers) states that every measurable $\mu$ with $\|\mu\|_\infty<1$ is the Beltrami coefficient of a quasiconformal homeomorphism of $\C$, unique up to post-composition with a conformal automorphism. This is the starting point of Teichmüller theory and of much of modern complex dynamics. The lab reports $|\mu|$ live: try $z+\tfrac12\bar z$, for which $\mu\equiv\tfrac12$.
:::

## Harmonic functions and orthogonal level curves

Suppose $f=u+iv$ is holomorphic and $u,v\in C^2$. This regularity is automatic: Cauchy's integral formula will show that holomorphic functions are $C^\infty$. Then
$$
\Delta u=u_{xx}+u_{yy}=v_{yx}-v_{xy}=0,\qquad \Delta v=0,
$$
so real and imaginary parts are **harmonic**. Moreover
$$
\nabla u\cdot\nabla v=u_xv_x+u_yv_y=-u_xu_y+u_yu_x=0,\qquad |\nabla u|=|\nabla v|=|f'|.
$$
Where $f'\neq0$, the level curves of $u$ and $v$ therefore cross orthogonally, with equal spacing to first order. This explains the "curvilinear squares" seen in the previous module's level-line overlay.

Conversely, a harmonic $u$ on a **simply connected** domain is the real part of a holomorphic function. The function $v$ is obtained by integrating $-u_y\,\d x+u_x\,\d y$, which is closed by $\Delta u=0$. On $\C\setminus\{0\}$ this fails: $u=\log|z|$ is harmonic, but its conjugate would be a continuous argument, which does not exist. Topology appears here for the second time.

## Exercises

::: exercise
Let $\Omega$ be a domain and $f$ holomorphic on $\Omega$. Prove that $f$ is constant if any of the following holds: (a) $f'\equiv0$; (b) $f$ is real-valued; (c) $|f|$ is constant.
:::

::: solution
(a) $Df\equiv0$, so $f$ is locally constant (mean value theorem along segments), hence constant on a connected set. (b) $v\equiv0$, so the Cauchy–Riemann equations give $u_x=v_y=0$ and $u_y=-v_x=0$; apply (a). (c) If $|f|^2=c=0$ we are done. Otherwise $\bar f=c/f$ is holomorphic, so $\dbar f=0$ and $\partial f=\overline{\dbar\bar f}=0$, hence $Df=0$.
:::

::: exercise Polar form
Show that in polar coordinates $z=re^{i\theta}$ the Cauchy–Riemann equations read $u_r=\frac1r v_\theta$ and $v_r=-\frac1r u_\theta$. Deduce that $\Log$ is holomorphic on $\C^-$ with $\Log'z=1/z$.
:::

::: solution
Use the chain rule with $x=r\cos\theta$, $y=r\sin\theta$ and the Cartesian equations. For $\Log$: $u=\log r$ and $v=\theta$, so $u_r=1/r=\frac1r v_\theta$ and $v_r=0=-\frac1ru_\theta$. Both are $C^1$, so $\Log$ is holomorphic. Then $f'=e^{-i\theta}(u_r+iv_r)=\frac{1}{re^{i\theta}}=\frac1z$.
:::

::: exercise
Find all entire $f$ with $\Re f(x+iy)=x^2-y^2+x$.
:::

::: solution
$v_y=u_x=2x+1$ gives $v=2xy+y+\varphi(x)$. Then $v_x=2y+\varphi'(x)=-u_y=2y$, so $\varphi$ is constant. Hence $f(z)=z^2+z+ic$ with $c\in\R$.
:::

::: exercise
Compute $\partial f$ and $\dbar f$ for $f(z)=z+k\bar z$ with $|k|<1$. Describe the image of circles, and show that $f$ is an orientation-preserving homeomorphism with constant Beltrami coefficient $\mu = k$.
:::

::: solution
$\partial f=1$ and $\dbar f=k$, so $\det=1-|k|^2>0$ and $\mu=k$. Writing $k=|k|e^{2i\phi}$, the circle $|z|=r$ goes to an ellipse with semi-axes $r(1\pm|k|)$, the major axis at angle $\phi$. $f$ is $\R$-linear and invertible, hence a homeomorphism.
:::

::: exercise
Let $f$ be holomorphic and $C^2$. Show that $\Delta|f|^2=4|f'|^2$, and conclude that $|f|^2$ is subharmonic.
:::

::: solution
$\Delta|f|^2=4\partial\dbar(f\bar f)=4\partial(f\,\overline{\partial f})=4\,\partial f\,\overline{\partial f}=4|f'|^2$. Here we used $\dbar f=0$, $\dbar\bar f=\overline{\partial f}$ and $\partial\bar g=\overline{\dbar g}$ with $g=f'$, together with $\dbar f'=0$.
:::
