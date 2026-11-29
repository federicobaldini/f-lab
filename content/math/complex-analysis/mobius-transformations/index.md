<script setup>
import MobiusDynamics from './components/MobiusDynamics.vue'
import StandardMaps from './components/StandardMaps.vue'
</script>

**The conformal self-maps of the Riemann sphere are exactly the fractional linear maps $z\mapsto\frac{az+b}{cz+d}$, and they form the group $PGL(2,\C)$ of invertible $2\times2$ matrices up to scalars.** Composition is matrix multiplication, so this group can be studied by linear algebra. This module shows that Möbius maps send circles to circles, that three points determine one, and that their cross-ratio is the only invariant of four points. It classifies them by the trace of the matrix, a single complex number that also determines their dynamics, and builds the standard conformal maps between half-planes, discs, strips and sectors. The Riemann mapping theorem in the next module says that every simply connected proper subdomain of $\C$ is equivalent to the disc. This module provides the explicit cases.

## Möbius transformations

::: definition
A **Möbius transformation** is a map $T(z)=\frac{az+b}{cz+d}$ with $a,b,c,d\in\C$ and $ad-bc\ne0$, extended to $\Chat$ by $T(-d/c)=\infty$ and $T(\infty)=a/c$ (both read as $\infty$ when $c=0$).
:::

The matrix $\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ and its nonzero multiples define the same map. A direct computation shows that composing maps multiplies their matrices. So the Möbius transformations form a group isomorphic to $PGL(2,\C)=GL(2,\C)/\C^*$, which equals $PSL(2,\C)=SL(2,\C)/\{\pm I\}$ after normalising $ad-bc=1$. Since $T'(z)=\frac{ad-bc}{(cz+d)^2}\ne0$, each $T$ is conformal on $\C$ minus the pole, and in the chart $1/z$ also at $\infty$ and at $-d/c$. By the Laurent module (exercise 5) these are all the automorphisms of $\Chat$.

If $c\ne0$, $T$ is the composition
$$
z\ \mapsto\ z+\frac dc\ \mapsto\ \frac1{z}\ \mapsto\ -\frac{ad-bc}{c^2}\,z\ \mapsto\ z+\frac ac
$$
of a translation, the **inversion** $z\mapsto1/z$, a rotation-dilation and a translation. If $c=0$ it is affine. So every property that survives these generators holds for all Möbius maps.

## Three points and the cross-ratio

::: theorem
For distinct $z_2,z_3,z_4\in\Chat$ there is exactly one Möbius map $S$ with $S(z_2)=1$, $S(z_3)=0$, $S(z_4)=\infty$, namely (for finite points)
$$
S(z)=\frac{(z-z_3)(z_2-z_4)}{(z-z_4)(z_2-z_3)}.
$$
Consequently a Möbius map is determined by the images of three distinct points, and any three distinct points can be sent to any three distinct points.
:::

::: proof
$S$ has the stated values. If $S_1$ also does, then $S_1\circ S^{-1}$ fixes $0,1,\infty$. A map $\frac{az+b}{cz+d}$ fixing $\infty$ has $c=0$, fixing $0$ has $b=0$, and fixing $1$ then has $a=d$, so it is the identity. For the last claim, compose $S$ for the first triple with the inverse of $S$ for the second.
:::

::: definition Cross-ratio
For distinct $z_1,\dots,z_4$, $(z_1,z_2;z_3,z_4):=S(z_1)$, with $S$ as above.
:::

::: proposition
(a) $(Tz_1,Tz_2;Tz_3,Tz_4)=(z_1,z_2;z_3,z_4)$ for every Möbius $T$. (b) $(z_1,z_2;z_3,z_4)\in\R$ if and only if the four points lie on one circle or line.
:::

