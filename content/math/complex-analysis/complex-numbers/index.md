<script setup>
import ArithmeticPlayground from './components/ArithmeticPlayground.vue'
import RootsExplorer from './components/RootsExplorer.vue'
</script>

The complex numbers can be introduced as "numbers with $i^2=-1$". That definition hides the main idea of the subject: **multiplication by a complex number is a similarity of the plane**. This module builds $\C$ from $\R^2$, proves that it is a field that cannot be ordered, and develops the geometry of its operations. Holomorphy and conformality, the topics of the later modules, rest on this geometry. The module ends with the Riemann sphere, the compact surface on which complex analysis naturally lives.

## Construction

::: definition The complex field
On $\R^2$ define
$$
(a,b)+(c,d) = (a+c,\; b+d), \qquad (a,b)\cdot(c,d) = (ac-bd,\; ad+bc).
$$
The set $\R^2$ with these operations is denoted $\C$. Write $1=(1,0)$, $i=(0,1)$, and identify $a\in\R$ with $(a,0)$, so that $(a,b) = a + bi$.
:::

::: theorem
$(\C,+,\cdot)$ is a field containing $\R$ as a subfield, and $i^2=-1$.
:::

::: proof
Associativity, commutativity and distributivity are direct computations. Additive identity and inverses are inherited from $\R^2$, and $1=(1,0)$ is a multiplicative identity. If $z=(a,b)\neq 0$ then $a^2+b^2>0$, and
$$
(a,b)\cdot\Big(\tfrac{a}{a^2+b^2},\, \tfrac{-b}{a^2+b^2}\Big) = (1,0).
$$
The map $a\mapsto (a,0)$ is an injective ring homomorphism. Finally, $(0,1)^2=(0\cdot 0-1\cdot 1,\,0)=(-1,0)$.
:::

The same field can be obtained algebraically as $\R[x]/(x^2+1)$: the polynomial $x^2+1$ is irreducible over $\R$, so the quotient is a field, and the class of $x$ plays the role of $i$. For analysis the most useful model is a third one, made of matrices.

::: proposition Matrix model
The map
$$
\rho: a+bi \;\longmapsto\; \begin{pmatrix} a & -b \\ b & a \end{pmatrix}
$$
is an injective ring homomorphism $\C\to M_2(\R)$. For every $w\in\C$, $\rho(w)$ is the matrix of the $\R$-linear map $z\mapsto wz$ in the basis $(1,i)$. Writing $w=r(\cos\theta+i\sin\theta)$ with $r=|w|$,
$$
\rho(w) = r\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix},
$$
that is, a rotation by $\theta$ composed with a dilation by $r$.
:::

::: proof
Compute $w\cdot 1 = a+bi$ and $w\cdot i = -b+ai$. These are the columns of $\rho(w)$. Linearity of $z\mapsto wz$ and $\rho(w_1w_2)=\rho(w_1)\rho(w_2)$ follow from associativity in $\C$. Injectivity is clear from the first column.
:::

::: remark
The image $\rho(\C)$ is precisely the set of real $2\times 2$ matrices that commute with $J=\rho(i)=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$. An $\R$-linear map $\R^2\to\R^2$ is therefore $\C$-linear if and only if it commutes with $J$. This is exactly what the **Cauchy–Riemann equations** say about the derivative of a function (see the holomorphy module).
:::

::: theorem
$\C$ admits no ordering compatible with its field structure.
:::

::: proof
In an ordered field every nonzero square is positive. Then $1=1^2>0$ and $-1=i^2>0$, so $0=1+(-1)>0$, a contradiction.
:::

## Conjugation, modulus and the triangle inequality

::: definition
For $z=a+bi$: $\Re z=a$, $\Im z=b$, the **conjugate** $\bar z=a-bi$, and the **modulus** $|z|=\sqrt{a^2+b^2}$.
:::

Conjugation is a field automorphism of $\C$ fixing $\R$ (indeed the only nontrivial *continuous* one). The basic identities, all immediate from the definitions, are
$$
z\bar z = |z|^2,\qquad \Re z=\tfrac{z+\bar z}{2},\qquad \Im z=\tfrac{z-\bar z}{2i},\qquad \overline{zw}=\bar z\,\bar w,\qquad |zw|=|z|\,|w|.
$$
The last one follows from the others: $|zw|^2 = zw\overline{zw} = z\bar z\, w\bar w$.

::: theorem Triangle inequality
For all $z,w\in\C$: $\;|z+w|\le |z|+|w|$ and $\;\big||z|-|w|\big|\le |z-w|$. Equality holds in the first if and only if one of $z,w$ is a nonnegative real multiple of the other.
:::

