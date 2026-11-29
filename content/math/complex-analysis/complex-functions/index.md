<script setup>
import PhasePortraitExplorer from './components/PhasePortraitExplorer.vue'
import ColorWheel from './components/ColorWheel.vue'
import OrderCounter from './components/OrderCounter.vue'
</script>

A function $f:\Omega\to\C$ on $\Omega\subseteq\C$ is a pair of real functions $u=\Re f$, $v=\Im f$ of two real variables. Its graph is a surface in $\R^4$, which we cannot draw. This module sets up the language of limits and continuity, defines the elementary functions together with the branch issues they raise, and introduces the **phase portrait**. Phase portraits are the main visual tool of the whole course. They are faithful enough that one can read off zeros, poles and their orders, essential singularities, and branch cuts.

## Limits and continuity

Since $(\C,|\cdot|)$ is isometric to $\R^2$, the definitions are those of metric spaces.

::: definition
Let $f:\Omega\to\C$ and let $z_0$ be an accumulation point of $\Omega$. Then $\lim_{z\to z_0}f(z)=L$ means: for every $\eps>0$ there is $\delta>0$ with $|f(z)-L|<\eps$ whenever $z\in\Omega$ and $0<|z-z_0|<\delta$. $f$ is **continuous** at $z_0\in\Omega$ if $\lim_{z\to z_0}f(z)=f(z_0)$ (or $z_0$ is isolated in $\Omega$).
:::

Limits at infinity are limits on $\Chat$ in the chordal metric. Concretely, $\lim_{z\to\infty}f(z)=L$ means $\lim_{w\to 0}f(1/w)=L$, and $\lim_{z\to z_0}f(z)=\infty$ means $\lim_{z\to z_0}1/f(z)=0$. Because $|\Re w|,|\Im w|\le|w|\le|\Re w|+|\Im w|$, $f$ is continuous if and only if $u$ and $v$ are. Sums, products, quotients (where the denominator is nonzero) and compositions of continuous functions are continuous. In particular polynomials are continuous on $\C$, and rational functions are continuous off their poles. Extended by $p/q(\text{pole})=\infty$, rational functions are even continuous maps $\Chat\to\Chat$.

## Seeing a function: phase portraits

::: definition Phase portrait
Let $f:\Omega\to\C$ and let $\T=\{|w|=1\}$. The **phase** of $f$ is $P_f(z)=f(z)/|f(z)|\in\T$, defined where $f(z)\notin\{0,\infty\}$. Fix a homeomorphism $\kappa:\T\to\mathcal{H}$ onto the colour circle (hue). The **phase portrait** of $f$ is the image $z\mapsto\kappa(P_f(z))$ painted on $\Omega$.
:::

<ColorWheel />

The phase alone discards $|f|$, but for holomorphic functions very little is lost. Two holomorphic functions $f,g$ on a domain with the same phase on a nonempty open set differ by a positive constant factor. Indeed, $f/g$ is then holomorphic and real-positive on an open set, so it is constant by the open mapping theorem, and the identity theorem extends this to the whole domain. The modulus can also be shown by superimposing a periodic brightness depending on $\log_2|f|$. Each band boundary is then a level curve $|f|=2^k$.

<PhasePortraitExplorer />

Use the explorer to check each statement that follows. Every figure in this course is computed live: try your own functions.

## Exponential and logarithm

::: definition Complex exponential
For $z=x+iy$, $\;e^z=\exp z := e^x(\cos y+i\sin y)$.
:::

The power-series module shows that this equals $\sum z^n/n!$. Directly from the definition, using the polar multiplication rule:

::: proposition
1. $e^{z+w}=e^ze^w$; $\;|e^z|=e^{\Re z}$; $\;\arg e^z = \Im z+2\pi\Z$.
2. $e^z\ne0$ for all $z$, and $e^z=1\iff z\in2\pi i\Z$. Hence $\exp$ is periodic with period group exactly $2\pi i\Z$.
3. $\exp$ maps every horizontal strip $S_a=\{a<\Im z\le a+2\pi\}$ bijectively onto $\C\setminus\{0\}$. It maps vertical lines to circles and horizontal lines to open rays.
:::

::: proof
(1) is the polar rule. (2): $|e^z|=e^x>0$; and $e^z=1$ iff $e^x=1$ and $\cos y=1,\sin y=0$, i.e. $x=0$ and $y\in2\pi\Z$. (3): given $w\ne0$, the equation $e^z=w$ forces $x=\log|w|$ and $y\in\arg w$. Exactly one such $y$ lies in $(a,a+2\pi]$.
:::