::: proof
(a) $S\circ T^{-1}$ sends $Tz_2,Tz_3,Tz_4$ to $1,0,\infty$, so it is the map defining the left side, and it sends $Tz_1$ to $S(z_1)$. (b) By (a) and the circle theorem below, $S$ maps the circle or line $C$ through $z_2,z_3,z_4$ onto the circle or line through $1,0,\infty$, which is $\R\cup\{\infty\}$. So $z_1\in C$ iff $S(z_1)\in\R\cup\{\infty\}$.
:::

## Circles and symmetry

Call circles and lines in $\C$ (lines together with $\infty$) **generalized circles**. They are exactly the sets
$$
A|z|^2+\bar Bz+B\bar z+C=0,\qquad A,C\in\R,\ B\in\C,\ |B|^2>AC, \tag{1}
$$
with $A=0$ for lines.

::: theorem
Möbius transformations map generalized circles onto generalized circles.
:::

::: proof
Translations and rotation-dilations visibly do. For the inversion, substitute $z=1/w$ in (1) and multiply by $|w|^2$: $A+\bar B\bar w+Bw+C|w|^2=0$, which is again of the form (1), with the roles of $A$ and $C$ exchanged and $B$ replaced by $\bar B$. Circles through $0$ ($C=0$) become lines, and lines ($A=0$) become circles through $0$.
:::

::: definition Symmetry
Let $\Gamma$ be the generalized circle through $z_2,z_3,z_4$. Points $z,z^*$ are **symmetric with respect to $\Gamma$** if $(z^*,z_2;z_3,z_4)=\overline{(z,z_2;z_3,z_4)}$.
:::

The definition does not depend on the three points chosen. For a line, $z^*$ is the mirror image of $z$. For the circle $|z-a|=R$ it is the inversion $z^*=a+\frac{R^2}{\bar z-\bar a}$: $z^*$ lies on the ray from $a$ through $z$, with $|z-a|\,|z^*-a|=R^2$. By invariance of the cross-ratio:

::: proposition Symmetry principle
If a Möbius map $T$ sends $\Gamma$ to $\Gamma'$, it sends every pair of points symmetric with respect to $\Gamma$ to a pair symmetric with respect to $\Gamma'$.
:::

This gives the disc automorphisms of the maximum-modulus module in one line. An automorphism of $\D$ with $T(a)=0$ maps the unit circle to itself, so it must send $a^*=1/\bar a$ to $0^*=\infty$. Hence $T(z)=k\frac{z-a}{z-1/\bar a}=k'\frac{z-a}{1-\bar az}$, and $|T(1)|=1$ forces $|k'|=1$.

## Fixed points, trace and dynamics

A Möbius map $T\ne\id$ has one or two fixed points in $\Chat$. They are the roots of $cz^2+(d-a)z-b=0$, with $\infty$ fixed iff $c=0$. Conjugating $T$ by a Möbius map $h$ sending the fixed points to $0$ and $\infty$, or a single one to $\infty$, gives a normal form:

- two fixed points $p,q$: with $h(z)=\frac{z-p}{z-q}$, $\ h\circ T\circ h^{-1}(w)=\lambda w$ for some $\lambda\ne0,1$, the **multiplier** (at $p$; it is $1/\lambda$ at $q$);
- one fixed point $p$: with $h(z)=\frac1{z-p}$, $\ h\circ T\circ h^{-1}(w)=w+\tau$, $\tau\ne0$.

The trace distinguishes them, without computing fixed points. For $T$ normalised with $ad-bc=1$, $\operatorname{tr}^2T=(a+d)^2$ is invariant under conjugation (the trace of a matrix is) and under the sign change $T\mapsto-T$.

::: theorem Classification
Let $T\ne\id$ be normalised. Then $T$ is

- **parabolic** (one fixed point) iff $\operatorname{tr}^2T=4$;
- **elliptic** ($|\lambda|=1$) iff $\operatorname{tr}^2T\in[0,4)$;
- **hyperbolic** ($\lambda>0$) iff $\operatorname{tr}^2T\in(4,\infty)$;
- **loxodromic** (all other $\lambda$) iff $\operatorname{tr}^2T\notin[0,\infty)$.
:::

