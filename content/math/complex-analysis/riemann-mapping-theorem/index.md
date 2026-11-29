<script setup>
import SchwarzChristoffelLab from './components/SchwarzChristoffelLab.vue'
</script>

**Every simply connected domain in $\C$ other than $\C$ itself is conformally equivalent to the unit disc.** No regularity of the boundary is needed: a square, a slit plane, the inside of a fractal snowflake and the complement of a spiral are all copies of $\D$ as far as holomorphic functions can tell. The proof does not construct the map. It finds it as the solution of an extremal problem, and the existence of a solution comes from a compactness theorem for families of holomorphic functions (Montel). This module proves Montel's theorem and the Riemann mapping theorem, states what happens at the boundary, and computes Riemann maps onto polygons explicitly with the Schwarz–Christoffel formula.

## Normal families

Throughout, $\Omega\subseteq\C$ is open and $H(\Omega)$ denotes the holomorphic functions on $\Omega$. Convergence in $H(\Omega)$ always means **uniform convergence on compact subsets** (locally uniform convergence), the mode in which the Weierstrass convergence theorem holds.

::: definition
A family $\mathcal F\subseteq H(\Omega)$ is **normal** if every sequence in $\mathcal F$ has a subsequence converging locally uniformly on $\Omega$ (to a limit that need not lie in $\mathcal F$). It is **locally bounded** if every compact $K\subset\Omega$ has a bound $M_K$ with $|f|\le M_K$ on $K$ for all $f\in\mathcal F$.
:::

::: theorem Montel
A locally bounded family $\mathcal F\subseteq H(\Omega)$ is normal.
:::

::: proof
*Equicontinuity.* Let $\overline D(a,2r)\subset\Omega$, with bound $M$ on it. For $z,w\in D(a,r)$ and $f\in\mathcal F$, the Cauchy estimate on circles of radius $r$ around points of $D(a,r)$ gives $|f'|\le M/r$ on $D(a,r)$. Integrating along the segment, $|f(z)-f(w)|\le\frac Mr|z-w|$. So $\mathcal F$ is equicontinuous on each such disc, with a uniform constant.

*Diagonal argument.* Let $\{q_j\}$ be the points of $\Omega$ with rational coordinates, a dense countable set. Given a sequence $(f_n)$ in $\mathcal F$, the values $f_n(q_1)$ are bounded, so some subsequence converges at $q_1$. A further subsequence converges at $q_2$, and so on. The diagonal sequence $g_n$ converges at every $q_j$.

*Uniform convergence on compacts.* Let $K\subset\Omega$ be compact and $\eps>0$. Cover $K$ by finitely many discs $D(a_i,r_i)$ as above, with Lipschitz constants $L_i$. Every point of $D(a_i,r_i)$ is within $\eps/(3L_i)$ of some $q_j$ in that disc, and finitely many of these $q_j$ suffice for all the discs. Choose $N$ such that $|g_n(q_j)-g_m(q_j)|<\eps/3$ for these $q_j$ and $n,m\ge N$. Then $|g_n-g_m|<\eps$ on $K$. So $(g_n)$ is uniformly Cauchy on $K$, and it converges uniformly on every compact subset.
:::

The real-variable analogue fails: $\sin(nx)$ is bounded on $\R$ and has no subsequence converging on any interval. Holomorphy turns a bound on the values into a bound on the derivatives, and that is the whole proof. In real analysis this is the content of the Arzelà–Ascoli theorem, whose hypotheses (pointwise bounds and equicontinuity) are exactly what the first step produces.

## The Riemann mapping theorem

A domain $\Omega$ is **simply connected** if every cycle in $\Omega$ is null-homologous in $\Omega$. The contour-integrals module showed that every nonvanishing holomorphic function on such a domain has a holomorphic logarithm, hence a holomorphic square root $e^{\frac12\log}$. This is the only property of simple connectivity used below.