In the explorer, the preset $e^z$ shows horizontal stripes. The colour depends only on $\Im z$ and repeats with period $2\pi$. The brightness depends only on $\Re z$: the bands are vertical with spacing $\log 2$.

### Branches of the logarithm

Statement (3) says $\exp$ is not injective, so it has no global inverse. We look for local inverses instead.

::: definition Branch
Let $G\subseteq\C\setminus\{0\}$ be open. A **branch of the logarithm** on $G$ is a continuous $L:G\to\C$ with $e^{L(z)}=z$ for all $z\in G$. Similarly, a **branch of $\arg$** is a continuous $\theta:G\to\R$ with $\theta(z)\in\arg z$.
:::

::: proposition
Two branches of the logarithm on a *connected* $G$ differ by a constant $2\pi i k$, $k\in\Z$.
:::

::: proof
If $L_1,L_2$ are branches then $e^{L_1-L_2}=1$, so $(L_1-L_2)/(2\pi i)$ is a continuous function on $G$ with values in $\Z$. On a connected set it is constant.
:::

::: theorem No global logarithm
There is no branch of the logarithm on $\C\setminus\{0\}$, nor on any open set containing the unit circle $\T$.
:::

::: proof
Suppose $L$ is a branch on an open set containing $\T$. Define $h(t)=L(e^{it})-it$ for $t\in[0,2\pi]$. It is continuous, and $e^{h(t)}=e^{it}e^{-it}=1$, so $h(t)\in2\pi i\Z$ for all $t$. A continuous function on the connected set $[0,2\pi]$ with values in a discrete set is constant, so $h(0)=h(2\pi)$. But $h(2\pi)-h(0)=\big(L(1)-2\pi i\big)-L(1)=-2\pi i\ne0$, a contradiction.
:::

The obstruction is topological: going once around $0$ changes any continuous choice of argument by $2\pi$. The module on contour integrals turns this into a number, the **winding number**. One must therefore remove a curve joining $0$ to $\infty$. The standard choice is the slit plane:

::: definition Principal branch
On $\C^-:=\C\setminus(-\infty,0]$, $\;\Log z := \log|z| + i\Arg z$, where $\Arg z\in(-\pi,\pi)$. Principal powers are $z^a := e^{a\Log z}$, and in particular $\sqrt z=e^{\frac12\Log z}$.
:::

In the explorer, the portrait of $\Log z$ is discontinuous along the negative real axis. There $\Re\Log z=\log|z|$ is continuous, but $\Im\Log z$ jumps by $2\pi$, from $\pi$ just above the axis to $-\pi$ just below it. For $\sqrt z$ the phase is $\tfrac12\Arg z\in(-\tfrac\pi2,\tfrac\pi2]$, so only half of the colour wheel appears, and the colours jump from the upper half (arg near $+\pi/2$) to the lower half across the cut. Both discontinuities come from a *choice*. They are not properties of the function. The Riemann surfaces module removes the choice altogether.

::: remark Branch conventions in this course
The renderer and all numerics take $\Arg\in(-\pi,\pi]$, extending $\Log$ to the cut by continuity from above. Formally $\Log$ is defined and continuous only on $\C^-$, and its value on the cut is a convention.
:::

### Trigonometric functions

$\cos z=\frac{e^{iz}+e^{-iz}}{2}$ and $\sin z=\frac{e^{iz}-e^{-iz}}{2i}$. The real identities survive: $\sin^2+\cos^2=1$, and the addition formulas hold. But boundedness fails:
$$
|\sin(x+iy)|^2=\sin^2x+\sinh^2y,
$$
so $\sin$ is bounded on each horizontal line but unbounded on every vertical line, and its zeros are exactly $\pi\Z$ (since $\sin x=0$ and $\sinh y=0$ must both hold). Liouville's theorem will show that this is forced: a bounded entire function is constant.

## Reading zeros and poles

Let $f$ be continuous near $a$ with $f(z)=(z-a)^m g(z)$, where $m\in\Z\setminus\{0\}$, $g$ is continuous and $g(a)\neq0$. If $m>0$ then $a$ is a **zero of order $m$**. If $m<0$, a **pole of order $|m|$**. The power-series and Laurent-series modules show that a holomorphic (respectively meromorphic) function has this form near every isolated zero (respectively pole).

::: proposition Phase winding
In this situation, for all sufficiently small $r>0$ the phase $P_f(a+re^{it})$, $t\in[0,2\pi]$, traverses the colour wheel exactly $m$ times. It goes counter-clockwise if $m>0$ and clockwise if $m<0$, in the sense that a continuous argument increases by $2\pi m$.
:::

