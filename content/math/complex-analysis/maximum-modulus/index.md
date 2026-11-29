<script setup>
import MaxModulusFigure from './components/MaxModulusFigure.vue'
import PickFigure from './components/PickFigure.vue'
</script>

**The modulus of a nonconstant holomorphic function has no local maximum: its landscape has no peaks, only passes.** This module proves this in three ways that use three different features of holomorphy, then applies it to maps of the unit disc into itself. The Schwarz lemma follows in a few lines and determines every automorphism of the disc. It also shows that holomorphic self-maps of $\D$ are contractions for a natural metric, the hyperbolic metric. The last section extends the principle to unbounded domains, where it needs a growth condition that cannot be dropped.

## The maximum modulus principle

::: theorem Maximum modulus principle
Let $f$ be holomorphic on a domain $\Omega$. If $|f|$ has a local maximum at some $a\in\Omega$, then $f$ is constant.
:::

::: proof First proof (mean values)
Let $|f|\le|f(a)|$ on $D(a,\rho)\subseteq\Omega$. For $0<r<\rho$, the mean value property gives
$$
|f(a)|=\Big|\frac1{2\pi}\int_0^{2\pi}f(a+re^{it})\,\d t\Big|\le\frac1{2\pi}\int_0^{2\pi}|f(a+re^{it})|\,\d t\le|f(a)|.
$$
So equality holds throughout. The integrand $|f(a)|-|f(a+re^{it})|$ is continuous and nonnegative with integral $0$, hence identically $0$. So $|f|$ is constant on $D(a,\rho)$, and a holomorphic function of constant modulus on a disc is constant (holomorphy module, exercise 1). By the identity theorem, $f$ is constant on $\Omega$.
:::

::: proof Second proof (open mapping)
If $f$ is not constant, $f(D(a,\eps))$ is an open set containing $f(a)$ (argument-principle module), so it contains points $w$ with $|w|>|f(a)|$.
:::

::: proof Third proof (Parseval)
Let $f(z)=\sum c_n(z-a)^n$ on $D(a,\rho)$. For $r<\rho$ the series converges uniformly on the circle, and the orthogonality of $e^{int}$ gives
$$
\frac1{2\pi}\int_0^{2\pi}|f(a+re^{it})|^2\,\d t=\sum_{n\ge0}|c_n|^2r^{2n}. \tag{1}
$$
If $|f|\le|f(a)|=|c_0|$ on the circle, the left side is at most $|c_0|^2$, so $c_n=0$ for all $n\ge1$.
:::

Each proof uses a different consequence of holomorphy: averaging (the Cauchy formula), topology (the argument principle), and orthogonality (the Taylor series). Formula (1) is also the quantitative version: **the mean square of $|f|$ on a circle exceeds $|f(\text{centre})|^2$ by exactly $\sum_{n\ge1}|c_n|^2r^{2n}$.**

::: corollary
Let $\Omega$ be a bounded domain and $f$ continuous on $\overline\Omega$ and holomorphic on $\Omega$. Then $\max_{\overline\Omega}|f|=\max_{\partial\Omega}|f|$. If moreover $f$ has no zeros in $\Omega$, then also $\min_{\overline\Omega}|f|=\min_{\partial\Omega}|f|$.
:::

::: proof
$|f|$ attains its maximum on the compact set $\overline\Omega$. If it were attained only in $\Omega$, $f$ would be constant by the theorem, and then it is attained on $\partial\Omega$ as well. For the minimum, apply the same to $1/f$.
:::

Without the hypothesis that $f$ has no zeros the minimum statement fails: $f(z)=z$ on $\D$ has $|f|=1$ on the boundary and $f(0)=0$.

<MaxModulusFigure />

## The Schwarz lemma

::: theorem Schwarz lemma
Let $f:\D\to\D$ be holomorphic with $f(0)=0$. Then $|f(z)|\le|z|$ for all $z\in\D$ and $|f'(0)|\le1$. If $|f(z_0)|=|z_0|$ for some $z_0\ne0$, or $|f'(0)|=1$, then $f(z)=e^{i\theta}z$ for some $\theta\in\R$.
:::

