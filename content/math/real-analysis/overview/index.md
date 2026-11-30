<script setup>
import FourierJump from './components/FourierJump.vue'
</script>

Calculus computes with limits: derivatives, integrals and infinite sums are all limits of finite operations. **Real analysis is the theory that says exactly what a limit is, and so turns calculus from a set of recipes that usually work into a body of theorems that say when they work.** This page is the entry point to the subject. It shows one example that forced the theory into existence, tells the story of how the theory was built, lists its main ideas without proofs, and maps the modules that prove them.

## The central question

Most of calculus consists of exchanging two limits. Differentiating a series term by term exchanges a derivative with a sum, and integrating it term by term exchanges an integral with a sum. Calling a sum of continuous functions continuous exchanges a limit in $x$ with a limit in $N$. For two centuries mathematicians made these exchanges freely, and they nearly always got the right answer. Real analysis asks **when the exchanges are legitimate**, and it gives answers that can be checked.

The square wave shows that the question is real. Let $f(x)=1$ for $0<x<\pi$, $f(x)=-1$ for $-\pi<x<0$, and $f(0)=0$. Its Fourier series is

$$
f(x)=\frac4\pi\left(\sin x+\frac{\sin 3x}{3}+\frac{\sin 5x}{5}+\cdots\right),\qquad -\pi<x<\pi .
$$

Every partial sum $S_N(x)=\frac4\pi\sum_{k<N}\frac{\sin(2k+1)x}{2k+1}$ is a finite sum of sine waves, so it is smooth. The limit jumps at $0$. Drag the slider in the figure and watch both facts at once.

<FourierJump />

So a limit of continuous functions need not be continuous. The figure also shows what goes wrong. At each fixed $x\neq0$ the values $S_N(x)$ do settle on $f(x)$. But the first peak of $S_N$ sits at $x=\pi/(2N)$, moving towards the jump, and its height tends to $\frac2\pi\int_0^\pi\frac{\sin t}{t}\,dt\approx1.179$, not to $1$. No single $N$ makes $S_N$ close to $f$ on the whole interval. The overshoot was described by Wilbraham in 1848 and again by Gibbs in two letters to *Nature* in 1898–99, and Bôcher's analysis of 1906 gave it the name **Gibbs phenomenon**.

::: intuition At every point, or everywhere at once
"$S_N(x)\to f(x)$ for each $x$" lets the required $N$ depend on $x$, and near the jump it grows without bound. "$S_N\to f$ uniformly" asks for one $N$ that works at every $x$ simultaneously. The first notion is too weak to carry continuity to the limit. The second is strong enough. The whole subject is full of distinctions of this kind, and each one is invisible until a definition makes it precise.
:::

## A short history

**Calculus without foundations.** Leibniz published the first account of his differential calculus, *Nova Methodus pro Maximis et Minimis*, in the *Acta Eruditorum* in 1684, and Newton had developed his method of fluxions independently. In the eighteenth century the calculus grew rapidly in the hands of Euler and others, while its basic notions, the infinitely small and the sum of an infinite series, remained undefined. In *The Analyst* (1734) George Berkeley attacked the reasoning, not the results. He called the vanishing increments of the calculus "the ghosts of departed quantities", and argued that its practitioners arrived at the truth through a double mistake.

**Fourier's series.** In a memoir read to the Paris Institute in December 1807, and in his book *Théorie analytique de la chaleur* (1822), Joseph Fourier solved the heat equation by writing functions as trigonometric series, including functions with jumps, such as the square wave above. This raised questions that the old calculus could not answer: what is a function, what does it mean for a series to converge to it, and when may one integrate a series term by term?

**Limits made precise.** In 1817 Bernard Bolzano published a purely analytic proof of the intermediate value theorem. In 1821 Augustin-Louis Cauchy's *Cours d'analyse* defined limits, continuity and the convergence of series in close to their modern form. The same book states that a convergent sum of continuous functions is continuous. In 1826 Niels Henrik Abel remarked that the theorem admits exceptions, and his example, $\sin x-\frac12\sin2x+\frac13\sin3x-\cdots$, is a Fourier series of the same kind as the square wave. The missing hypothesis is uniform convergence. Historians still debate exactly what Cauchy meant.

