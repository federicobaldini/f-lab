<script setup>
import LaurentLab from './components/LaurentLab.vue'
import CasoratiFigure from './components/CasoratiFigure.vue'
</script>

A power series lives on a disc. A function with a singularity at $c$ has no Taylor series there, but on every annulus around $c$ where it is holomorphic it has a series with negative powers as well, its **Laurent series**. **The negative powers, the principal part, record everything about the singularity.** None of them means the singularity is removable. Finitely many means a pole. Infinitely many means an essential singularity, near which the function comes arbitrarily close to every complex value, and by Picard's theorem attains all of them but one. This module proves the Laurent expansion, classifies isolated singularities (including the point at $\infty$), and proves the Casorati–Weierstrass theorem.

## Laurent series on annuli

For $0\le R_1<R_2\le\infty$ write $A(c;R_1,R_2)=\{R_1<|z-c|<R_2\}$.

::: definition
A **Laurent series** is a series $\sum_{n\in\Z}c_n(z-c)^n$. It converges at $z$ if both its **regular part** $\sum_{n\ge0}c_n(z-c)^n$ and its **principal part** $\sum_{n\ge1}c_{-n}(z-c)^{-n}$ converge, and its sum is the sum of the two.
:::

The regular part is a power series in $z-c$, so it converges for $|z-c|<R_2:=1/\limsup|c_n|^{1/n}$. The principal part is a power series in $1/(z-c)$, so it converges for $|z-c|>R_1:=\limsup|c_{-n}|^{1/n}$. If $R_1<R_2$, the series therefore converges absolutely on the annulus $A(c;R_1,R_2)$, normally on every closed sub-annulus, and by the Weierstrass convergence theorem its sum is holomorphic there. The converse is the main theorem:

::: theorem Laurent expansion
Let $f$ be holomorphic on $A=A(c;R_1,R_2)$. Then
$$
f(z)=\sum_{n\in\Z}c_n(z-c)^n\qquad(z\in A),\qquad c_n=\frac1{2\pi i}\oint_{|w-c|=\rho}\frac{f(w)}{(w-c)^{n+1}}\,\d w, \tag{1}
$$
where $\rho\in(R_1,R_2)$ is arbitrary. The series converges absolutely, and normally on closed sub-annuli. The coefficients are unique: if $f=\sum d_n(z-c)^n$ on $A$, then $d_n=c_n$ for all $n$.
:::

::: proof
*Independence of $\rho$.* For $R_1<\rho<\rho'<R_2$, the cycle $\Gamma=C_{\rho'}-C_\rho$ (two concentric circles, the inner one reversed) is null-homologous in $A$. A point with $|a-c|\le R_1$ is enclosed by both circles, so $n(\Gamma,a)=1-1=0$. A point with $|a-c|\ge R_2$ is enclosed by neither. Cauchy's theorem (homology version) applied to $f(w)(w-c)^{-n-1}$ gives the same integral over both circles.

*Existence.* Fix $z\in A$ and choose $R_1<\rho_1<|z-c|<\rho_2<R_2$. The cycle $\Gamma=C_{\rho_2}-C_{\rho_1}$ is null-homologous in $A$ and has $n(\Gamma,z)=1$, so the general Cauchy formula gives
$$
f(z)=\frac1{2\pi i}\oint_{C_{\rho_2}}\frac{f(w)}{w-z}\,\d w-\frac1{2\pi i}\oint_{C_{\rho_1}}\frac{f(w)}{w-z}\,\d w .
$$
On the outer circle, $\frac1{w-z}=\sum_{n\ge0}\frac{(z-c)^n}{(w-c)^{n+1}}$, as in the proof of the Taylor expansion. On the inner circle, $|w-c|<|z-c|$, and
$$
-\frac1{w-z}=\frac1{(z-c)\big(1-\frac{w-c}{z-c}\big)}=\sum_{n\ge1}\frac{(w-c)^{n-1}}{(z-c)^n}.
$$
Both expansions converge uniformly on their circles. Integrating term by term gives $f(z)=\sum_{n\ge0}c_n(z-c)^n+\sum_{n\ge1}c_{-n}(z-c)^{-n}$ with the coefficients (1), evaluated on $\rho_2$ and $\rho_1$ respectively, which by the first step is the same thing.

*Uniqueness.* If $f=\sum d_n(z-c)^n$ on $A$, the series converges uniformly on $|z-c|=\rho$. Multiply by $(z-c)^{-m-1}/(2\pi i)$ and integrate term by term. By the basic integral $\oint(z-c)^{n-m-1}\d z=2\pi i\,[n=m]$, only $d_m$ survives, so $d_m=c_m$.
:::