::: proof
Choose $r_0$ with $|g(z)-g(a)|<|g(a)|$ for $|z-a|\le r_0$. Then $g$ maps the disc into the disc $D(g(a),|g(a)|)$, which does not contain $0$ and lies in a half-plane through $0$. On this disc there is a continuous branch $\theta$ of $\arg$. So $t\mapsto\theta(g(a+re^{it}))$ is continuous and returns to its initial value. A continuous argument of $f(a+re^{it})=r^me^{imt}g(\cdot)$ is $mt+\theta(g(a+re^{it}))$, whose total increase on $[0,2\pi]$ is $2\pi m$.
:::

<OrderCounter />

The same argument, applied to a large circle, explains the behaviour at infinity. A rational function $p/q$ of degrees $d_p,d_q$ satisfies $p/q\sim c\,z^{d_p-d_q}$. A large circle therefore sees $d_p-d_q$ cycles, which is the total number of zeros minus the total number of poles. The **argument principle** module makes this count exact for any contour.

### Essential singularities

The preset $e^{1/z}$ looks completely different near $0$. Every colour appears infinitely often in every neighbourhood of $0$, and the modulus bands crowd together. Writing $1/z=x+iy$:
$$
|e^{1/z}|=e^{x},\qquad \arg e^{1/z}=y+2\pi\Z,
$$
and the circles $\{\Re(1/z)=x\}$ and $\{\Im(1/z)=y\}$ all pass through $0$. Any value $w\ne0$ is attained infinitely often near $0$, because $e^{1/z}=w$ has the solutions $z=1/(\Log w+2\pi ik)$, which tend to $0$. This is the **big Picard theorem** in miniature: near an essential singularity a holomorphic function attains every complex value, with at most one exception, infinitely often.

## Level lines and the first sign of conformality

Enable "level lines of Re f, Im f" and choose a function such as $z^3-1$ or $e^z$. Away from the zeros of $f'$, the two families of level curves cross **at right angles**, and they form small curvilinear squares. For $\bar z$ they also cross at right angles, but the orientation is reversed. For a generic smooth map neither property holds. These are the Cauchy–Riemann equations seen geometrically. The holomorphy module proves both statements.

## Exercises

::: exercise
Show that $\exp$ maps the strip $\{0<\Im z<\pi\}$ conformally onto the upper half-plane, and describe the images of horizontal and vertical lines.
:::

::: solution
$e^{x+iy}=e^xe^{iy}$. With $y\in(0,\pi)$ fixed, $x\mapsto e^xe^{iy}$ traces the open ray of angle $y$. With $x$ fixed, $y\mapsto e^xe^{iy}$ traces the upper half-circle of radius $e^x$. Bijectivity onto $\{\Im w>0\}$ follows from statement (3) of the proposition. Conformality comes from the holomorphy module, since $\exp'=\exp\neq0$.
:::

::: exercise
Find all $z$ with $\cos z = 2$. Then prove that $\cos$ maps $\C$ onto $\C$.
:::

::: solution
With $w=e^{iz}$, $w+w^{-1}=4$, so $w=2\pm\sqrt3$ and $z=-i\log(2\pm\sqrt3)+2\pi k$, i.e. $z=2\pi k\pm i\log(2+\sqrt3)$. In general $\cos z=c$ becomes $w^2-2cw+1=0$. This quadratic always has a root $w\neq0$ (the product of its roots is $1$), and $e^{iz}=w$ is always solvable.
:::

::: exercise
On which open sets is there a continuous branch of $\sqrt{z^2-1}$? Show that one exists on $\C\setminus[-1,1]$ even though $\sqrt{z-1}$ and $\sqrt{z+1}$ separately have no continuous branches there.
:::

::: solution
Write $z^2-1=z^2(1-z^{-2})$. For $|z|>1$, $1-z^{-2}$ lies in $\C^-$ (indeed $1-z^{-2}\in(-\infty,0]$ iff $z^{-2}\in[1,\infty)$ iff $z\in[-1,1]$), so $z\sqrt{1-z^{-2}}$, with the principal root, is a continuous branch on $\C\setminus[-1,1]$. Going once around a large circle, $\sqrt{z-1}$ and $\sqrt{z+1}$ each change sign, so their product does not. The general statement (a branch exists iff every closed curve in $G$ winds an even number of times around $\pm1$ in total) belongs to the analytic continuation module.
:::

::: exercise Reading a portrait
In the explorer, enter `(z^3 - 1)/(z^2 + 1)^2`. Predict the number of colour cycles on a circle of radius $3$ before looking, then check.
:::

::: solution
The function has three simple zeros and two double poles, all of modulus $1$. A circle of radius $3$ encloses all of them, and the count is $3-4=-1$: one cycle, clockwise. This agrees with $f(z)\sim z^{-1}$ at infinity.
:::