::: proof
$g(z)=f(z)/z$ has a removable singularity at $0$ with $g(0)=f'(0)$. On $|z|=r<1$, $|g|\le1/r$, so $|g|\le1/r$ on $D(0,r)$ by the maximum principle. Letting $r\to1$ gives $|g|\le1$ on $\D$. In the equality cases $|g|$ attains its maximum $1$ inside $\D$, so $g$ is a constant of modulus $1$.
:::

To move the condition $f(0)=0$ elsewhere, compose with the disc automorphisms
$$
\varphi_a(z)=\frac{z-a}{1-\bar az}\qquad(a\in\D).
$$
For $|z|=1$, $|1-\bar az|=|\bar z-\bar a|=|z-a|$, so $\varphi_a$ maps the unit circle to itself. By the maximum principle it maps $\D$ into $\D$. It has $\varphi_a(a)=0$ and inverse $\varphi_{-a}$, which is of the same type. So $\varphi_a$ is a holomorphic bijection of $\D$ onto itself.

::: theorem Automorphisms of the disc
Every biholomorphic map $f:\D\to\D$ has the form $f(z)=e^{i\theta}\varphi_a(z)$ with $a=f^{-1}(0)$ and $\theta\in\R$.
:::

::: proof
$g=f\circ\varphi_{-a}$ is an automorphism of $\D$ fixing $0$. By Schwarz applied to $g$ and to $g^{-1}$, $|g(z)|\le|z|$ and $|z|=|g^{-1}(g(z))|\le|g(z)|$. So $|g(z)|=|z|$ and $g(z)=e^{i\theta}z$, i.e. $f=e^{i\theta}\varphi_a$.
:::

The automorphisms act transitively on $\D$ (via $\varphi_a$), and the maps fixing $0$ are exactly the rotations. The same method gives $\operatorname{Aut}(\C)=\{z\mapsto az+b: a\ne0\}$. An injective entire function cannot have an essential singularity at $\infty$: by Casorati–Weierstrass, $f(\{|z|>1\})$ would be dense, but it is disjoint from the open set $f(\D)$. So $f$ is a polynomial, and injectivity forces degree $1$. The automorphisms of $\Chat$ are the Möbius transformations (Laurent module, exercise 5), the subject of the next module.

### Schwarz–Pick and the hyperbolic metric

::: theorem Schwarz–Pick
Let $f:\D\to\D$ be holomorphic. For all $z,w\in\D$,
$$
\left|\frac{f(z)-f(w)}{1-\overline{f(w)}f(z)}\right|\le\left|\frac{z-w}{1-\bar wz}\right|,\qquad |f'(z)|\le\frac{1-|f(z)|^2}{1-|z|^2}.
$$
Equality at one pair $z\ne w$, or at one point in the second inequality, holds only if $f$ is an automorphism, and then it holds everywhere.
:::

::: proof
Apply the Schwarz lemma to $g=\varphi_{f(w)}\circ f\circ\varphi_{-w}$, which maps $0\mapsto0$. At the point $\varphi_w(z)$, $|g(\varphi_w(z))|\le|\varphi_w(z)|$ is the first inequality. Dividing by $|z-w|$ and letting $z\to w$ gives the second. Equality means $g$ is a rotation, i.e. $f$ is an automorphism.
:::

The left side defines the **pseudo-hyperbolic distance** $\delta(z,w)=\big|\frac{z-w}{1-\bar wz}\big|$. The second inequality says that $f$ does not increase lengths measured with the Riemannian metric
$$
\d s=\frac{2|\d z|}{1-|z|^2},
$$
the **hyperbolic (Poincaré) metric** of $\D$. Its distance function is $\rho(z,w)=\log\frac{1+\delta(z,w)}{1-\delta(z,w)}$. For instance $\rho(0,r)=\int_0^r\frac{2\,\d t}{1-t^2}=\log\frac{1+r}{1-r}$, which tends to $\infty$ as $r\to1$, so the boundary circle is infinitely far away. **Every holomorphic self-map of the disc is a contraction for $\rho$, and the automorphisms are exactly its holomorphic isometries.**