::: theorem Riemann mapping theorem
Let $\Omega\subsetneq\C$ be a simply connected domain and $a\in\Omega$. There is exactly one biholomorphic map $f:\Omega\to\D$ with $f(a)=0$ and $f'(a)>0$.
:::

$\Omega\ne\C$ is necessary: a holomorphic bijection $\C\to\D$ would be a bounded nonconstant entire function, contradicting Liouville.

::: proof
*Uniqueness.* If $f_1,f_2$ are two such maps, $g=f_2\circ f_1^{-1}$ is an automorphism of $\D$ with $g(0)=0$, hence a rotation $e^{i\theta}z$ (maximum-modulus module). $g'(0)=f_2'(a)/f_1'(a)>0$ forces $g=\id$.

*The family.* Let $\mathcal F$ be the set of injective holomorphic $f:\Omega\to\D$ with $f(a)=0$ and $f'(a)>0$. We show $\mathcal F\ne\emptyset$. Pick $b\notin\Omega$. Then $z-b$ has no zeros on $\Omega$, so it has a holomorphic square root $h$ with $h^2=z-b$. $h$ is injective, and $h(z_1)=-h(z_2)$ is impossible, since squaring would give $z_1=z_2$ and then $h(z_1)=0$, which is excluded. By the open mapping theorem $h(\Omega)$ contains a disc $D(h(a),\rho)$. Then $-h(\Omega)$ is disjoint from it, i.e. $|h(z)+h(a)|\ge\rho$ on $\Omega$. So $g=\frac\rho{h+h(a)}$ maps $\Omega$ injectively into $\overline\D$, in fact into $\D$ by the open mapping theorem. Composing with a disc automorphism and a rotation gives an element of $\mathcal F$.

*Extremal problem.* Let $s=\sup_{f\in\mathcal F}f'(a)\in(0,\infty]$. $\mathcal F$ is bounded by $1$, so it is normal by Montel. Choose $f_n\in\mathcal F$ with $f_n'(a)\to s$, and pass to a subsequence converging locally uniformly to some $f$. By the Weierstrass theorem $f'(a)=\lim f_n'(a)=s$, so $s<\infty$, and $f'(a)>0$, so $f$ is not constant. By Hurwitz's theorem (argument-principle module) the limit of injective maps is injective or constant, so $f$ is injective. $|f|\le1$, and $|f|<1$ by the maximum principle. So $f\in\mathcal F$ attains the supremum.