One function can have different Laurent series on different annuli. For $f(z)=\frac1{(z-1)(z-2)}=\frac1{z-2}-\frac1{z-1}$, expanding each fraction in the geometric series that converges on the given annulus gives:
$$
f(z)=\begin{cases}\displaystyle\sum_{n\ge0}\big(1-2^{-n-1}\big)z^n, & |z|<1,\\[2ex] \displaystyle-\sum_{n\ge1}z^{-n}-\sum_{n\ge0}2^{-n-1}z^n, & 1<|z|<2,\\[2ex] \displaystyle\sum_{n\ge1}\big(2^{n-1}-1\big)z^{-n}, & |z|>2.\end{cases}
$$
The lab computes the coefficients (1) by the trapezoidal rule on the circle $|z|=\rho$ (see the numerical aside in the Cauchy integral formula module) and compares them with these exact values.

<LaurentLab />

Things to try:

- **Annuli.** With $\frac1{(z-1)(z-2)}$, move $\rho$ within $(1,2)$: the coefficients do not change at all. Cross $\rho=2$: the regular part disappears, and the principal part changes completely.
- **Classification.** Choose $\frac{\sin z}z$, $\frac{e^z}{z^3}$ and $e^{1/z}$ in turn and shrink $\rho$. The negative-index coefficients are, respectively, all zero, three nonzero, and all nonzero. They do not depend on $\rho$, because each function is holomorphic on the whole punctured plane.
- **Size of the coefficients.** For $e^{1/z}$, $c_{-n}=1/n!$ decays faster than geometrically, which is why the principal part converges for every $z\ne0$ ($R_1=0$).

## Isolated singularities

::: definition
$a$ is an **isolated singularity** of $f$ if $f$ is holomorphic on a punctured disc $D^*(a,r)=\{0<|z-a|<r\}$. Let $f=\sum c_n(z-a)^n$ be its Laurent series there. The singularity is

- **removable** if $c_n=0$ for all $n<0$;
- a **pole of order $m\ge1$** if $c_{-m}\ne0$ and $c_n=0$ for all $n<-m$;
- **essential** if $c_n\ne0$ for infinitely many $n<0$.
:::

At a removable singularity, setting $f(a)=c_0$ makes $f$ holomorphic on $D(a,r)$. The classification can be read off from the behaviour of $f$ near $a$, without computing any coefficients.

::: theorem Riemann’s removable singularity theorem
Let $f$ be holomorphic on $D^*(a,r)$. The following are equivalent: (a) $a$ is removable; (b) $f$ is bounded near $a$; (c) $(z-a)f(z)\to0$ as $z\to a$.
:::

::: proof
(a)⇒(b)⇒(c) are clear. For (c)⇒(a), let $n\ge1$ and $M(\rho)=\max_{|w-a|=\rho}|f(w)|$. The ML inequality applied to (1) gives
$$
|c_{-n}|=\Big|\frac1{2\pi i}\oint_{|w-a|=\rho}f(w)(w-a)^{n-1}\,\d w\Big|\le\rho^nM(\rho)=\rho^{n-1}\cdot\rho M(\rho).
$$
By (c), $\rho M(\rho)\to0$ as $\rho\to0$, and $\rho^{n-1}\le r^{n-1}$ stays bounded. So $c_{-n}=0$.
:::

::: theorem Poles
Let $f$ be holomorphic on $D^*(a,r)$ and $m\ge1$. The following are equivalent: (a) $a$ is a pole of order $m$; (b) $f(z)=(z-a)^{-m}g(z)$ with $g$ holomorphic on $D(a,r)$ and $g(a)\ne0$; (c) $1/f$, extended by $0$ at $a$, is holomorphic near $a$ with a zero of order $m$. A singularity is a pole (of some order) if and only if $|f(z)|\to\infty$ as $z\to a$.
:::

::: proof
(a)⇔(b): take $g(z)=\sum_{n\ge-m}c_n(z-a)^{n+m}$, with $g(a)=c_{-m}$. Conversely, the Taylor series of $g$ divided by $(z-a)^m$ is the Laurent series of $f$, which by uniqueness determines the classification. (b)⇒(c): $1/f=(z-a)^m/g$ near $a$. (c)⇒(b): $1/f=(z-a)^mh$ with $h(a)\ne0$ by the isolated-zeros corollary, so $f=(z-a)^{-m}(1/h)$. For the last statement, (b) gives $|f|\to\infty$. Conversely, if $|f|\to\infty$ then $1/f$ is bounded near $a$ and tends to $0$, so it has a removable singularity with value $0$ at $a$. It is not identically $0$, so it has a zero of some finite order $m$, and (c) holds.
:::

