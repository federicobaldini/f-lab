<script setup>
import HiddenPoles from './components/HiddenPoles.vue'
</script>

Complex analysis studies functions $f:\Omega\to\C$ on open subsets of the complex plane that have a derivative in the complex sense. **That single condition is far stronger than it looks: it forces $f$ to be infinitely differentiable, equal to its Taylor series, and determined everywhere by its values on any small disc.** This page is the entry point to the subject. It starts from a puzzle about a real function that only the complex plane solves, tells how complex numbers went from a trick for solving cubics to a central subject, lists the main ideas without proofs, and maps the modules that prove them.

## The central question

The function $f(x)=\frac1{1+x^2}$ is as well behaved as a real function can be: smooth, bounded, positive, defined on the whole line. Its Taylor series at $0$ is the geometric series $1-x^2+x^4-\cdots$, which converges only for $|x|<1$. Nothing happens to $f$ at $x=\pm1$. Why does the series stop there?

Expand at another point $a$ instead, and the interval of convergence changes in a way that has no explanation on the real line. In the figure, choose $a$ and raise the degree $N$.

<HiddenPoles />

The interval is always $|x-a|<\sqrt{1+a^2}$. This is the distance from $a$ to the points $\pm i$, where $1+z^2=0$ and $\frac1{1+z^2}$ has poles. The Taylor series of $f$ at $a$ is a power series in $z-a$, it converges on the largest disc around $a$ that contains no singularity, and the real interval is the diameter of that disc. Real analysis alone cannot see this, because the obstruction lies off the real line.

::: intuition The complex plane explains the real line
Many properties of real functions — radii of convergence, the values of real integrals, the asymptotics of sequences — are determined by where their complex extensions have zeros and poles. Complex analysis is often the shortest route to a real answer.
:::

## A short history

**Roots of negative numbers.** In *Ars Magna* (1545) Gerolamo Cardano published the formula for the roots of a cubic, building on work of Scipione del Ferro and Niccolò Tartaglia. For some cubics with three real roots the formula passes through square roots of negative numbers, and Cardano did not apply it in that case. In *L'Algebra* (1572) Rafael Bombelli did. For $x^3=15x+4$ the formula gives
$$
x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}} ,
$$
and Bombelli observed that $(2\pm\sqrt{-1})^3=2\pm\sqrt{-121}$, so that $x=(2+\sqrt{-1})+(2-\sqrt{-1})=4$, a real root. Calculating with $\sqrt{-1}$ gave correct real answers long before anyone knew what $\sqrt{-1}$ was.

**Exponentials and the plane.** Euler's *Introductio in analysin infinitorum* (1748) contains the formula $e^{ix}=\cos x+i\sin x$, which ties complex numbers to rotation. The picture of complex numbers as points of a plane was first published by Caspar Wessel, in a paper presented to the Royal Danish Academy in 1797 and printed in 1799, which remained almost unknown until 1897. Jean-Robert Argand published the same idea independently in 1806, and Gauss, who had held it since about 1799, made it widely known in 1831.

**Cauchy's integrals.** Between 1814 and 1831 Augustin-Louis Cauchy created the basic theory of complex functions. In a memoir presented to the Académie des Sciences on 28 February 1825 he studied integrals "between imaginary limits", that is along paths in the plane, and found that their value does not change when the path is deformed past points where the function is well behaved. This is the first form of Cauchy's theorem. From it he developed the integral formula and the calculus of residues.

**Two schools.** Bernhard Riemann's doctoral dissertation (Göttingen, 1851) made the subject geometric: functions became conformal maps, and multivalued functions such as $\sqrt z$ and $\log z$ became single-valued on new surfaces, now called Riemann surfaces, which he developed further in his 1857 memoir on Abelian functions. Karl Weierstrass built the theory instead on power series and their continuation, on the grounds that analysis should rest on arithmetic rather than geometric intuition. Both approaches survive. The modules here use Cauchy's integrals, Weierstrass's series and Riemann's pictures side by side.