*The maximiser is onto (Koebe's square-root trick).* Suppose $w_0\in\D\setminus f(\Omega)$. Then $\varphi_{w_0}\circ f$ has no zeros on $\Omega$, where $\varphi_c(z)=\frac{z-c}{1-\bar cz}$. Let $k$ be a holomorphic square root of it, which is injective into $\D$, and set $\tilde f=\varphi_{k(a)}\circ k$, rotated so that $\tilde f'(a)>0$. Then $\tilde f\in\mathcal F$, and $f=\psi\circ\tilde f$ with
$$
\psi=\varphi_{-w_0}\circ Q\circ\varphi_{-k(a)},\qquad Q(\zeta)=\zeta^2
$$
(up to the rotation), a holomorphic self-map of $\D$ with $\psi(0)=0$ that is not an automorphism, since $Q$ is two-to-one. By the Schwarz lemma $|\psi'(0)|<1$. So $f'(a)=|\psi'(0)|\tilde f'(a)<\tilde f'(a)$, contradicting maximality.
:::

The proof shows that the Riemann map is the injective map into $\D$, with $f(a)=0$, that **stretches the neighbourhood of $a$ the most**. The number $1/f'(a)$ is the **conformal radius** of $\Omega$ seen from $a$. For a disc of radius $R$ around $a$ it is $R$.

::: remark Uniformisation
The Riemann mapping theorem is the planar case of the **uniformisation theorem**: every simply connected Riemann surface is conformally equivalent to exactly one of $\Chat$, $\C$ and $\D$. Since the universal cover of any Riemann surface is simply connected, every Riemann surface is a quotient of one of these three by a group of automorphisms. Most of them, all compact surfaces of genus at least $2$ among them, are quotients of $\D$, and so carry the hyperbolic metric of the maximum-modulus module.
:::

## The boundary

The theorem says nothing about the boundary. The map extends continuously to the boundary exactly when the boundary is nice enough:

::: theorem Carathéodory (statement)
Let $f:\D\to\Omega$ be a Riemann map of a bounded simply connected domain. $f$ extends to a homeomorphism $\overline\D\to\overline\Omega$ if and only if $\partial\Omega$ is a Jordan curve.
:::

For the slit disc $\D\setminus[0,1)$ the boundary is not a Jordan curve, and the extension is continuous but not injective: each point of the slit is hit twice, from above and from below. Pommerenke's book treats this theory and its finer questions, such as when $f'$ extends, or the size of the image of sets of measure zero.

## Polygons: the Schwarz–Christoffel formula

For a polygon the Riemann map is nearly explicit.

::: theorem Schwarz–Christoffel
Let $P$ be a bounded simply connected polygon with vertices $w_1,\dots,w_n$ in counter-clockwise order and interior angles $\alpha_1\pi,\dots,\alpha_n\pi$, $0<\alpha_k<2$. Every Riemann map $f:\D\to P$ has the form
$$
f(z)=A+C\int_0^z\prod_{k=1}^n\Big(1-\frac w{z_k}\Big)^{\alpha_k-1}\,\d w,
$$
where $z_k=f^{-1}(w_k)$ are points on the unit circle in counter-clockwise order (the **prevertices**), and $A,C\in\C$.
:::

The idea of the proof: by Carathéodory, $f$ extends to the circle. On each arc between consecutive prevertices, $f$ traces a straight side, so $\arg f'(e^{it})+t+\frac\pi2$ is constant there (the tangent of the image curve is $ie^{it}f'(e^{it})$). By the Schwarz reflection principle, $f$ extends holomorphically across each arc. Then $\log f'$ has a harmonic real part with these boundary values, and its imaginary part jumps by $(1-\alpha_k)\pi$ at each $z_k$. The product in the formula has exactly the same jumps, and its quotient with $f'$ is holomorphic, nonvanishing and of constant argument on the circle, hence constant. The details are in Driscoll–Trefethen (2002).

The formula leaves $n$ prevertices unknown. Three can be fixed by the three-parameter freedom of $\operatorname{Aut}(\D)$, and the other $n-3$ are determined by the requirement that $n-3$ side-length ratios match those of $P$ (the angles are already right). This **parameter problem** is a system of $n-3$ nonlinear equations. The lab solves it by Newton's method, following the approach of Trefethen's SCPACK (1980), and then composes with a disc automorphism so that $f(0)$ is the centroid of the polygon.

<SchwarzChristoffelLab />

Things to try:

- **Symmetry.** Choose the square. The prevertices are equally spaced, $\theta_k=\frac{k\pi}2$, as the four-fold symmetry forces.
- **Conformality.** Images of circles and radii always cross at right angles, including around the reflex corner of the L-shape.
- **Crowding.** Drag one vertex of the rectangle far out to make it elongated. The prevertices at the far end crowd together exponentially in the aspect ratio. This **crowding phenomenon** is the main numerical difficulty of conformal mapping. Software handles it by mapping from a strip or other domain adapted to elongated shapes instead of the disc.

### Numerical aside

The vertex values $f(z_k)$ are integrals with a singularity $(1-w/z_k)^{\alpha_k-1}$ at the endpoint. The lab removes it by the substitution $w=z_k(1-v^{1/\alpha_k})$, after which the integrand is bounded and continuous but not smooth at $v=0$. A $64$-point Gauss–Legendre rule then gives side lengths with relative error of about $10^{-6}$ or better for the presets (the tests require $10^{-5}$). That is enough for a picture but not for engineering. Production codes use Gauss–Jacobi rules, which integrate the singularity exactly, and reach machine precision.