::: proof
The normal form $w\mapsto\lambda w$ has normalised matrix $\operatorname{diag}(\sqrt\lambda,1/\sqrt\lambda)$, so $\operatorname{tr}^2=\lambda+\lambda^{-1}+2$. The form $w\mapsto w+\tau$ has matrix $\left(\begin{smallmatrix}1&\tau\\0&1\end{smallmatrix}\right)$ and trace $2$. Now $\lambda+\lambda^{-1}+2=4$ iff $(\lambda-1)^2=0$, which is excluded. For $\lambda=e^{i\theta}$, $\theta\notin2\pi\Z$, we get $2+2\cos\theta\in[0,4)$. For $\lambda>0$, $\lambda\ne1$, we get $\lambda+1/\lambda+2>4$. Conversely $\lambda+\lambda^{-1}=t-2$ determines $\{\lambda,1/\lambda\}$, and real $t\in[0,4)$ or $t>4$ forces $|\lambda|=1$ or $\lambda>0$ respectively.
:::

The normal form explains the dynamics. In the $w$-coordinate, lines through $0$ and circles around $0$ are mapped to themselves by rotations and by dilations respectively. Back in $z$, they become the two **Steiner families**: circles through both fixed points, and circles of Apollonius $\{|z-p|/|z-q|=\text{const}\}$ separating them. The two families cross at right angles.

<MobiusDynamics />

Elliptic maps move points along the Apollonius circles, hyperbolic maps along the circles through $p$ and $q$, and loxodromic maps along spirals that cross both families. For a hyperbolic or loxodromic map, every orbit except the fixed points converges to the attracting fixed point (where $|\lambda|<1$) and comes from the repelling one.

::: remark Kleinian groups and hyperbolic space
Every Möbius map extends to an isometry of hyperbolic three-space, whose boundary sphere is $\Chat$. In this way $PSL(2,\C)$ is the group of orientation-preserving isometries of $\mathbb H^3$, and the classification above is the classification of these isometries by their axes. Discrete subgroups of $PSL(2,\C)$, the Kleinian groups, have limit sets on $\Chat$ that are often fractal. Mumford, Series and Wright's *Indra's Pearls* (2002) explores them with pictures generated by exactly the computations in this figure: iterating a few Möbius maps.
:::

## Standard conformal maps

::: proposition Cayley transform
$C(z)=\frac{z-i}{z+i}$ maps the upper half-plane $\mathbb H=\{\Im z>0\}$ biholomorphically onto $\D$, and $\R\cup\{\infty\}$ onto the unit circle.
:::

::: proof
$|C(z)|<1$ iff $|z-i|<|z+i|$ iff $z$ is closer to $i$ than to $-i$, i.e. $\Im z>0$. $C$ is a bijection of $\Chat$, and it maps $\R\cup\{\infty\}$, the set of points equidistant from $\pm i$, onto $|w|=1$.
:::

Conjugating by $C$ transports $\operatorname{Aut}(\D)$ to $\operatorname{Aut}(\mathbb H)$: the automorphisms of the upper half-plane are the maps $\frac{az+b}{cz+d}$ with $a,b,c,d\in\R$ and $ad-bc>0$, i.e. $PSL(2,\R)$. Composing with $\exp$ and powers gives more domains:

<StandardMaps />

- $e^z$ maps the strip $\{0<\Im z<\pi\}$ onto $\mathbb H$. Horizontal lines go to rays from $0$, vertical segments to half-circles.
- For $\alpha>\frac12$, $z^\alpha$ (principal branch) maps the sector $\{0<\arg z<\pi/\alpha\}$ onto $\mathbb H$. The figure shows $\alpha=2$.
- A **lune**, the region between two circular arcs meeting at $a$ and $b$ at angle $\beta$, is mapped by $\frac{z-a}{z-b}$ onto a sector of opening $\beta$, and then by a power onto $\mathbb H$. The half-disc in the figure is the lune with $a=-1$, $b=1$ and $\beta=\frac\pi2$, and $\frac{1+z}{1-z}$ maps it onto the first quadrant.