**Primes.** In 1859 Riemann applied the theory to the prime numbers. His paper "Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse" studies $\zeta(s)=\sum n^{-s}$ as a function of a complex variable and links the distribution of primes to the zeros of $\zeta$. The Riemann hypothesis about those zeros, stated in that paper, is still open.

## The main ideas

This section states the central notions and results informally, or precisely with a pointer to the module that proves them.

::: definition
Let $\Omega\subseteq\C$ be open. A function $f:\Omega\to\C$ is **holomorphic** if the limit $f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}{h}$ exists at every $z\in\Omega$, with $h\to0$ through complex values.
:::

**Rotation and scaling.** At a point where $f'(z)\ne0$, a holomorphic map acts on small scales as a rotation followed by a scaling, so it preserves angles. In coordinates this is the pair of Cauchy–Riemann equations $u_x=v_y$, $u_y=-v_x$ for $f=u+iv$ (proved in [Complex Differentiability](/math/complex-analysis/holomorphy)).

**Integrals that ignore the path.** By Cauchy's theorem, the integral of a holomorphic function around a closed path is $0$ whenever the path can be shrunk to a point inside $\Omega$. Cauchy's integral formula then recovers $f$ inside a disc from its values on the boundary circle:

::: theorem Cauchy's integral formula, for a disc
If $f$ is holomorphic on an open set containing the closed disc $|z-a|\le r$, then for every $z$ with $|z-a|<r$
$$
f(z)=\frac1{2\pi i}\oint_{|w-a|=r}\frac{f(w)}{w-z}\,dw .
$$
:::

