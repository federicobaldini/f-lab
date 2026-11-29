<script setup>
import ArgumentLab from './components/ArgumentLab.vue'
import RoucheFigure from './components/RoucheFigure.vue'
</script>

**Zeros and poles can be counted without finding them: the number of zeros minus poles inside a curve is the number of times the image curve winds around $0$.** This is the residue theorem applied to the logarithmic derivative $f'/f$, whose residues are the orders of the zeros and poles. The count is an integer that changes only when something crosses the curve, so it is stable under small perturbations. That stability is Rouché's theorem, and from it come Hurwitz's theorem on limits of holomorphic functions, the local behaviour of a holomorphic map near a point, and the open mapping theorem.

## The argument principle

::: lemma
Let $f$ be meromorphic near $a$ and not identically zero, and let $g$ be holomorphic near $a$. Then
$$
\Res_a\Big(g\frac{f'}f\Big)=g(a)\ord_af .
$$
:::

::: proof
Write $f=(z-a)^mh$ with $m=\ord_af$ and $h$ holomorphic and nonzero near $a$ (Laurent-series module). Then $\frac{f'}f=\frac m{z-a}+\frac{h'}h$, and $\frac{h'}h$ is holomorphic near $a$. Multiplying by $g=g(a)+O(z-a)$, the coefficient of $(z-a)^{-1}$ is $mg(a)$.
:::

::: theorem Argument principle
Let $f$ be meromorphic on an open set $\Omega$ and not identically zero on any component, let $g$ be holomorphic on $\Omega$, and let $\Gamma$ be a cycle that is null-homologous in $\Omega$ and passes through no zero or pole of $f$. Then
$$
\frac1{2\pi i}\oint_\Gamma g(z)\frac{f'(z)}{f(z)}\,\d z=\sum_an(\Gamma,a)\,g(a)\ord_af,
$$
where the sum runs over the zeros and poles of $f$ (only finitely many terms are nonzero). In particular, for $g=1$,
$$
\frac1{2\pi i}\oint_\Gamma\frac{f'}f\,\d z=n(f\circ\Gamma,0)=Z-P,
$$
where $Z$ and $P$ are the numbers of zeros and poles, counted with multiplicity and weighted by $n(\Gamma,\cdot)$.
:::

::: proof
The set $K=\Gamma^*\cup\{z\notin\Gamma^*:n(\Gamma,z)\ne0\}$ is compact and contained in $\Omega$ (residue-theorem module). Zeros and poles of $f$ do not accumulate in $\Omega$, so $K$ contains only finitely many. Apply the residue theorem to $gf'/f$ together with the lemma. For the second formula, if $\gamma:[0,1]\to\C$ is one of the closed paths of $\Gamma$, then $f\circ\gamma$ is a closed path avoiding $0$, and
$$
\int_{f\circ\gamma}\frac{\d w}w=\int_0^1\frac{f'(\gamma(t))\gamma'(t)}{f(\gamma(t))}\,\d t=\int_\gamma\frac{f'}f\,\d z .
$$
:::

The name comes from the second formula. $f'/f$ is the derivative of a local branch of $\log f$, so $\frac1{2\pi i}\oint f'/f$ measures the total change of $\arg f$ along $\Gamma$ in units of $2\pi$. This is the same count as the colour cycles in a phase portrait (complex-functions module), now for a whole region at once.

<ArgumentLab />

Things to try:

- **Crossing.** Drag the double zero across $\gamma$. The winding number jumps by $2$, and the unwrapped argument gains or loses two full turns.
- **Cancellation.** Put a simple zero and a simple pole inside $\gamma$ next to each other. The image curve no longer goes around $0$: $Z-P=0$, although $f$ has a zero inside.
- **Shrinking.** Make $\gamma$ a small circle around a single zero of order $m$. The image curve is close to a small circle traversed $m$ times. This is the local picture used in the open mapping theorem below.

::: remark Finding zeros with contour integrals
With $g(z)=z^k$, the generalised formula gives the power sums $\sum_jz_j^k$ of the zeros minus those of the poles inside $\Gamma$. If $\Gamma$ encloses $N$ zeros and no poles, these $N$ power sums determine the polynomial with roots $z_1,\dots,z_N$ (Newton's identities), and its roots can be computed. Delves and Lyness (1967) turned this into a numerical method, with the integrals computed by quadrature. Splitting the region keeps $N$ small, which matters because recovering roots from power sums is ill-conditioned for large $N$.
:::

## Rouché’s theorem

::: theorem Rouché, symmetric form
Let $f,g$ be meromorphic on $\Omega$ and $\Gamma$ a null-homologous cycle in $\Omega$ with $n(\Gamma,a)\in\{0,1\}$ for all $a\notin\Gamma^*$. If
$$
|f(z)+g(z)|<|f(z)|+|g(z)|\qquad\text{for all }z\in\Gamma^*,
$$
then $Z_f-P_f=Z_g-P_g$, where $Z$ and $P$ count zeros and poles inside $\Gamma$ (the points with $n(\Gamma,a)=1$) with multiplicity.
:::

::: proof
The strict inequality forces $f,g$ to be finite and nonzero on $\Gamma^*$, and $h=f/g$ to satisfy $|h+1|<|h|+1$ there. Equality $|h+1|=|h|+1$ holds exactly when $h\in[0,\infty)$, so $h(\Gamma^*)\subset\C\setminus[0,\infty)$. On that slit plane there is a holomorphic branch $L$ of $\log$. Near each point of $\Gamma^*$, $L\circ h$ is a primitive of $h'/h$, and composing with each closed path of $\Gamma$ gives $\oint_\Gamma h'/h=0$. Since $\frac{h'}h=\frac{f'}f-\frac{g'}g$, the argument principle gives $(Z_f-P_f)-(Z_g-P_g)=0$.
:::

The more familiar form follows: if $|f-g|<|g|$ on $\Gamma^*$, apply the theorem to $f$ and $-g$, since $|f-g|<|g|\le|f|+|g|$. This symmetric version is due to Glicksberg (1976). In words: **a perturbation smaller than the function on the curve cannot change the count inside.**

::: example
$p(z)=z^5+3z+1$ has exactly one zero in $|z|<1$ and all five in $|z|<2$. On $|z|=1$: $|z^5+1|\le2<3=|3z|$, so $p$ has as many zeros in the disc as $3z$, namely one. On $|z|=2$: $|3z+1|\le7<32=|z^5|$, so $p$ has as many as $z^5$, namely five.
:::

The same argument proves the fundamental theorem of algebra again: for $p(z)=z^n+a_{n-1}z^{n-1}+\dots+a_0$ and $R$ large, $|p(z)-z^n|<|z^n|$ on $|z|=R$, so $p$ has $n$ zeros in $D(0,R)$.

<RoucheFigure />

The test fails on circles where no single term dominates. For $z^5+3z+1$ at $r=1.3$, $|z^5|\approx3.7$ and $|3z|=3.9$ are comparable. The roots are still where they are, but this particular comparison cannot certify how many lie inside. Rouché gives sufficient conditions, and choosing a good comparison function is the art of using it.

## Hurwitz’s theorem and the open mapping theorem

::: theorem Hurwitz
Let $f_n\to f$ uniformly on compact subsets of a domain $\Omega$, with all $f_n$ and $f$ holomorphic and $f\not\equiv0$. If $\overline D(a,r)\subset\Omega$ and $f$ has no zero on $|z-a|=r$, then for all large $n$, $f_n$ and $f$ have the same number of zeros in $D(a,r)$, counted with multiplicity.
:::

::: proof
Let $\mu=\min_{|z-a|=r}|f|>0$. For large $n$, $|f_n-f|<\mu\le|f|$ on the circle, and Rouché applies.
:::

::: corollary
Under the hypotheses of the convergence, without assuming $f\not\equiv0$: (a) if no $f_n$ has a zero in $\Omega$, then $f$ has no zero or $f\equiv0$; (b) if every $f_n$ is injective, then $f$ is injective or constant.
:::

::: proof
(a) If $f\not\equiv0$ and $f(a)=0$, choose $r$ with $f\ne0$ on $0<|z-a|\le r$ (isolated zeros). By Hurwitz, $f_n$ has zeros in $D(a,r)$ for large $n$. (b) Suppose $f$ is not constant and $f(a)=f(b)$ for some $a\ne b$. Apply (a) on $\Omega\setminus\{b\}$, which is still connected (removing a point from a domain in $\C$ leaves it connected), to $f_n-f_n(b)$, which has no zero there by injectivity. The limit $f-f(b)$ vanishes at $a$ but is not identically zero, a contradiction.
:::

Part (b) is the step in the proof of the Riemann mapping theorem that shows that a limit of conformal maps is conformal.

::: theorem Local mapping theorem
Let $f$ be holomorphic and nonconstant near $a$, with $w_0=f(a)$ and $m=\ord_a(f-w_0)\ge1$. Then there are $\eps,\delta>0$ such that for every $w$ with $0<|w-w_0|<\delta$, the equation $f(z)=w$ has exactly $m$ solutions in $D(a,\eps)$, all simple.
:::

::: proof
Zeros of $f-w_0$ and of $f'$ are isolated (unless $f'\equiv0$, which would make $f$ constant). So there is $\eps>0$ with $\overline D(a,\eps)$ in the domain and $f(z)\ne w_0$, $f'(z)\ne0$ for $0<|z-a|\le\eps$. Let $\delta=\min_{|z-a|=\eps}|f(z)-w_0|>0$. For $|w-w_0|<\delta$, on the circle $|(f-w)-(f-w_0)|=|w-w_0|<|f-w_0|$, so $f-w$ has exactly $m$ zeros in $D(a,\eps)$ by Rouché. If $w\ne w_0$, none of them is $a$, so $f'\ne0$ there and each zero is simple.
:::

Near a point where $f'(a)\ne0$ the map is locally one-to-one. Near a zero of $f'$ of order $m-1$ it is locally $m$-to-one, like $z\mapsto z^m$. This is what the lab shows for a small circle around a zero of order $m$.

::: corollary Open mapping theorem
A nonconstant holomorphic function on a domain maps open sets to open sets.
:::

::: proof
By the local mapping theorem, every value $w_0=f(a)$ has a neighbourhood $D(w_0,\delta)$ contained in $f(D(a,\eps))$.
:::

::: corollary Maximum modulus principle
If $f$ is holomorphic on a domain $\Omega$ and $|f|$ has a local maximum at some point, then $f$ is constant.
:::

::: proof
If $f$ is not constant, $f(D(a,\eps))$ is an open set containing $f(a)$, so it contains points of larger modulus than $|f(a)|$.
:::

The maximum-modulus module develops this into the Schwarz lemma.

::: corollary Inverse function theorem
If $f$ is holomorphic and injective on an open set $\Omega$, then $f'\ne0$ on $\Omega$, $f(\Omega)$ is open, and $f^{-1}:f(\Omega)\to\Omega$ is holomorphic with $(f^{-1})'(w)=1/f'(f^{-1}(w))$.
:::

::: proof
If $f'(a)=0$, then $m\ge2$ in the local mapping theorem, and $f$ would take nearby values $m$ times, contradicting injectivity. $f$ is open, so $f^{-1}$ is continuous. Then for $w\to w_1$, $z=f^{-1}(w)\to z_1=f^{-1}(w_1)$ and
$$
\frac{f^{-1}(w)-f^{-1}(w_1)}{w-w_1}=\frac{z-z_1}{f(z)-f(z_1)}\to\frac1{f'(z_1)} .
$$
:::

So an injective holomorphic map is automatically **conformal**, with angle-preserving derivative everywhere and holomorphic inverse. In real analysis, $x\mapsto x^3$ is a smooth bijection of $\R$ with $f'(0)=0$ and a non-differentiable inverse. That cannot happen here.

::: remark Degree
$n(f\circ\gamma,0)$ is the degree of the map $\gamma(t)\mapsto f(\gamma(t))/|f(\gamma(t))|$ from a circle to a circle. The argument principle says that this degree counts the zeros inside, with multiplicity. In higher dimensions the Brouwer degree of $f/|f|$ on a sphere counts the zeros of a vector field inside it with signs (indices). Holomorphic maps are special because every index is positive: a zero of order $m$ contributes exactly $m$, never $-m$. This positivity is the reason complex zero counting has no cancellation, and it is why complex algebraic geometry has intersection numbers that are honest counts.
:::

## Exercises

::: exercise
Show that $z^4+6z+3$ has exactly three zeros in the annulus $1<|z|<2$.
:::

::: solution
On $|z|=1$: $|z^4+3|\le4<6=|6z|$, so one zero in $|z|<1$. On $|z|=2$: $|6z+3|\le15<16=|z^4|$, so four zeros in $|z|<2$. There is no zero on $|z|=1$ (the strict inequality rules it out), so there are $4-1=3$ zeros in the annulus. Check with the second preset of the Rouché figure.
:::

::: exercise
Let $\lambda>1$. Show that $ze^{\lambda-z}=1$ has exactly one solution in the unit disc, and that it is real and positive.
:::

::: solution
On $|z|=1$, $|ze^{\lambda-z}|=e^{\lambda-\Re z}\ge e^{\lambda-1}>1$. By Rouché, $ze^{\lambda-z}-1$ has as many zeros in $\D$ as $ze^{\lambda-z}$, namely one (at $0$). The real function $h(x)=xe^{\lambda-x}-1$ has $h(0)=-1<0<e^{\lambda-1}-1=h(1)$, so it has a zero in $(0,1)$, and by uniqueness this is the one.
:::

::: exercise Reading the lab
Set up the lab with a double zero and a simple pole inside $\gamma$. Predict the winding number and the shape of the image curve for a very small circle around the double zero, and for a circle enclosing both points.
:::

::: solution
Around the double zero only: $f(z)\approx c(z-a)^2$, so the image is close to a small circle around $0$ traversed twice, and the winding number is $2$. Around both points: $Z-P=2-1=1$, so the image curve winds once around $0$. Far from both, $f\approx c'(z-a)$ to leading order, which is consistent with a single winding.
:::

::: exercise Hurwitz and partial sums
Show that for every $R>0$ the partial sums $S_N(z)=\sum_{n\le N}z^n/n!$ have no zeros in $|z|<R$ once $N$ is large enough. How does this fit with the zeros of $S_N$ in the power-series module, which lie near $|z|=N/e$?
:::

::: solution
$S_N\to e^z$ uniformly on $\overline D(0,R+1)$, and $e^z$ has no zeros. By Hurwitz with $f=e^z$ on the disc $D(0,R)$, $S_N$ has no zeros there for large $N$. This is consistent: the zeros escape to infinity, near $N$ times the Szegő curve, whose points have modulus at least $W(1/e)\approx0.28$, so $|z|\gtrsim0.28N\to\infty$.
:::

::: exercise
Let $f$ be holomorphic on a neighbourhood of $\overline\D$ with $|f(z)|<1$ for $|z|=1$. Show that $f$ has exactly one fixed point in $\D$.
:::

::: solution
On $|z|=1$, $|(f(z)-z)-(-z)|=|f(z)|<1=|-z|$. By Rouché, $f(z)-z$ has as many zeros in $\D$ as $-z$, namely one.
:::
