<script setup>
import CauchyLab from './components/CauchyLab.vue'
</script>

Integration along curves turns the local condition $\dbar f=0$ into global statements. The central result is **Cauchy's theorem**: the integral of a holomorphic function over a closed curve depends only on how the curve winds around the points where the function is *not* holomorphic. This module develops the integral and the winding number, proves the Cauchy–Goursat theorem, and states the homology form of Cauchy's theorem. Together they are the foundation for everything that follows: the integral formula, residues, and the argument principle.

## Paths and contour integrals

::: definition
A **path** is a continuous, piecewise continuously differentiable map $\gamma:[a,b]\to\C$. It is **closed** if $\gamma(a)=\gamma(b)$, and its **trace** is $\gamma^*=\gamma([a,b])$. For $f$ continuous on $\gamma^*$,
$$
\int_\gamma f(z)\,\d z := \int_a^b f(\gamma(t))\,\gamma'(t)\,\d t,\qquad L(\gamma):=\int_a^b|\gamma'(t)|\,\d t.
$$
:::

The integral is $\C$-linear in $f$ and additive under concatenation of paths. It changes sign under reversal $\gamma^-(t)=\gamma(a+b-t)$. It is invariant under orientation-preserving $C^1$ reparametrisation, by the substitution rule applied to the real and imaginary parts.

::: proposition ML inequality
$$
\left|\int_\gamma f\,\d z\right|\le\int_a^b|f(\gamma(t))|\,|\gamma'(t)|\,\d t\le \max_{\gamma^*}|f|\cdot L(\gamma).
$$
:::

::: proof
Let $I=\int_\gamma f\,\d z$ and choose $\theta$ with $e^{-i\theta}I=|I|$. Then $|I|=\Re\int_a^b e^{-i\theta}f(\gamma)\gamma'\,\d t=\int_a^b\Re\big(e^{-i\theta}f(\gamma)\gamma'\big)\d t\le\int_a^b|f(\gamma)||\gamma'|\,\d t$.
:::

::: example The basic integral
Let $C_r(a)$ be the circle $t\mapsto a+re^{it}$, $t\in[0,2\pi]$. For $n\in\Z$,
$$
\oint_{C_r(a)}(z-a)^n\,\d z=\int_0^{2\pi}r^ne^{int}\,ire^{it}\,\d t = ir^{n+1}\int_0^{2\pi}e^{i(n+1)t}\,\d t=\begin{cases}2\pi i,& n=-1,\\ 0,& n\ne-1.\end{cases}
$$
Almost all of complex analysis follows from this computation combined with the theorems below.
:::

## Primitives

::: theorem Fundamental theorem
If $F$ is holomorphic on an open set containing $\gamma^*$ and $F'=f$ is continuous, then $\int_\gamma f\,\d z=F(\gamma(b))-F(\gamma(a))$. In particular $\oint_\gamma f\,\d z=0$ for every closed path $\gamma$.
:::

::: proof
On each interval where $\gamma$ is $C^1$, $(F\circ\gamma)'(t)=F'(\gamma(t))\gamma'(t)$ by the chain rule. Apply the real fundamental theorem of calculus to the real and imaginary parts, and sum over the intervals.
:::

Thus $(z-a)^n$ has a primitive on $\C\setminus\{a\}$ for $n\ne-1$, namely $(z-a)^{n+1}/(n+1)$. By the example above, $1/(z-a)$ **has none**. This is the integral form of the earlier theorem that there is no global logarithm.

::: theorem
For $f$ continuous on a domain $\Omega$, the following are equivalent: (a) $f$ has a primitive on $\Omega$; (b) $\oint_\gamma f\,\d z=0$ for every closed path in $\Omega$; (c) $\int_\gamma f\,\d z$ depends only on the endpoints of $\gamma$.
:::

::: proof
(a)⇒(b) is the fundamental theorem, and (b)⇔(c) is immediate. For (c)⇒(a), fix $z_0$ and set $F(z)=\int_{z_0}^z f$ along any path in $\Omega$, which is possible since $\Omega$ is path-connected. For small $h$ the segment $[z,z+h]$ lies in $\Omega$, so $F(z+h)-F(z)=\int_{[z,z+h]}f$. Then
$$
\left|\frac{F(z+h)-F(z)}{h}-f(z)\right|=\left|\frac1h\int_{[z,z+h]}\big(f(w)-f(z)\big)\d w\right|\le\max_{w\in[z,z+h]}|f(w)-f(z)|\to0
$$
by the ML inequality and continuity.
:::