Chaining such maps produces explicit Riemann maps for many domains: strips, half-strips, sectors, lunes, and complements of slits.

## Exercises

::: exercise
Find the Möbius map sending $0,1,\infty$ to $i,-1,-i$, and determine the image of the upper half-plane.
:::

::: solution
Write $T(z)=\frac{az+b}{cz+d}$. $T(\infty)=a/c=-i$ and $T(0)=b/d=i$. Take $c=1$, $a=-i$, $b=id$. Then $T(1)=\frac{-i+id}{1+d}=-1$ gives $-i+id=-1-d$, so $d(1+i)=i-1$ and $d=\frac{i-1}{1+i}=i$, $b=-1$. So $T(z)=\frac{-iz-1}{z+i}$. It maps $\R\cup\{\infty\}$ onto the unit circle (the image points $i,-1,-i$ lie on it). At $z=i$, $T(i)=\frac{1-1}{2i}=0$, so the upper half-plane goes to the inside, $\D$.
:::

::: exercise
Show that $T(z)=\frac{2z+1}{z+2}$ is a hyperbolic automorphism of $\D$. Find its fixed points and its attracting fixed point.
:::

::: solution
$|2z+1|^2-|z+2|^2=3(|z|^2-1)$, so $|T(z)|<1$ iff $|z|<1$, and $T$ preserves $\D$. The determinant is $3$, so $\operatorname{tr}^2=\frac{16}3>4$: hyperbolic. Fixed points: $z^2+2z=2z+1$, i.e. $z=\pm1$. $T'(z)=\frac3{(z+2)^2}$, so $T'(1)=\frac13$ and $T'(-1)=3$. The fixed point $1$ is attracting, and every orbit in $\D$ moves along the arcs from $-1$ to $1$.
:::

::: exercise Reading the figure
In the dynamics figure choose the elliptic preset and set $\theta=\pi/3$. How many distinct points does every orbit have? Which circles do the orbits lie on? What happens for $\theta=1$?
:::

::: solution
$\lambda=e^{i\pi/3}$ has order $6$, so $T^6=\id$ and every orbit other than $p,q$ has $6$ points on one Apollonius circle (violet). For $\theta=1$, $\lambda$ is not a root of unity because $\pi$ is irrational, so every orbit is infinite and dense in its Apollonius circle.
:::

::: exercise
Show that the composition of two inversions in circles (antiholomorphic maps $z\mapsto z^*$) is a Möbius transformation. When the circles are concentric, which class is it?
:::

::: solution
Inversion in $|z-a|=R$ is $z\mapsto a+\frac{R^2}{\bar z-\bar a}$, the composition of $z\mapsto\bar z$ with a Möbius map. A composition of two such maps conjugates twice, so it is holomorphic, and a composition of Möbius maps with conjugations in which the conjugations cancel is Möbius. For concentric circles of radii $R_1,R_2$ about $a$, the composition is $z\mapsto a+\frac{R_2^2}{R_1^2}(z-a)$, a dilation centred at $a$: hyperbolic, with fixed points $a$ and $\infty$, unless $R_1=R_2$ (identity).
:::

::: exercise
Map the slit plane $\C\setminus(-\infty,0]$ onto $\D$, and the strip $\{|\Im z|<\frac\pi2\}$ onto $\D$, using the maps of this module.
:::

::: solution
$\sqrt z$ maps $\C\setminus(-\infty,0]$ onto the right half-plane, $iz$ rotates it onto $\mathbb H$, and the Cayley map takes it to $\D$: $\frac{i\sqrt z-i}{i\sqrt z+i}=\frac{\sqrt z-1}{\sqrt z+1}$. For the strip, $e^z$ maps $\{|\Im z|<\frac\pi2\}$ onto the right half-plane, and the same last two steps give $\frac{e^z-1}{e^z+1}=\tanh\frac z2$.
:::