This is proved, with its general homology version, in [Cauchy's Integral Formula and Its Consequences](/math/complex-analysis/cauchy-integral-formula). Expanding $\frac1{w-z}$ as a geometric series gives the theorem behind the figure above: a holomorphic function equals its Taylor series on every disc inside $\Omega$. The same formula gives Liouville's theorem (a bounded entire function is constant), the fundamental theorem of algebra, and the identity theorem (two holomorphic functions on a connected open set that agree near one point agree everywhere).

**Singularities and residues.** Near an isolated singularity a function has a Laurent series, a power series with negative powers allowed. The coefficient of $(z-a)^{-1}$ is the **residue**, and by the residue theorem the integral around a closed path is $2\pi i$ times the sum of the residues inside. This evaluates many real integrals and series, and the argument principle counts zeros by the winding of $f$ around $0$.

**Rigidity and geometry.** The modulus of a nonconstant holomorphic function has no interior maximum. Conformal maps are so rigid that the maps of the unit disc onto itself form a three-parameter family of Möbius transformations. The Riemann mapping theorem says that every simply connected proper open subset of $\C$ is conformally equivalent to the disc.

**Continuation and special functions.** A power series can be continued beyond its disc of convergence along paths, and the result can depend on the path. This is where Riemann surfaces come from. Entire functions can be built from their zeros as infinite products, and the Gamma and zeta functions are the main examples of the theory at work.

## Map of the subject

The modules below are in reading order. Each module lists its direct prerequisites at the top of its page, and several of them use results from [Real Analysis](/math/real-analysis/overview).

**The objects.**

1. [The Complex Field](/math/complex-analysis/complex-numbers): $\C$ as the plane, multiplication as rotation and scaling, roots, the Riemann sphere.
2. [Functions of a Complex Variable](/math/complex-analysis/complex-functions): phase portraits, continuity, and why there is no global logarithm.
3. [Complex Differentiability](/math/complex-analysis/holomorphy): the Cauchy–Riemann equations, Wirtinger derivatives, conformality.

**Cauchy theory.**

4. [Contour Integrals and Cauchy's Theorem](/math/complex-analysis/contour-integrals): path integrals, Goursat's lemma, winding numbers.
5. [Power Series and Analytic Functions](/math/complex-analysis/power-series): radius of convergence, term-by-term differentiation, Abel's theorem.
6. [Cauchy's Integral Formula and Its Consequences](/math/complex-analysis/cauchy-integral-formula): analyticity, Liouville, the identity theorem.
7. [Laurent Series and Isolated Singularities](/math/complex-analysis/laurent-series-and-singularities): removable singularities, poles, essential singularities.
8. [The Residue Theorem and Real Integrals](/math/complex-analysis/residue-theorem): residues, and integrals and series computed with them.
9. [Argument Principle and Rouché's Theorem](/math/complex-analysis/argument-principle): counting zeros, the open mapping theorem.

**Geometry.**

10. [Maximum Modulus and the Schwarz Lemma](/math/complex-analysis/maximum-modulus): maximum principles and self-maps of the disc.
11. [Möbius Transformations and Conformal Maps](/math/complex-analysis/mobius-transformations): the geometry of $\frac{az+b}{cz+d}$.
12. [Normal Families and the Riemann Mapping Theorem](/math/complex-analysis/riemann-mapping-theorem): Montel's theorem, the mapping theorem, Schwarz–Christoffel maps.
13. [Harmonic Functions and the Dirichlet Problem](/math/complex-analysis/harmonic-functions): the real parts of holomorphic functions and the Poisson formula.

**Global theory.**

14. [Analytic Continuation and Riemann Surfaces](/math/complex-analysis/analytic-continuation): continuation along paths, monodromy, natural boundaries.
15. [Entire Functions and Infinite Products](/math/complex-analysis/entire-functions): Weierstrass products, Jensen's formula, Hadamard factorisation.
16. [The Gamma and Zeta Functions](/math/complex-analysis/gamma-and-zeta): Stirling's series, the functional equation, the prime number theorem.

The core is modules 1–9, read in order. After that the strands are largely independent: geometry (10–13) and global theory (14–16) can be read in either order, except that entire functions use harmonic functions, and Gamma and zeta need both entire functions and analytic continuation.

## Where it leads

- **Number theory.** The prime number theorem and Dirichlet's theorem on primes in progressions are proved with complex analysis (see the [overview of number theory](/math/number-theory/overview)). The Riemann hypothesis is a statement about the zeros of a holomorphic function.
- **Physics and engineering.** Harmonic functions in the plane describe steady heat flow, electrostatics and ideal fluid flow, and conformal maps transform one such problem into another. Fourier and Laplace transforms are evaluated and inverted by contour integration.
- **Geometry.** Riemann surfaces lead to algebraic curves and algebraic geometry, and conformal maps to quasiconformal maps and Teichmüller theory.
- **Several complex variables.** In $\C^n$ with $n\ge2$ new phenomena appear: for example, a function holomorphic on $\C^2$ minus a closed ball always extends holomorphically across the ball (Hartogs), while $1/z$ on $\C$ minus a closed disc does not.

## Exercises

::: exercise
Find the radius of convergence of the Taylor series of $\frac1{1+x^2}$ at $a=1$ and its real interval of convergence. Check your answer with the figure.
:::

::: solution
The poles are $\pm i$, at distance $|1-i|=\sqrt2$ from $1$. So $R=\sqrt2$, and the series converges for $1-\sqrt2<x<1+\sqrt2$, that is on $(-0.414\ldots,\,2.414\ldots)$, and diverges for $|x-1|>\sqrt2$.
:::

::: exercise
Verify Bombelli's identity $(2+i)^3=2+11i$, and explain why it gives $\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}}=4$ for a suitable choice of cube roots.
:::

::: solution
$(2+i)^2=3+4i$ and $(3+4i)(2+i)=6+3i+8i+4i^2=2+11i$. Since $\sqrt{-121}=11i$, the number $2+i$ is a cube root of $2+\sqrt{-121}$, and by conjugation $2-i$ is a cube root of $2-\sqrt{-121}$. Their sum is $4$. There are three cube roots of each number. Cardano's formula requires the two cube roots to have product $5$, one third of the coefficient $15$, and $(2+i)(2-i)=5$.
:::