## Exercises

::: exercise
Show that the family $\{f_n(z)=z^n\}$ is normal on $\D$ but not on any open set meeting the unit circle. What is the limit on $\D$?
:::

::: solution
On $\D$, $|z^n|\le1$, so the family is locally bounded and normal by Montel. In fact $z^n\to0$ locally uniformly, since $|z|\le r<1$ gives $|z^n|\le r^n$. On an open set $U$ meeting the circle, $U$ contains points with $|z|>1$, where $|z^n|\to\infty$, and points with $|z|<1$, where $z^n\to0$. A locally uniform limit would be continuous on the connected component containing a boundary point, and finite. That is impossible. (Normality is sometimes defined so as to allow convergence to $\infty$. Even then the family is not normal near the circle, because the limit would have to be $0$ inside and $\infty$ outside.)
:::

::: exercise
Find the Riemann map $f$ of the upper half-plane $\mathbb H$ with $f(i)=0$, $f'(i)>0$, and compute the conformal radius of $\mathbb H$ seen from $i$.
:::

::: solution
The Cayley map $\frac{z-i}{z+i}$ sends $i$ to $0$, with derivative $\frac{2i}{(z+i)^2}=\frac{2i}{-4}=-\frac i2$ at $i$. Multiply by $i$ to make it positive: $f(z)=i\frac{z-i}{z+i}$, $f'(i)=\frac12$. The conformal radius is $2$, twice the distance from $i$ to the boundary $\R$.
:::

::: exercise Reading the lab
In the lab, choose the 2 : 1 rectangle and note the prevertex angles. Then drag the two right-hand vertices to the right until the rectangle is about 4 : 1. What happens to the gaps between consecutive prevertices, and why does this make the computation harder?
:::

::: solution
The two prevertices of one short side move towards each other. As the aspect ratio grows, their gap shrinks very fast (crowding). The short far side is reached from the disc only through a tiny arc of the circle, because the long thin part of the rectangle is "far" from the conformal centre in the hyperbolic sense. Numerically, prevertices that agree to many digits cannot be resolved in floating point. Newton's method then loses accuracy, and the residual in the readout grows.
:::

::: exercise
Show that the Riemann mapping theorem implies: every simply connected proper subdomain of $\C$ is homeomorphic to $\C$. Is every simply connected domain conformally equivalent to $\D$ or to $\C$?
:::

::: solution
$\Omega\cong\D$ conformally, and $\D$ is homeomorphic to $\C$ via $z\mapsto\frac z{1-|z|}$. So every simply connected domain is homeomorphic to $\C$. Conformally there are exactly two classes: $\C$ itself, and every proper simply connected subdomain, which is equivalent to $\D$. They differ, by Liouville.
:::

::: exercise Conformal radius and Koebe
Let $f:\D\to\Omega$ be biholomorphic with $f(0)=0$ and $f'(0)=1$. Assume Koebe's quarter theorem: $\Omega$ contains the disc $D(0,\frac14)$. Show that $\frac14\le\operatorname{dist}(0,\partial\Omega)\le1$. What do the two bounds say about the conformal radius?
:::

::: solution
The upper bound: $D(0,d)\subseteq\Omega$ with $d=\operatorname{dist}(0,\partial\Omega)$. Then $g=f^{-1}$ restricted to $D(0,d)$ maps into $\D$ with $g(0)=0$, so by Schwarz applied to $g(dz)$, $d|g'(0)|\le1$, i.e. $d\le1/g'(0)=f'(0)=1$. The lower bound is Koebe's theorem. With $f'(0)=1$ the conformal radius of $\Omega$ from $0$ is $1$, so for every simply connected domain the distance to the boundary is between a quarter of the conformal radius and the conformal radius itself. The constant $\frac14$ is attained by the Koebe function, whose image is the plane minus the ray $(-\infty,-\frac14]$.
:::