We write $\ord_af=m$ for a zero of order $m$ and $\ord_af=-m$ for a pole of order $m$. Then $\ord_a(fg)=\ord_af+\ord_ag$. In the phase portrait the colours wind $\ord_af$ times around $a$, counter-clockwise for zeros and clockwise for poles (complex-functions module). An essential singularity has no order.

::: definition
$f$ is **meromorphic** on an open set $\Omega$ if it is holomorphic on $\Omega$ except at a set $P\subset\Omega$ of isolated points (not accumulating in $\Omega$), each of which is a pole.
:::

Quotients $g/h$ of holomorphic functions with $h\not\equiv0$ on a domain are meromorphic, by the isolated-zeros corollary. Examples are rational functions, $\tan z$ and $\Gamma(z)$.

### The point at infinity

If $f$ is holomorphic on $\{|z|>R\}$, its behaviour at $\infty$ is by definition that of $g(w)=f(1/w)$ at $w=0$. Its Laurent series on $|z|>R$ is $f(z)=\sum c_nz^n$, so $g(w)=\sum c_nw^{-n}$. **At infinity the roles flip: the positive powers $c_nz^n$, $n\ge1$, form the principal part.**

::: proposition
Let $f$ be entire. Then $\infty$ is removable iff $f$ is constant, a pole of order $m$ iff $f$ is a polynomial of degree $m$, and essential otherwise. In particular $e^z$, $\sin z$ and $\cos z$ have essential singularities at $\infty$.
:::

::: proof
The Laurent series of an entire $f$ on $|z|>0$ is its Taylor series $\sum_{n\ge0}c_nz^n$. Its principal part at $\infty$ is $\sum_{n\ge1}c_nz^n$, which has no terms iff $f$ is constant, and finitely many with $c_m\ne0$ the last iff $f$ is a polynomial of degree $m$.
:::

::: theorem
A function meromorphic on the Riemann sphere $\Chat$ (meromorphic on $\C$, with a pole or a removable singularity at $\infty$) is rational.
:::

::: proof
The poles are isolated, and $\infty$ has a pole-free punctured neighbourhood $\{|z|>R\}$. So all finite poles lie in the compact disc $\overline D(0,R)$, and there are finitely many, $a_1,\dots,a_k$. Let $P_j$ be the principal part at $a_j$, a polynomial in $1/(z-a_j)$, and let $P_\infty$ be the principal part at $\infty$, a polynomial in $z$. Then $h=f-P_\infty-\sum_jP_j$ is entire (all its singularities in $\C$ are removable) and bounded at $\infty$, since each $P_j\to0$ there. By Liouville $h$ is constant, so $f$ is a polynomial plus a sum of polynomials in $1/(z-a_j)$, which is rational.
:::

The proof gives the partial-fraction decomposition of a rational function as a by-product.

## Essential singularities

At an essential singularity $|f|$ neither stays bounded nor tends to $\infty$. Much more is true.

::: theorem Casorati–Weierstrass
If $a$ is an essential singularity of $f$, then for every $\delta>0$ the image $f\big(D^*(a,\delta)\big)$ is dense in $\C$.
:::

::: proof
Suppose instead that for some $\delta$ the image misses a disc $D(w_0,\eps)$, i.e. $|f(z)-w_0|\ge\eps$ on $D^*(a,\delta)$. Then $g=1/(f-w_0)$ is holomorphic and bounded by $1/\eps$ there, so $a$ is removable for $g$ by Riemann's theorem. If $g(a)\ne0$, then $f=w_0+1/g$ is bounded near $a$, so $a$ is removable for $f$. If $g(a)=0$, then $g\not\equiv0$ has a zero of finite order at $a$, and $f=w_0+1/g$ has a pole. Either way $a$ is not essential.
:::

For $e^{1/z}$ the density can be made explicit. For $w\ne0$, the equation $e^{1/z}=w$ means $1/z\in\log w=\{\Log w+2\pi ik\}$, so its solutions are
$$
z_k=\frac1{\Log w+2\pi ik},\qquad k\in\Z,\qquad |z_k|\le\frac1{2\pi|k|-|\Log w|}\to0 .
$$
Every $w\ne0$ is attained infinitely often in every neighbourhood of $0$, and $w=0$ is never attained.

<CasoratiFigure />

The example is typical. The density in Casorati–Weierstrass is far from the truth:

::: theorem Great Picard theorem
In every punctured neighbourhood of an essential singularity, $f$ attains every complex value infinitely often, with at most one exception.
:::