## The winding number

::: definition Index
For a closed path $\gamma$ and $a\notin\gamma^*$, $\displaystyle n(\gamma,a):=\frac{1}{2\pi i}\oint_\gamma\frac{\d z}{z-a}$.
:::

::: theorem
$n(\gamma,a)$ is an integer. As a function of $a$ it is constant on each connected component of $\C\setminus\gamma^*$, and it vanishes on the unbounded component.
:::

::: proof
Let $g(t)=\int_a^t\frac{\gamma'(s)}{\gamma(s)-a}\,\d s$, which is continuous and piecewise $C^1$. Set $h(t)=e^{-g(t)}(\gamma(t)-a)$. Wherever $\gamma$ is differentiable, $h'=e^{-g}\big(-g'(\gamma-a)+\gamma'\big)=0$, so $h$ is constant. Hence $e^{-g(b)}(\gamma(b)-a)=\gamma(a)-a$. Since $\gamma(b)=\gamma(a)\ne a$, this gives $e^{g(b)}=1$, i.e. $g(b)=2\pi i\,n(\gamma,a)\in2\pi i\Z$.
Next, for $a,a'$ at distance at least $\delta>0$ from $\gamma^*$,
$$
|n(\gamma,a)-n(\gamma,a')|=\frac{|a-a'|}{2\pi}\left|\oint\frac{\d z}{(z-a)(z-a')}\right|\le\frac{|a-a'|L(\gamma)}{2\pi\delta^2},
$$
so $n(\gamma,\cdot)$ is continuous. Being integer-valued, it is locally constant, hence constant on components. Finally $|n(\gamma,a)|\le\frac{L(\gamma)}{2\pi\,\mathrm{dist}(a,\gamma^*)}<1$ for $|a|$ large, so $n=0$ on the unbounded component.
:::

The proof shows that $g(t)$ is a continuous logarithm of $\gamma(t)-a$ along the path. Its imaginary part is a continuous argument, so $n(\gamma,a)$ is **the net number of turns of $\gamma$ around $a$**. For a polygon this gives an exact finite formula, which the lab below uses:
$$
n(\gamma,a)=\frac1{2\pi}\sum_k\Arg\frac{v_{k+1}-a}{v_k-a},
$$
since each edge $[v_k,v_{k+1}]$ subtends an angle in $(-\pi,\pi)$ at $a$.

## The Cauchy–Goursat theorem

::: theorem Cauchy–Goursat
Let $f$ be holomorphic on an open set $\Omega$ and let $T\subset\Omega$ be a closed solid triangle. Then $\oint_{\partial T}f\,\d z=0$.
:::

::: proof
Let $I=\big|\oint_{\partial T}f\big|$, and let $d$ and $p$ be the diameter and perimeter of $T$. The midpoints of the sides cut $T$ into four congruent triangles. With boundaries oriented consistently, the interior edges cancel, so the four boundary integrals add up to $\oint_{\partial T}f$. Hence one of them, $T^1$, satisfies $\big|\oint_{\partial T^1}f\big|\ge I/4$. Iterating gives nested triangles $T^n$ with
$$
\Big|\oint_{\partial T^n}f\Big|\ge4^{-n}I,\qquad \mathrm{diam}\,T^n=2^{-n}d,\qquad L(\partial T^n)=2^{-n}p.
$$
By compactness, $\bigcap_n T^n=\{z_0\}$ for some $z_0\in T$. By complex differentiability, $f(z)=f(z_0)+f'(z_0)(z-z_0)+\eps(z)(z-z_0)$ with $\eps(z)\to0$ as $z\to z_0$. The affine part has a primitive, so its integral over $\partial T^n$ vanishes. By the ML inequality,
$$
4^{-n}I\le\Big|\oint_{\partial T^n}\eps(z)(z-z_0)\,\d z\Big|\le\sup_{T^n}|\eps|\cdot2^{-n}d\cdot2^{-n}p.
$$
So $I\le dp\sup_{T^n}|\eps|\to0$.
:::

::: remark
The proof uses only complex differentiability at each point. It does not assume that $f'$ is continuous, which was a hypothesis in Cauchy's original proof via Green's theorem. The same argument works if $f$ is merely continuous on $\Omega$ and holomorphic on $\Omega\setminus\{p\}$: cut out a small triangle around $p$ and apply the ML inequality. This strengthening is needed for the integral formula.
:::

::: theorem Cauchy’s theorem in a convex set
If $\Omega$ is convex and $f$ is holomorphic on $\Omega$, then $f$ has a primitive on $\Omega$, and $\oint_\gamma f\,\d z=0$ for every closed path $\gamma$ in $\Omega$.
:::

::: proof
Fix $z_0\in\Omega$ and set $F(z)=\int_{[z_0,z]}f$. By convexity the triangle with vertices $z_0,z,z+h$ lies in $\Omega$, and Goursat gives $F(z+h)-F(z)=\int_{[z,z+h]}f$. The estimate in the proof of the previous equivalence theorem then shows $F'=f$.
:::

## The general Cauchy theorem

Convexity is far more than necessary. The correct hypothesis is topological, and it is stated with winding numbers.

::: definition
A **cycle** is a formal sum $\Gamma=\gamma_1+\dots+\gamma_k$ of closed paths, with $\int_\Gamma=\sum_j\int_{\gamma_j}$. A cycle $\Gamma$ in an open set $\Omega$ is **null-homologous in $\Omega$** if $n(\Gamma,a)=0$ for every $a\notin\Omega$.
:::

::: theorem Cauchy’s theorem, homology version
Let $f$ be holomorphic on an open set $\Omega$ and let $\Gamma$ be a cycle that is null-homologous in $\Omega$. Then
$$
\oint_\Gamma f\,\d z=0\qquad\text{and}\qquad n(\Gamma,z)\,f(z)=\frac1{2\pi i}\oint_\Gamma\frac{f(w)}{w-z}\,\d w\quad(z\in\Omega\setminus\Gamma^*).
$$
:::

The short proof by Dixon (1971) is given in the integral-formula module, since it needs Liouville's theorem. Two consequences are worth noting now. Integrals of holomorphic functions over homotopic closed curves agree. On a **simply connected** domain every cycle is null-homologous, so every holomorphic function has a primitive and every nonvanishing holomorphic function has a logarithm.

## The lab: integrals that depend only on winding numbers

The theorem can be checked on a class of functions where everything is explicit.

::: proposition
Let $f(z)=g(z)+\sum_{k}c_k(z-a_k)^{-m_k}$ with $g$ entire, $c_k\in\C$, and integers $m_k\ge1$. For every closed path $\gamma$ avoiding the $a_k$,
$$
\oint_\gamma f\,\d z = 2\pi i\sum_{k:\,m_k=1}n(\gamma,a_k)\,c_k .
$$
:::

::: proof
$\oint_\gamma g=0$ by Cauchy's theorem in the convex set $\C$. For $m\ge2$, $(z-a)^{-m}$ has the primitive $(z-a)^{1-m}/(1-m)$ on $\C\setminus\{a\}$. For $m=1$ the integral is $2\pi i\,n(\gamma,a)$ by definition.
:::

This is the residue theorem for this class of functions: $c_k$ is the residue at a simple pole $a_k$. The Laurent-series module shows that every isolated singularity locally looks like this, up to a holomorphic remainder, and the general residue theorem follows.

<CauchyLab />

Some things to try in the lab:

- **Path independence.** Drag a vertex around without crossing any $a_k$. The green running-integral curve changes, but its end point stays where it was: the integral depends only on the homology class of $\gamma$ in $\C\setminus\{a_k\}$.
- **Jumps.** Drag a vertex across a simple pole $a_k$. The winding number changes by $\pm1$, and the integral jumps by $\pm2\pi i\,c_k$.
- **Winding twice.** With the pentagram, a pole in the central pentagon contributes $2\cdot2\pi i\,c_k$.
- **Invisible terms.** Change the entire part, or the orders of the large dots. The end point does not move.

## Numerical aside: why the quadrature is so accurate

The lab computes integrals with composite Gauss–Legendre quadrature. For an integrand analytic inside the **Bernstein ellipse** $E_\rho$ with foci at the ends of a segment (sum of semi-axes $\rho>1$ in normalised units) and bounded there by $M$, the $(n+1)$-point rule has error at most $\frac{64M}{15(\rho^2-1)\rho^{2n}}$ (Trefethen 2008, Thm. 4.5; see also *ATAP*, Ch. 19). The convergence is geometric, and its rate is governed by the distance from the segment to the nearest singularity. You can see this in the lab: drag a pole close to an edge and the reported error grows by orders of magnitude. On a circle the trapezoidal rule is even better. For integrands analytic in an annulus it converges like $\rho^{-N}$ (Trefethen–Weideman 2014). Both bounds come from estimating Chebyshev or Fourier coefficients of an analytic function, and those estimates are obtained by shifting a contour, i.e. by Cauchy's theorem.

## Exercises

::: exercise
Compute $\oint_{|z|=2}\frac{\d z}{z^2+1}$ and $\oint_{|z-i|=1}\frac{\d z}{z^2+1}$.
:::

::: solution
$\frac1{z^2+1}=\frac1{2i}\Big(\frac1{z-i}-\frac1{z+i}\Big)$. For $|z|=2$ both poles have winding number $1$, giving $2\pi i\cdot\frac1{2i}(1-1)=0$. For $|z-i|=1$ only $i$ is enclosed ($|{-i}-i|=2>1$), giving $2\pi i\cdot\frac1{2i}=\pi$.
:::

::: exercise A first real integral
Let $\gamma_R$ be the segment $[-R,R]$ followed by the upper half-circle $C_R^+$. Show that $\big|\int_{C_R^+}\frac{\d z}{1+z^2}\big|\le\frac{\pi R}{R^2-1}$, and deduce $\int_{-\infty}^{\infty}\frac{\d x}{1+x^2}=\pi$.
:::

::: solution
On $|z|=R>1$, $|1+z^2|\ge R^2-1$ and $L(C_R^+)=\pi R$, which gives the bound by ML. For $R>1$, $n(\gamma_R,i)=1$ and $n(\gamma_R,-i)=0$, so $\oint_{\gamma_R}=\pi$ by the proposition. Let $R\to\infty$.
:::

::: exercise
Prove that for the positively oriented circle $C_r(c)$, $n(C_r(c),a)=1$ if $|a-c|<r$ and $0$ if $|a-c|>r$.
:::

::: solution
The two sets are the components of $\C\setminus C_r(c)$, the second one unbounded. On the first, $n$ is constant and equals $n(C_r(c),c)=1$ by the basic integral. On the second it is $0$.
:::

::: exercise
Let $f$ be continuous on $\overline{\D}$ and holomorphic on $\D$. Show that $\oint_{|z|=1}f\,\d z=0$.
:::

::: solution
For $r<1$, $\oint_{|z|=r}f=0$ by Cauchy in the convex disc $\D$. Write the integral as $\int_0^{2\pi}f(re^{it})\,ire^{it}\,\d t$. Uniform continuity of $f$ on $\overline\D$ lets $r\to1$ under the integral sign.
:::

::: exercise A figure-eight
Using the lab's figure-eight contour, explain why a simple pole in the left lobe and one in the right lobe with the same coefficient $c$ give $\oint f=0$. Then construct a closed path $\gamma$ and points $a,b$ with $n(\gamma,a)=n(\gamma,b)=0$ but such that $\gamma$ is not contractible in $\C\setminus\{a,b\}$.
:::

::: solution
The lobes have opposite orientation, so the winding numbers are $+1$ and $-1$ and the contributions cancel. For the second part, take the commutator path $\alpha\beta\alpha^{-1}\beta^{-1}$, where $\alpha$ and $\beta$ are loops around $a$ and $b$. Every winding number is $0$, so it is null-homologous, but it is not null-homotopic because $\pi_1$ of the twice-punctured plane is free and non-abelian. Cauchy's theorem only needs homology, so it still gives $\oint f=0$ for every $f$ holomorphic off $\{a,b\}$.
:::