**The integral.** In his habilitation essay on trigonometric series, completed in 1853–54 and published by Dedekind in 1868, Bernhard Riemann defined the integral that now bears his name, so that he could say precisely which functions have Fourier coefficients.

**Arithmetisation.** On 18 July 1872 Karl Weierstrass presented to the Berlin Academy a continuous function that has a derivative at no point, refuting the belief that continuous functions are differentiable except at isolated points. In the same year Richard Dedekind published *Stetigkeit und irrationale Zahlen*, which constructs the real numbers from the rationals by cuts (he dated the idea to 1858), and Georg Cantor and Eduard Heine published constructions of their own. Once $\R$ itself was defined, every theorem of calculus could be traced back to the arithmetic of the integers.

::: remark Infinitesimals return
Berkeley's objection was answered by eliminating infinitesimals in favour of limits. In 1966 Abraham Robinson's non-standard analysis gave infinitesimals a rigorous meaning of their own, by logical methods. These modules use limits throughout.
:::

## The main ideas

This section states the central notions and results informally, or precisely with a pointer to the module that proves them.

**Completeness.** The rational numbers have gaps: the set $\{q\in\Q:q^2<2\}$ is bounded above but has no least upper bound in $\Q$. The real numbers are what one gets by filling every such gap.

::: definition
An ordered field is **complete** if every nonempty subset that is bounded above has a least upper bound, its **supremum**. The **real numbers** $\R$ are the complete ordered field, unique up to isomorphism.
:::

Every existence theorem in the subject — of limits, maxima, roots, integrals — is completeness in disguise. It is constructed and characterised in [The Real Numbers](/math/real-analysis/real-numbers).

**Limits.** The definition that ended the debate with Berkeley contains no infinitely small quantities, only inequalities between ordinary numbers.

::: definition
A sequence $(a_n)$ of real numbers **converges** to $L$ if for every $\eps>0$ there is an $N$ such that $|a_n-L|<\eps$ for all $n\ge N$.
:::

Sequences and series are built on this definition: monotone convergence, the Bolzano–Weierstrass theorem, the Cauchy criterion, and the convergence tests for series. One result shows that the order of summation matters: by the Riemann rearrangement theorem, the terms of a series that converges but not absolutely can be reordered to give any sum at all.

**Compactness.** A closed bounded interval behaves like a finite set: every open cover of it has a finite subcover (Heine–Borel), and every sequence in it has a convergent subsequence. This is the tool that turns local information into global information.

**Continuity, derivative, integral.** A continuous function on a closed bounded interval attains a maximum and a minimum, takes every intermediate value, and is uniformly continuous. The mean value theorem links the derivative to the function, and Taylor's theorem bounds the error of polynomial approximation. The Riemann integral is the common limit of upper and lower sums, and the fundamental theorem of calculus says that integration and differentiation undo each other.

**Uniform convergence.** The example of §1 is answered by a definition and a theorem.

::: definition
Functions $f_n$ **converge uniformly** to $f$ on a set $E$ if $\sup_{x\in E}|f_n(x)-f(x)|\to0$.
:::

::: theorem Uniform limits of continuous functions
If each $f_n$ is continuous on $E$ and $f_n\to f$ uniformly on $E$, then $f$ is continuous on $E$.
:::

This is proved in [Sequences and Series of Functions](/math/real-analysis/uniform-convergence), together with the corresponding theorems for integrals and derivatives. The square wave cannot be a uniform limit of the continuous $S_N$ on $(-\pi,\pi)$, because the limit is discontinuous. Uniform convergence also gives the Weierstrass approximation theorem: every continuous function on $[a,b]$ is a uniform limit of polynomials.

## Map of the subject

The modules form four strands, plus two complements. The order below is a valid reading order. Each module lists its direct prerequisites at the top of its page.

**Foundations.**