<PickFigure />

::: remark Curvature and hyperbolic geometry
The metric $\frac{2|\d z|}{1-|z|^2}$ has constant Gaussian curvature $-1$, and $(\D,\rho)$ is the Poincaré disc model of the hyperbolic plane. Its geodesics are the diameters and the circular arcs meeting the unit circle at right angles. Lines through a point not on a given geodesic that miss it are not unique, so the parallel postulate fails. Schwarz–Pick becomes a statement in differential geometry: the Ahlfors–Schwarz lemma says that a holomorphic map from $\D$ to a Riemann surface with a metric of curvature at most $-1$ does not increase lengths. This curvature viewpoint leads to the Kobayashi metric and to hyperbolic complex manifolds.
:::

## Unbounded domains: three lines and Phragmén–Lindelöf

On an unbounded domain the maximum principle can fail. In the strip $S=\{|\Im z|<\frac\pi2\}$, the function $F(z)=\exp(e^z)$ satisfies $|F(x\pm i\frac\pi2)|=|\exp(\pm ie^x)|=1$ on the boundary, yet $F(x)=e^{e^x}$ is unbounded. The principle survives if $f$ does not grow too fast.

::: theorem Hadamard’s three-lines theorem
Let $f$ be bounded and continuous on the closed strip $\{0\le\Re z\le1\}$ and holomorphic inside, with $|f|\le M_0$ on $\Re z=0$ and $|f|\le M_1$ on $\Re z=1$, where $M_0,M_1>0$. Then $|f(x+iy)|\le M_0^{1-x}M_1^x$.
:::

::: proof
$g(z)=f(z)M_0^{z-1}M_1^{-z}$ is bounded, holomorphic inside, and satisfies $|g|\le1$ on both boundary lines, since $|M^z|=M^{\Re z}$. For $\eps>0$ let $g_\eps(z)=g(z)e^{\eps z^2}$. Then $|e^{\eps z^2}|=e^{\eps(x^2-y^2)}\le e^\eps e^{-\eps y^2}$, so $|g_\eps|\le e^\eps$ on the boundary and $g_\eps\to0$ as $|y|\to\infty$. The maximum principle on tall rectangles gives $|g_\eps|\le e^\eps$ on the whole strip. Letting $\eps\to0$ gives $|g|\le1$.
:::

In words, $\log\max_y|f(x+iy)|$ is a convex function of $x$. Composing with $\exp$, which maps the strip $\log r_1\le\Re\zeta\le\log r_2$ onto an annulus, gives **Hadamard's three-circles theorem**: for $f$ holomorphic on a closed annulus, $\log M(r)$, with $M(r)=\max_{|z|=r}|f|$, is a convex function of $\log r$. The same estimate, applied to analytic families of operators, is the core of the Riesz–Thorin interpolation theorem in harmonic analysis.

::: theorem Phragmén–Lindelöf for a strip
Let $f$ be continuous on $\overline S$, $S=\{|\Im z|<\frac\pi2\}$, and holomorphic on $S$, with $|f|\le1$ on $\partial S$ and $|f(z)|\le\exp\big(Ae^{\alpha|\Re z|}\big)$ on $S$ for some $A>0$ and $\alpha<1$. Then $|f|\le1$ on $S$.
:::

::: proof
Choose $\beta\in(\alpha,1)$, and for $\eps>0$ let $h_\eps(z)=\exp\big(-\eps(e^{\beta z}+e^{-\beta z})\big)$. With $z=x+iy$, $\Re(e^{\beta z}+e^{-\beta z})=2\cosh(\beta x)\cos(\beta y)\ge2\cos(\tfrac{\beta\pi}2)\cosh(\beta x)>0$, since $|\beta y|<\frac\pi2$. So $|h_\eps|\le1$, and
$$
|f h_\eps|\le\exp\Big(Ae^{\alpha|x|}-2\eps\cos(\tfrac{\beta\pi}2)\cosh(\beta x)\Big)\to0\qquad(|x|\to\infty),
$$
because $\beta>\alpha$. On $\partial S$, $|fh_\eps|\le1$. By the maximum principle on rectangles $\{|x|\le X\}\cap\overline S$ with $X$ large, $|fh_\eps|\le1$ on $S$. Letting $\eps\to0$ gives $|f|\le1$.
:::