::: proof
$|z+w|^2 = |z|^2+|w|^2+2\Re(z\bar w) \le |z|^2+|w|^2+2|z\bar w| = (|z|+|w|)^2$, using $\Re u\le|u|$, with equality iff $z\bar w\ge 0$. The reverse inequality follows by applying the first to $z=(z-w)+w$ and symmetrically.
:::

Thus $d(z,w)=|z-w|$ is a metric, and $(\C,d)$ is isometric to Euclidean $\R^2$. In particular $\C$ is complete, and the Heine–Borel theorem holds: closed bounded sets are compact. A **domain** means a nonempty open connected subset $\Omega\subseteq\C$. For open sets, connected and path-connected are equivalent, and paths may even be taken polygonal with sides parallel to the axes.

## Polar form and the geometry of multiplication

Every $z\ne 0$ can be written $z=r(\cos\theta+i\sin\theta)$ with $r=|z|>0$. The angle $\theta$ is determined modulo $2\pi$. The set of all such $\theta$ is $\arg z$, a coset of $2\pi\Z$, and its unique representative in $(-\pi,\pi]$ is the **principal argument** $\Arg z$.

Until power series are available, write $e^{i\theta}:=\cos\theta+i\sin\theta$ as a notation. The addition formulas for $\cos$ and $\sin$ are *equivalent* to
$$
e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)},
$$
and hence
$$
\big(r e^{i\alpha}\big)\big(s e^{i\beta}\big) = rs\, e^{i(\alpha+\beta)}.
$$
**Moduli multiply and arguments add** (as cosets: $\arg(zw)=\arg z+\arg w$; this is false for $\Arg$). The power-series module proves that this notation agrees with the exponential function.

<ArithmeticPlayground />

::: corollary Similar triangles
For $z,w\ne 0$ the triangles $(0,1,w)$ and $(0,z,zw)$ are directly similar (same orientation), with ratio $|z|$.
:::

::: proof
The map $u\mapsto zu$ is a rotation–dilation fixing $0$. It sends $1\mapsto z$ and $w\mapsto zw$.
:::

::: theorem De Moivre
$(e^{i\theta})^n = e^{in\theta}$ for all $n\in\Z$.
:::

::: proof
Induction on $n\ge 0$ using the multiplication rule. For negative $n$ use $(e^{i\theta})^{-1}=e^{-i\theta}$, which holds because $e^{i\theta}e^{-i\theta}=e^{0}=1$.
:::

## Roots

::: theorem $n$-th roots
Let $n\ge 1$ and $w=\rho e^{i\varphi}\ne 0$. The equation $z^n=w$ has exactly $n$ solutions,
$$
z_k = \rho^{1/n}\, e^{i(\varphi+2\pi k)/n}, \qquad k=0,1,\dots,n-1.
$$
:::

::: proof
Writing $z=re^{i\theta}$, $z^n=w$ is equivalent to $r^n=\rho$ and $n\theta\equiv\varphi \pmod{2\pi}$, that is, $r=\rho^{1/n}$ and $\theta\in \frac{\varphi}{n}+\frac{2\pi}{n}\Z$. Modulo $2\pi$ this coset has exactly $n$ elements, namely those listed. Alternatively: there are at least these $n$ distinct roots, and a polynomial of degree $n$ over a field has at most $n$ roots.
:::

<RootsExplorer />

The $n$-th roots of unity $\mu_n=\{e^{2\pi i k/n}\}$ form a cyclic group of order $n$, generated by any *primitive* root $e^{2\pi i k/n}$ with $\gcd(k,n)=1$. For $n\ge 2$ they sum to zero, since $\sum_{k=0}^{n-1}\zeta^k=\frac{\zeta^n-1}{\zeta-1}=0$ for $\zeta=e^{2\pi i/n}$. Geometrically, the centroid of a regular polygon is its centre.

::: intuition Why roots foreshadow branching
In the figure, drag $w$ once around $0$. Each root moves to its neighbour: the *set* of roots returns to itself, but the individual roots are permuted cyclically. Hence no continuous function $s$ on $\C\setminus\{0\}$ can satisfy $s(w)^n=w$ for $n\ge2$. This is the first example of **monodromy**, made precise by covering spaces and Riemann surfaces.
:::

## The Riemann sphere

Many statements become simpler once a single point $\infty$ is added. For example, a Möbius map is a bijection only after one adds the value $1/0=\infty$.