1. [The Real Numbers](/math/real-analysis/real-numbers): completeness, its equivalent forms, and why $\Q$ is not enough.
2. [Sequences and Limits](/math/real-analysis/sequences): the $\eps$–$N$ definition, monotone convergence, Bolzano–Weierstrass, Cauchy sequences.
3. [Series](/math/real-analysis/series): convergence tests, absolute and conditional convergence, rearrangements.
4. [Topology of the Real Line](/math/real-analysis/topology-of-the-line): open, closed and compact sets, Heine–Borel, the Cantor set.

**Functions of one variable.**

5. [Limits of Functions and Continuity](/math/real-analysis/continuity): the intermediate and extreme value theorems, uniform continuity.
6. [Differentiation](/math/real-analysis/differentiation): the mean value theorems, Darboux's theorem, L'Hôpital's rule.
7. [Taylor's Theorem](/math/real-analysis/taylor): remainders, and a smooth function that is not analytic.

**Integration.**

8. [The Riemann Integral](/math/real-analysis/riemann-integral): upper and lower sums, Lebesgue's criterion, the fundamental theorem.
9. [Improper Integrals](/math/real-analysis/improper-integrals): unbounded domains and integrands, $\int_0^\infty\frac{\sin x}{x}\,dx$, the Gamma function.

**Sequences of functions.**

10. [Sequences and Series of Functions](/math/real-analysis/uniform-convergence): uniform convergence and what it preserves.
11. [The Weierstrass Approximation Theorem](/math/real-analysis/weierstrass-approximation): Bernstein polynomials and the Stone–Weierstrass theorem.

**Complements.**

12. [The Elementary Functions](/math/real-analysis/elementary-functions): exp, log, real powers and the trigonometric functions defined by power series, and π as twice the first zero of cos.
13. [Techniques of Integration](/math/real-analysis/integration-techniques): integration by parts, substitution and partial fractions, and why $e^{-x^2}$ has no elementary primitive.

The dependencies allow other orders. Series and topology both need only sequences, so either can come first. The Riemann integral needs only continuity, so it can be read before differentiation.

## Where it leads

- **Complex analysis.** Functions of a complex variable that are differentiable once turn out to be differentiable infinitely often, which is false for real functions (see the [overview](/math/complex-analysis/overview) of that subject). Most of its proofs rely on the real-analysis modules above.
- **Number theory.** Estimates for sums and integrals are the language of the distribution of primes: the module on [Chebyshev and Mertens](/math/number-theory/chebyshev-and-mertens) and the planned one on [continued fractions](/math/number-theory/continued-fractions) depend on series and sequences.
- **Measure and integration.** The Riemann integral fails to commute with pointwise limits in cases that matter. Lebesgue's integral, defined through measure, fixes this and is the basis of probability theory and functional analysis.
- **Analysis in several variables and differential equations.** Completeness, compactness and uniform convergence are the tools behind the existence theorems for ordinary and partial differential equations, and behind error estimates in numerical analysis.

## Exercises

::: exercise
Use the figure, or the formula for $S_N$, to show that $S_N\to f$ is not uniform on $(0,\pi)$, although $f=1$ is continuous there.
:::

::: solution
Each $S_N$ is continuous with $S_N(0)=0$, so $S_N(x)\to0$ as $x\to0^+$. Hence $\sup_{0<x<\pi}|S_N(x)-1|\ge\lim_{x\to0^+}|S_N(x)-1|=1$ for every $N$, and the supremum does not tend to $0$. Continuity of the limit on an open set does not force uniform convergence there.
:::

::: exercise
Evaluate $S_N(\pi/2)$. Assuming that the series converges to $f(\pi/2)=1$, what formula for $\pi$ do you get?
:::

::: solution
$\sin\big((2k+1)\pi/2\big)=(-1)^k$, so $S_N(\pi/2)=\frac4\pi\sum_{k<N}\frac{(-1)^k}{2k+1}$. Letting $N\to\infty$ gives $1-\frac13+\frac15-\frac17+\cdots=\frac\pi4$, the Leibniz series. The series converges by the Leibniz test (Series module). That its sum is $\pi/4$ also follows from Abel's theorem applied to the arctangent series (Power Series module).
:::