The example $\exp(e^z)$, which grows like $\exp(e^{|x|})$, shows that $\alpha<1$ cannot be replaced by $\alpha=1$: the growth condition is sharp.

## Exercises

::: exercise
Let $f$ be holomorphic on a neighbourhood of $\overline\D$, with no zeros in $\D$ and $|f|=1$ on $|z|=1$. Show that $f$ is constant. Show that a holomorphic $f$ with $|f|=1$ on $|z|=1$ and finitely many zeros in $\D$ is a constant times a finite Blaschke product $\prod_k\varphi_{a_k}$.
:::

::: solution
By the maximum and minimum principles, $1\le|f|\le1$ on $\D$, so $|f|$ is constant and so is $f$. In general, let $B=\prod_k\varphi_{a_k}$ over the zeros of $f$ with multiplicity. Then $f/B$ is holomorphic near $\overline\D$ (the zeros cancel), has no zeros in $\D$, and has modulus $1$ on the circle, since $|\varphi_a|=1$ there. By the first part it is a constant.
:::

::: exercise
Let $f:\D\to\D$ be holomorphic with $f(0)=\frac12$. How large can $|f'(0)|$ be? Find the extremal functions.
:::

::: solution
By Schwarz–Pick, $|f'(0)|\le1-|f(0)|^2=\frac34$, with equality iff $f$ is an automorphism with $f(0)=\frac12$, i.e. $f=\varphi_{-1/2}\circ(e^{i\theta}z)$, $f(z)=\frac{e^{i\theta}z+\frac12}{1+\frac12e^{i\theta}z}$.
:::

::: exercise Reading the figure
In the Schwarz–Pick figure, choose $f(z)=z^2$ and put $w=-z$. What is $\rho(f(z),f(w))$? Then choose the automorphism, put $a=z$, and predict $f(z)$ and $\rho(f(z),f(w))$ before looking.
:::

::: solution
$f(z)=f(-z)$, so the image distance is $0$: $z^2$ is two-to-one and contracts maximally there. With $a=z$, $f(z)=e^{i\theta}\varphi_z(z)=0$, and $\rho(0,f(w))=\rho(z,w)$, because automorphisms are isometries.
:::

::: exercise
Show that a holomorphic $f:\D\to\D$ with two distinct fixed points is the identity.
:::

::: solution
Let $f(a)=a$ and $f(b)=b$, $a\ne b$. Then $g=\varphi_a\circ f\circ\varphi_{-a}$ fixes $0$ and $c=\varphi_a(b)\ne0$. So $|g(c)|=|c|$, and by the Schwarz lemma $g$ is a rotation. A rotation fixing $c\ne0$ is the identity, so $f$ is the identity.
:::

::: exercise Three circles
Let $f$ be holomorphic on $|z|<R$ and $M(r)=\max_{|z|=r}|f|$. Show that for $0<r_1<r<r_2<R$,
$$
M(r)\le M(r_1)^{\frac{\log(r_2/r)}{\log(r_2/r_1)}}M(r_2)^{\frac{\log(r/r_1)}{\log(r_2/r_1)}},
$$
and check it for $f(z)=z^n$, where it is an equality.
:::

::: solution
$F(\zeta)=f(e^\zeta)$ is holomorphic and bounded on the closed strip $\log r_1\le\Re\zeta\le\log r_2$, with $|F|\le M(r_j)$ on the boundary lines. Rescale the strip to $0\le\Re\le1$ by $x=\frac{\Re\zeta-\log r_1}{\log(r_2/r_1)}$ and apply three lines: $M(r)\le M(r_1)^{1-x}M(r_2)^x$, which is the stated inequality. For $z^n$, $\log M(r)=n\log r$ is linear in $\log r$, so equality holds.
:::