::: definition Extended plane and stereographic projection
Let $\Chat=\C\cup\{\infty\}$ and $S^2=\{(x_1,x_2,x_3): x_1^2+x_2^2+x_3^2=1\}$ with north pole $N=(0,0,1)$. **Stereographic projection** $\sigma:\Chat\to S^2$ sends $z$ to the second intersection of the line through $N$ and $(\Re z,\Im z,0)$ with $S^2$, and $\infty\mapsto N$:
$$
\sigma(z) = \left(\frac{2\Re z}{1+|z|^2},\; \frac{2\Im z}{1+|z|^2},\; \frac{|z|^2-1}{|z|^2+1}\right).
$$
:::

::: proposition
$\sigma$ is a bijection $\Chat\to S^2$, and restricted to $\C$ it is a homeomorphism onto $S^2\setminus\{N\}$. The pulled-back Euclidean distance, the **chordal metric**, is
$$
\chi(z,w)=\frac{2|z-w|}{\sqrt{(1+|z|^2)(1+|w|^2)}},\qquad \chi(z,\infty)=\frac{2}{\sqrt{1+|z|^2}}.
$$
With it $\Chat$ is a compact metric space, the one-point compactification of $\C$. Neighbourhoods of $\infty$ are the complements of compact sets.
:::

::: proof
The inverse is $\sigma^{-1}(x_1,x_2,x_3)=\frac{x_1+ix_2}{1-x_3}$ for $x_3\ne1$. Both maps are continuous. The formula for $\chi$ follows by expanding $|\sigma(z)-\sigma(w)|^2 = 2-2\,\sigma(z)\cdot\sigma(w)$. Compactness follows because $S^2$ is compact.
:::

Two facts make the sphere useful (proofs in the Möbius module): $\sigma$ maps circles and lines in $\C$ to circles on $S^2$ (lines are the circles through $N$), and it is **conformal**: it preserves angles. Under $\sigma$, the map $z\mapsto 1/z$ is the rotation of the sphere by $\pi$ about the $x_1$-axis. In particular, $0$ and $\infty$ play symmetric roles.

## Exercises

::: exercise Parallelogram law
Prove $|z+w|^2+|z-w|^2=2(|z|^2+|w|^2)$ and interpret it geometrically.
:::

::: solution
Expand both terms with $|u|^2=u\bar u$. The cross terms $\pm 2\Re(z\bar w)$ cancel. The identity says: the sum of the squares of the diagonals of a parallelogram equals the sum of the squares of its four sides.
:::

::: exercise Square roots without trigonometry
For $w=a+bi$ with $b\neq 0$, show that the square roots of $w$ are
$$
\pm\left(\sqrt{\tfrac{|w|+a}{2}} + i\,\operatorname{sgn}(b)\sqrt{\tfrac{|w|-a}{2}}\right).
$$
:::

::: solution
Write $(x+iy)^2=w$, so $x^2-y^2=a$ and $2xy=b$. Also $x^2+y^2=|w|$ by taking moduli. Adding and subtracting gives $x^2=\frac{|w|+a}{2}$ and $y^2=\frac{|w|-a}{2}$. The sign of $xy$ must be that of $b$.
:::

::: exercise
Show that a real $2\times 2$ matrix $A$ commutes with $J=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$ if and only if $A=\rho(w)$ for some $w\in\C$. Deduce that conjugation $z\mapsto\bar z$ is $\R$-linear but not $\C$-linear.
:::

::: solution
Writing $A=\left(\begin{smallmatrix}p&q\\r&s\end{smallmatrix}\right)$, the condition $AJ=JA$ reads $\left(\begin{smallmatrix}q&-p\\s&-r\end{smallmatrix}\right)=\left(\begin{smallmatrix}-r&-s\\p&q\end{smallmatrix}\right)$, i.e. $s=p$ and $r=-q$. Conjugation has matrix $\operatorname{diag}(1,-1)$, which anticommutes with $J$.
:::

::: exercise Circles of Apollonius
For distinct $a,b\in\C$ and $\lambda>0$, $\lambda\ne1$, show that $\{z:|z-a|=\lambda|z-b|\}$ is a circle, and that $a$ and $b$ are symmetric with respect to it (that is, inverse to each other in it).
:::

::: solution
Squaring gives $|z|^2(1-\lambda^2) - 2\Re\big(z\,\overline{(a-\lambda^2 b)}\big) + |a|^2-\lambda^2|b|^2=0$, a circle with centre $c=\frac{a-\lambda^2 b}{1-\lambda^2}$. A direct computation gives $(a-c)\overline{(b-c)} = R^2$, where $R$ is the radius. This is exactly the condition for $a$ and $b$ to be inverse points.
:::

::: exercise Chordal antipodes
Show that $\sigma(z)$ and $\sigma(w)$ are antipodal on $S^2$ if and only if $w=-1/\bar z$.
:::