The proof is beyond this module. It goes through Bloch's theorem and Schottky's theorem, see Conway, Ch. XII. Applied at $\infty$ to a transcendental entire function, it gives the **little Picard theorem**: a nonconstant entire function omits at most one value. For polynomials this follows from the fundamental theorem of algebra, and $e^z$, which omits $0$, shows that one exception can occur.

::: remark Value distribution
Picard's theorem says *that* values are attained. Nevanlinna theory says *how often*. For a meromorphic function on $\C$ it compares the number of solutions of $f(z)=w$ in $|z|<r$ with a growth function of $f$, for all $w$ at once. Picard's theorem in its meromorphic form (a meromorphic function on $\C$ that omits three values is constant) follows from Nevanlinna's second main theorem. Vojta's dictionary translates this theory into Diophantine approximation, where the second main theorem corresponds to Schmidt's subspace theorem.
:::

## Exercises

::: exercise
Find the Laurent series of $\frac1{z(z-1)}$ on $0<|z|<1$ and on $|z|>1$. Read off $c_{-1}$ in each case.
:::

::: solution
$\frac1{z(z-1)}=\frac1{z-1}-\frac1z$. On $0<|z|<1$: $\frac1{z-1}=-\sum_{n\ge0}z^n$, so $f=-\frac1z-\sum_{n\ge0}z^n$ and $c_{-1}=-1$. On $|z|>1$: $\frac1{z-1}=\sum_{n\ge1}z^{-n}$, so $f=\sum_{n\ge2}z^{-n}$ and $c_{-1}=0$. The second value is the integral over a large circle divided by $2\pi i$, which vanishes because $f=O(|z|^{-2})$.
:::

::: exercise Reading the lab
Before using the lab, predict $c_{-1}$ for $\frac1{(z-1)(z-2)}$ on each of its three annuli. Then check.
:::

::: solution
From the expansions above: $0$ for $|z|<1$ (a power series), $-1$ for $1<|z|<2$, and $2^0-1=0$ for $|z|>2$. In terms of integrals: a circle of radius $\rho\in(1,2)$ encloses only the pole at $1$, where $f\approx\frac{-1}{z-1}$. A circle with $\rho>2$ encloses both, and the contributions $-1$ and $+1$ cancel.
:::

::: exercise
Classify the singularity at $0$ of (a) $\frac{1-\cos z}{z^2}$; (b) $\frac{z}{\sin z}$, and also its singularity at $\pi$; (c) $\sin\frac1z$; (d) $\frac1{e^z-1}$, and also its singularities at $2\pi ik$.
:::

::: solution
(a) Removable, with value $\frac12$: $1-\cos z=\frac{z^2}2-\frac{z^4}{24}+\cdots$. (b) Removable at $0$ with value $1$, since $\sin z=z(1-\frac{z^2}6+\cdots)$. At $\pi$, $\sin$ has a simple zero ($\sin'\pi=-1\ne0$) and the numerator does not vanish, so it is a simple pole. (c) Essential: $\sin\frac1z=\sum_k\frac{(-1)^k}{(2k+1)!}z^{-2k-1}$ has infinitely many negative powers. (d) $e^z-1$ has simple zeros at $2\pi ik$, since its derivative $e^z$ does not vanish. So $\frac1{e^z-1}$ has simple poles at every $2\pi ik$, including $0$.
:::

::: exercise
Let $f$ be holomorphic on $D^*(a,r)$ with $|f(z)|\le C|z-a|^{-3/2}$. Show that $a$ is a removable singularity or a simple pole.
:::

::: solution
By the estimate in the proof of Riemann's theorem, $|c_{-n}|\le\rho^nM(\rho)\le C\rho^{n-3/2}\to0$ as $\rho\to0$, for every $n\ge2$. So $c_{-n}=0$ for $n\ge2$, and only $c_{-1}$ can be nonzero.
:::

::: exercise Automorphisms of the sphere
Show that a bijection $f:\Chat\to\Chat$ that is meromorphic on $\Chat$ is a Möbius transformation $z\mapsto\frac{az+b}{cz+d}$, $ad-bc\ne0$.
:::

::: solution
By the theorem above, $f=p/q$ with $p,q$ coprime polynomials, not both constant. Let $d=\max(\deg p,\deg q)$. For all but finitely many $w\in\C$, the polynomial $p-wq$ has degree $d$ and $d$ distinct roots: a repeated root would be a common zero of $p-wq$ and $p'-wq'$, and eliminating $w$ shows that this happens only for finitely many $w$. These roots are $d$ distinct solutions of $f(z)=w$. Injectivity forces $d=1$, so $p$ and $q$ have degree at most $1$, which is the Möbius form. The condition $ad-bc\ne0$ is coprimality.
:::
