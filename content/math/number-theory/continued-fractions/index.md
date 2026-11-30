<script setup>
import ApproximationRecords from './components/ApproximationRecords.vue'
import KleinSails from './components/KleinSails.vue'
import PellTable from './components/PellTable.vue'
</script>

The Euclidean algorithm divides, keeps the remainder, inverts and repeats. Nothing in that loop needs integers. Applied to a real number $\alpha$, it produces a sequence of integers $[a_0;a_1,a_2,\dots]$ that encodes $\alpha$ completely. **The truncations of that sequence are the best rational approximations of $\alpha$:** no fraction with a smaller denominator comes closer. This module builds the expansion and proves that best-approximation property, together with Dirichlet's bound $|\alpha-p/q|<1/q^2$. It then gives Klein's picture of the convergents as corners of two lattice polygons, and proves Lagrange's theorem that the expansion is eventually periodic exactly for quadratic irrationals. The last section uses the period of $\sqrt d$ to solve Pell's equation $x^2-dy^2=1$. The prerequisites are the [Euclidean algorithm](/math/number-theory/divisibility-and-primes) and [monotone convergence](/math/real-analysis/sequences).

## From the Euclidean algorithm to real numbers

The remark at the end of the Euclidean-algorithm section of [Divisibility and Primes](/math/number-theory/divisibility-and-primes) observed that the quotients of the algorithm on $1071$ and $462$ describe the fraction:
$$
1071=2\cdot462+147,\quad 462=3\cdot147+21,\quad 147=7\cdot21
\qquad\Longrightarrow\qquad
\frac{1071}{462}=2+\cfrac{1}{3+\cfrac{1}{7}}.
$$
Each step writes a number as its integer part plus a fractional part, then inverts the fractional part. That description makes sense for any real number.

::: definition Continued fraction algorithm
Let $\alpha\in\R$. Put $\alpha_0=\alpha$ and, as long as $\alpha_n\notin\Z$,
$$
a_n=\lfloor\alpha_n\rfloor,\qquad \alpha_{n+1}=\frac{1}{\alpha_n-a_n}.
$$
If some $\alpha_N$ is an integer, put $a_N=\alpha_N$ and stop. The integers $a_n$ are the **partial quotients** of $\alpha$, and the real numbers $\alpha_n$ are its **complete quotients**. The sequence $[a_0;a_1,a_2,\dots]$ is the **continued fraction expansion** of $\alpha$.
:::

Since $0<\alpha_n-a_n<1$, every $\alpha_{n+1}$ is greater than $1$, so $a_n\ge1$ for all $n\ge1$. Only $a_0$ can be zero or negative. For any real numbers $x_0$ and $x_1,\dots,x_n>0$ we write
$$
[x_0;x_1,\dots,x_n]=x_0+\cfrac{1}{x_1+\cfrac{1}{\ddots+\cfrac{1}{x_n}}}.
$$
By construction $\alpha=[a_0;\alpha_1]=[a_0;a_1,\alpha_2]=\dots=[a_0;a_1,\dots,a_n,\alpha_{n+1}]$, which is a **simple continued fraction** with a real last entry.

::: proposition Finite expansions are rationals
The algorithm stops if and only if $\alpha\in\Q$. For $\alpha=a/b$ with $b\ge1$, the partial quotients are the quotients of the Euclidean algorithm on $a$ and $b$.
:::

::: proof
If $\alpha_n=r_{n-1}/r_n$ is a quotient of two consecutive remainders, then the division $r_{n-1}=a_nr_n+r_{n+1}$ with $0\le r_{n+1}<r_n$ gives $a_n=\lfloor\alpha_n\rfloor$ and, if $r_{n+1}\neq0$, $\alpha_{n+1}=r_n/r_{n+1}$. Starting from $r_{-1}=a$ and $r_0=b$, the algorithm therefore runs in step with the Euclidean algorithm and stops when it does. Conversely, if the algorithm stops at $\alpha_N\in\Z$, then $\alpha=[a_0;a_1,\dots,a_N]$ is built from integers by finitely many additions and inversions, so it is rational.
:::

### Convergents

::: definition Convergents
The **convergents** of $[a_0;a_1,a_2,\dots]$ are the fractions $p_n/q_n=[a_0;a_1,\dots,a_n]$, where the integers $p_n,q_n$ are defined by

$$
\begin{aligned}
p_{-2}&=0, & p_{-1}&=1, & p_n&=a_np_{n-1}+p_{n-2},\\
q_{-2}&=1, & q_{-1}&=0, & q_n&=a_nq_{n-1}+q_{n-2}\qquad(n\ge0).
\end{aligned}
$$ (1)
:::

That these recurrences compute $[a_0;\dots,a_n]$ is the content of the next theorem. It is clearest in matrix form.

::: theorem Matrix form of the convergents
For integers $a_0$ and $a_1,\dots,a_n\ge1$,
$$
\begin{pmatrix}a_0&1\\1&0\end{pmatrix}\begin{pmatrix}a_1&1\\1&0\end{pmatrix}\cdots\begin{pmatrix}a_n&1\\1&0\end{pmatrix}=\begin{pmatrix}p_n&p_{n-1}\\q_n&q_{n-1}\end{pmatrix}.
$$
Consequently:

1. for every real $x>0$, $\;[a_0;a_1,\dots,a_n,x]=\dfrac{xp_n+p_{n-1}}{xq_n+q_{n-1}}$, and in particular $[a_0;\dots,a_n]=p_n/q_n$;
2. (**determinant identity**) $\;p_nq_{n-1}-p_{n-1}q_n=(-1)^{n-1}$, so $\gcd(p_n,q_n)=1$.
:::

::: proof
The matrix identity holds for $n=0$, because the right side is $\left(\begin{smallmatrix}a_0&1\\1&0\end{smallmatrix}\right)$ by (1). Multiplying $\left(\begin{smallmatrix}p_{n-1}&p_{n-2}\\q_{n-1}&q_{n-2}\end{smallmatrix}\right)$ on the right by $\left(\begin{smallmatrix}a_n&1\\1&0\end{smallmatrix}\right)$ gives first column $(a_np_{n-1}+p_{n-2},\,a_nq_{n-1}+q_{n-2})$, which is $(p_n,q_n)$, and second column $(p_{n-1},q_{n-1})$. Induction finishes it.

For (1), let $M=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ act on $\R\cup\{\infty\}$ by $M\cdot x=(ax+b)/(cx+d)$. This action respects products, and $\left(\begin{smallmatrix}a_k&1\\1&0\end{smallmatrix}\right)\cdot x=a_k+1/x$. So $[a_0;a_1,\dots,a_n,x]$ is the product matrix applied to $x$, which is $(xp_n+p_{n-1})/(xq_n+q_{n-1})$. Letting $x\to\infty$ gives $[a_0;\dots,a_n]=p_n/q_n$, since $[a_0;\dots,a_n,x]\to[a_0;\dots,a_n]$ as $x\to\infty$. For (2), take determinants: each factor has determinant $-1$, so $p_nq_{n-1}-p_{n-1}q_n=(-1)^{n+1}=(-1)^{n-1}$. A common divisor of $p_n$ and $q_n$ divides $\pm1$.
:::

::: example 157/68
$157=2\cdot68+21$, $68=3\cdot21+5$, $21=4\cdot5+1$ and $5=5\cdot1$, so $157/68=[2;3,4,5]$. The recurrences give
$$
\frac{p_n}{q_n}:\quad \frac21,\ \frac73,\ \frac{30}{13},\ \frac{157}{68},
$$
and $157\cdot13-30\cdot68=2041-2040=1=(-1)^{3-1}$.
:::

Let $F_1=F_2=1$, $F_{k+1}=F_k+F_{k-1}$ be the Fibonacci numbers. Since $q_0=1=F_1$, $q_1=a_1\ge F_2$ and $q_n=a_nq_{n-1}+q_{n-2}\ge q_{n-1}+q_{n-2}$, induction gives $q_n\ge F_{n+1}$. Denominators grow at least exponentially, and the golden ratio $\varphi=[1;1,1,\dots]$, with all $a_n=1$, has $q_n=F_{n+1}$ exactly.

## Convergence and the error formula

From now on, $\alpha$ is irrational, so the expansion is infinite and $\alpha_{n+1}>a_{n+1}$ for every $n$.

::: theorem Error formula
For every $n\ge0$,

$$
\alpha-\frac{p_n}{q_n}=\frac{(-1)^n}{q_n\,(\alpha_{n+1}q_n+q_{n-1})},
$$ (2)

hence
$$
\frac{1}{q_n(q_{n+1}+q_n)}<\left|\alpha-\frac{p_n}{q_n}\right|<\frac{1}{q_nq_{n+1}}\le\frac{1}{q_n^2}.
$$
In particular the convergents lie alternately below ($n$ even) and above ($n$ odd) $\alpha$, and $p_n/q_n\to\alpha$.
:::

::: proof
By the theorem above with $x=\alpha_{n+1}$, $\alpha=(\alpha_{n+1}p_n+p_{n-1})/(\alpha_{n+1}q_n+q_{n-1})$. Subtract $p_n/q_n$ and use the determinant identity:
$$
\alpha-\frac{p_n}{q_n}=\frac{p_{n-1}q_n-p_nq_{n-1}}{q_n(\alpha_{n+1}q_n+q_{n-1})}=\frac{(-1)^n}{q_n(\alpha_{n+1}q_n+q_{n-1})}.
$$
Since $a_{n+1}<\alpha_{n+1}<a_{n+1}+1$, the factor $\alpha_{n+1}q_n+q_{n-1}$ lies strictly between $q_{n+1}$ and $q_{n+1}+q_n$. Finally $q_{n+1}\ge q_n$, and $q_n\to\infty$.
:::

The converse also holds: every sequence of partial quotients comes from exactly one real number.

::: theorem Every infinite continued fraction converges
Let $a_0\in\Z$ and let $a_1,a_2,\dots$ be integers $\ge1$. Then $p_n/q_n$ converges to an irrational number $\alpha$, and the continued fraction expansion of $\alpha$ is $[a_0;a_1,a_2,\dots]$.
:::

::: proof
By the determinant identity, $p_n/q_n-p_{n-1}/q_{n-1}=(-1)^{n-1}/(q_nq_{n-1})$. The steps alternate in sign and strictly decrease in size, because $q_{n+1}>q_{n-1}$ for $n\ge1$. Hence the even convergents increase, the odd ones decrease, and every even convergent is smaller than every odd one. By [monotone convergence](/math/real-analysis/sequences) both subsequences converge, and their limits agree because the gap $1/(q_nq_{n+1})$ tends to $0$. Call the limit $\alpha$. It lies strictly between any two consecutive convergents.

Apply this to the tail: $\beta=\lim_m[a_1;a_2,\dots,a_m]$ lies strictly between $a_1$ and $a_1+1/a_2\le a_1+1$, so $\beta>1$ and $\lfloor\beta\rfloor=a_1$. By continuity of $x\mapsto[a_0;x]$, $\alpha=[a_0;\beta]$ with $0<1/\beta<1$, so the algorithm gives $\lfloor\alpha\rfloor=a_0$ and $\alpha_1=\beta$. Repeating the argument on each tail shows that the algorithm reproduces every $a_n$. It never stops, so $\alpha$ is irrational by the proposition on finite expansions.
:::

So $\alpha\mapsto[a_0;a_1,\dots]$ is a bijection from the irrationals to the sequences with $a_0\in\Z$ and $a_n\ge1$. For example $\pi=[3;7,15,1,292,\dots]$, with convergents $3$, $22/7$, $333/106$ and $355/113$. The large quotient $a_4=292$ makes $355/113$ unusually good: by (2) its error is below $1/(q_3q_4)=1/(113\cdot33102)\approx2.7\times10^{-7}$. For $e$ the quotients follow a pattern, $e=[2;1,2,1,1,4,1,1,6,1,1,8,\dots]$, which we do not prove here.

::: remark Numerical aside
The figures compute the expansions of $\sqrt d$, of $\varphi$ and of every rational exactly, in integer arithmetic (the method is in the section on periodic expansions). For $e$ and $\pi$ they run the algorithm on the floating-point value. A double knows $\alpha$ only to about $10^{-16}\alpha$, and the iteration $\alpha_{n+1}=1/(\alpha_n-a_n)$ amplifies that error by a factor of about $q_n^2$. The computed quotients are therefore correct only while $q_n$ is far below $10^8$. The figures stop at $q_n>10^6$, and the tests check the floating-point expansions of several $\sqrt d$ against the exact ones up to that point.
:::

## Best approximation

How well can an irrational number be approximated by fractions with bounded denominators? Measure the quality of $p/q$ by $|q\alpha-p|$, and write $\|x\|$ for the distance from $x$ to the nearest integer. In the figure, the records of $\|q\alpha\|$ are the values of $q$ for which $\|q\alpha\|$ is smaller than for every smaller $q$.

<ApproximationRecords />

Things to try:

- With $\alpha=\pi$ and $Q=120$, the records are $q=1,7,106,113$. Each is a convergent denominator, and every convergent denominator up to $120$ is a record.
- With $\alpha=\varphi$, the records are the Fibonacci numbers $1,2,3,5,8,\dots$, and they stay close to the curve $1/q$.
- Raise $Q$ to $400$ for $\pi$: no record appears after $113$, because the next convergent denominator is $q_4=33102$.

The curve $1/q$ comes from a pigeonhole argument that needs no continued fractions.

::: theorem Dirichlet's approximation theorem
Let $\alpha\in\R$ and $N\ge1$. There are integers $p,q$ with $1\le q\le N$ and $|q\alpha-p|<1/N$. If $\alpha$ is irrational, there are infinitely many fractions $p/q$ with
$$
\left|\alpha-\frac pq\right|<\frac{1}{q^2}.
$$
:::

::: proof
The $N+1$ numbers $\{k\alpha\}=k\alpha-\lfloor k\alpha\rfloor$, $k=0,1,\dots,N$, lie in $[0,1)$. Split $[0,1)$ into the $N$ intervals $[j/N,(j+1)/N)$. Two of the numbers, say for $k<l$, fall into the same interval, so $|(l-k)\alpha-(\lfloor l\alpha\rfloor-\lfloor k\alpha\rfloor)|<1/N$. Take $q=l-k$ and $p=\lfloor l\alpha\rfloor-\lfloor k\alpha\rfloor$. Then $|\alpha-p/q|<1/(qN)\le1/q^2$.

If $\alpha$ is irrational, $|q\alpha-p|>0$ for every such pair. Given finitely many fractions, choose $N$ with $1/N$ smaller than every $|q\alpha-p|$ among them. The first part then gives a new fraction.
:::

The error formula (2) already shows that the convergents satisfy Dirichlet's bound. The next theorem says that they are the *only* records.

::: theorem Best approximation by convergents
Let $\alpha$ be irrational, $n\ge0$, and let $p,q$ be integers with $1\le q<q_{n+1}$. Then
$$
|q\alpha-p|\ge|q_n\alpha-p_n|,
$$
with equality only if $(p,q)=(p_n,q_n)$. Consequently, for $n\ge1$, every fraction $p/q$ that is closer to $\alpha$ than $p_n/q_n$ has $q>q_n$.
:::

::: proof
The vectors $(p_n,q_n)$ and $(p_{n+1},q_{n+1})$ have determinant $\pm1$, so they form a basis of $\Z^2$. Hence there are integers $u,v$ with
$$
p=up_n+vp_{n+1},\qquad q=uq_n+vq_{n+1}.
$$
If $u=0$, then $q=vq_{n+1}$ with $v\neq0$. Because $q\ge1$, this forces $v\ge1$, so $q\ge q_{n+1}$, a contradiction. If $v=0$, then $(p,q)=u(p_n,q_n)$ with $u\ge1$, and $|q\alpha-p|=u|q_n\alpha-p_n|$. If $u$ and $v$ are both nonzero, they have opposite signs. If $v\ge1$, then $u\ge1$ would give $q\ge q_n+q_{n+1}$. If $v\le-1$, then $u\le0$ would give $q<0$. By (2), $q_n\alpha-p_n$ and $q_{n+1}\alpha-p_{n+1}$ also have opposite signs, so $u(q_n\alpha-p_n)$ and $v(q_{n+1}\alpha-p_{n+1})$ have the same sign, and
$$
|q\alpha-p|=|u|\,|q_n\alpha-p_n|+|v|\,|q_{n+1}\alpha-p_{n+1}|>|q_n\alpha-p_n|.
$$
In every case $|q\alpha-p|\ge|q_n\alpha-p_n|$, with equality only for $u=1$, $v=0$.

For the consequence, suppose $q\le q_n$. Then $q<q_{n+1}$, because $q_{n+1}>q_n$ for $n\ge1$. Hence $|\alpha-p/q|=|q\alpha-p|/q\ge|q_n\alpha-p_n|/q_n=|\alpha-p_n/q_n|$.
:::

The theorem shows that every record of $\|q\alpha\|$ is a convergent denominator. Conversely, every convergent denominator is a record: by (2), $|q_n\alpha-p_n|$ strictly decreases in $n$, because $\alpha_{n+1}q_n+q_{n-1}<q_{n+1}+q_n<\alpha_{n+2}q_{n+1}+q_n$. A fraction that is very close to $\alpha$ must also be a convergent:

::: theorem Good approximations are convergents
Let $\alpha$ be irrational. If $p/q$ is a fraction in lowest terms with $q\ge1$ and
$$
\left|\alpha-\frac pq\right|<\frac{1}{2q^2},
$$
then $p/q$ is a convergent of $\alpha$.
:::

::: proof
Suppose not. Since $q_0=1\le q$ and $q_n\to\infty$, there is an $n$ with $q_n\le q<q_{n+1}$. By best approximation, $|q_n\alpha-p_n|\le|q\alpha-p|<1/(2q)$. Since $p/q\neq p_n/q_n$, the integer $pq_n-p_nq$ is nonzero, so
$$
\frac{1}{qq_n}\le\left|\frac pq-\frac{p_n}{q_n}\right|\le\left|\alpha-\frac pq\right|+\left|\alpha-\frac{p_n}{q_n}\right|<\frac{1}{2q^2}+\frac{1}{2qq_n}.
$$
Multiplying by $2qq_n$ gives $2<q_n/q+1$, that is $q<q_n$, a contradiction.
:::

**The exponent $2$ in Dirichlet's theorem cannot be raised** for $\alpha=\sqrt2$. If $q\ge1$, then $p^2-2q^2$ is a nonzero integer, so
$$
\left|\sqrt2-\frac pq\right|=\frac{|p^2-2q^2|}{q^2\,|p/q+\sqrt2|}\ge\frac{1}{q^2\,(2\sqrt2+1)}\qquad\text{whenever }\left|\sqrt2-\frac pq\right|<1.
$$
The same argument works for every quadratic irrational, which is why their records in the figure stay near the curve $1/q$. Exercise 4 makes it precise.

::: remark Hurwitz's constant (stated without proof)
Hurwitz (1891) proved that every irrational $\alpha$ has infinitely many fractions with $|\alpha-p/q|<1/(\sqrt5\,q^2)$, and that for $\alpha=\varphi$ the constant $\sqrt5$ cannot be replaced by any larger number. The golden ratio is the hardest number to approximate because all its partial quotients are as small as possible: by (2), large quotients $a_{n+1}$ produce unusually good approximations.
:::

## Klein's geometric picture

Draw the fraction $p/q$ as the lattice point $(q,p)\in\Z^2$, and $\alpha$ as the line $y=\alpha x$. A fraction is close to $\alpha$ when its point is close to the line *relative to its distance from the origin*. Felix Klein (1895) described the convergents as the corners of two polygons. Write $v_n=(q_n,p_n)$ for $n\ge-2$, so $v_{-2}=(1,0)$ and $v_{-1}=(0,1)$. The recurrences (1) read
$$
v_n=a_nv_{n-1}+v_{n-2}.
$$

<KleinSails />

::: theorem Klein's sails
Let $\alpha>1$ be irrational, and let
$$
C_-=\{(x,y):x>0,\ 0\le y<\alpha x\},\qquad C_+=\{(x,y):y>0,\ 0\le x<y/\alpha\}
$$
be the open sectors below and above the line $y=\alpha x$ in the first quadrant. The boundary of the convex hull of the lattice points in $C_-$, apart from its ray along the $x$-axis, is the polygonal line through $v_{-2},v_0,v_2,v_4,\dots$. For $C_+$ it is the polygonal line through $v_{-1},v_1,v_3,\dots$, apart from its ray along the $y$-axis. The edge from $v_{n-2}$ to $v_n$ contains exactly $a_n+1$ lattice points, namely $v_{n-2}+jv_{n-1}$ for $j=0,1,\dots,a_n$.
:::

::: proof
Fix $n\ge0$ and consider the linear form $L_n(w)=\det(v_{n-1},w)$, which takes integer values on $\Z^2$. Then $L_n(v_{n-1})=0$, and $L_n(v_n)=L_n(a_nv_{n-1}+v_{n-2})=L_n(v_{n-2})$, which equals $\varepsilon=\pm1$ by the determinant identity. So the edge from $v_{n-2}$ to $v_n$ lies on the line $\{L_n=\varepsilon\}$. The lattice points on that line are $v_{n-2}+jv_{n-1}$, $j\in\Z$, because $v_{n-1}$ is a primitive vector. Those between the two ends are the ones with $0\le j\le a_n$.

Suppose $n$ is even, so that $v_{n-2},v_n\in C_-$ by (2), and $v_{n-1}$ lies in the closed sector above the line. The line $\R v_{n-1}$ through the origin therefore meets the closure of $C_-$ only at $0$, so $C_-$ lies in one open half-plane of it. Hence $L_n$ has constant sign on $C_-$, the sign $\varepsilon$ of $L_n(v_n)$. Since $L_n$ is integer-valued, every lattice point $w\in C_-$ satisfies $\varepsilon L_n(w)\ge1$: all of them lie on or beyond the line of the edge, on the side away from the origin. The same argument with the roles of the sectors exchanged covers odd $n$.

So the convex set $K$ cut out of $\overline{C_-}$ by the half-planes $\{\varepsilon L_n\ge1\}$, $n$ even, contains every lattice point of $C_-$. Its corners are lattice points of $C_-$: the points $v_{n}$ are corners because $\varepsilon L_n(v_{n+2})=1+a_{n+1}a_{n+2}>1$, so consecutive edges turn. The corners $v_n$ approach the direction of the line, because $p_n/q_n\to\alpha$. Hence the boundary of $K$ (apart from the axis ray) is the polygonal line, and $K$ is the closed convex hull of the lattice points in $C_-$. The argument for $C_+$ is identical.
:::

The picture makes the earlier theorems visible. Dirichlet's bound says that the corners approach the line. Best approximation says that no lattice point gets closer to the line before the next corner, since the hull contains all of them. The partial quotient $a_n$ counts lattice steps along an edge, so a large $a_n$ is a long, flat edge that nearly touches the line. For a rational $\alpha=p_N/q_N$ the line passes through the lattice point $v_N$, and both polygons end there.

::: remark Higher dimensions (research connection)
Klein proposed the same construction in higher dimensions: convex hulls of lattice points in the cones cut out by $k$ hyperplanes in $\R^k$. These *Klein polyhedra* are one of several generalisations of continued fractions to higher dimensions, and they are still studied today.
:::

## Periodic continued fractions

A **quadratic irrational** is an irrational root of a polynomial $Ax^2+Bx+C$ with integer coefficients. Equivalently, it has the form $(P+\sqrt d)/Q$ with integers $P$, $Q\neq0$, and $d\ge2$ not a square. Its **conjugate** $\alpha'$ is the other root, obtained by replacing $\sqrt d$ with $-\sqrt d$. Conjugation respects sums, products and quotients of numbers of the form $x+y\sqrt d$ with $x,y\in\Q$.

::: definition Periodic continued fraction
An expansion $[a_0;a_1,\dots]$ is **eventually periodic** if there are $m\ge0$ and $r\ge1$ with $a_{n+r}=a_n$ for all $n\ge m$. We write $[a_0;\dots,a_{m-1},\overline{a_m,\dots,a_{m+r-1}}]$. The smallest such $r$ is the **period length**.
:::

For example $\sqrt2=[1;\overline{2}]$: $\sqrt2-1=1/(\sqrt2+1)$ and $\sqrt2+1=2+(\sqrt2-1)$. Similarly $\varphi=[\overline1]$, $\sqrt3=[1;\overline{1,2}]$ and $\sqrt7=[2;\overline{1,1,1,4}]$.

::: theorem Euler–Lagrange periodicity theorem
A real number has an eventually periodic continued fraction expansion if and only if it is a quadratic irrational.
:::

The two directions are classically attributed to Euler (periodic implies quadratic) and Lagrange (quadratic implies periodic).

::: proof
*Periodic ⇒ quadratic.* If $a_{n+r}=a_n$ for $n\ge m$, then $\alpha_{m+r}=\alpha_m$, since both have the same expansion. Write $\beta=\alpha_m$. By the matrix theorem applied to $a_m,\dots,a_{m+r-1}$, $\beta=(\beta P+P')/(\beta Q+Q')$ for some integers with $Q\ge1$. So $Q\beta^2+(Q'-P)\beta-P'=0$, and $\beta$ is irrational because its expansion is infinite. Hence $\beta$ is a quadratic irrational. So is $\alpha=(\beta p_{m-1}+p_{m-2})/(\beta q_{m-1}+q_{m-2})$, because $\Q(\sqrt d)$ is closed under the field operations.

*Quadratic ⇒ periodic.* Write $\alpha=(P_0+\sqrt d)/Q_0$. Multiplying numerator and denominator by $|Q_0|$ gives $\alpha=(P_0|Q_0|+\sqrt{dQ_0^2})/(Q_0|Q_0|)$, and here $Q_0|Q_0|$ divides $dQ_0^2-(P_0|Q_0|)^2=Q_0^2(d-P_0^2)$. So we may assume that $Q_0$ divides $d-P_0^2$. We claim that every complete quotient has the form $\alpha_n=(P_n+\sqrt d)/Q_n$ with integers satisfying $Q_n\mid d-P_n^2$, given by

$$
P_{n+1}=a_nQ_n-P_n,\qquad Q_{n+1}=\frac{d-P_{n+1}^2}{Q_n}.
$$ (3)
Indeed, $d-P_{n+1}^2\equiv d-P_n^2\equiv0\pmod{Q_n}$, so $Q_{n+1}$ is an integer, and $Q_{n+1}$ divides $d-P_{n+1}^2=Q_nQ_{n+1}$. Then
$$
\frac{1}{\alpha_n-a_n}=\frac{Q_n}{\sqrt d-P_{n+1}}=\frac{Q_n(\sqrt d+P_{n+1})}{d-P_{n+1}^2}=\frac{P_{n+1}+\sqrt d}{Q_{n+1}}.
$$
Next we bound $P_n$ and $Q_n$. Conjugating $\alpha=(\alpha_np_{n-1}+p_{n-2})/(\alpha_nq_{n-1}+q_{n-2})$ and solving for $\alpha_n'$ gives
$$
\alpha_n'=-\frac{q_{n-2}\alpha'-p_{n-2}}{q_{n-1}\alpha'-p_{n-1}}=-\frac{q_{n-2}}{q_{n-1}}\cdot\frac{\alpha'-p_{n-2}/q_{n-2}}{\alpha'-p_{n-1}/q_{n-1}}.
$$
As $n\to\infty$, both convergents tend to $\alpha\neq\alpha'$, so the last fraction tends to $1$ and $\alpha_n'<0$ for all large $n$, say $n\ge n_0$. Then $\alpha_{n+1}'=1/(\alpha_n'-a_n)\in(-1,0)$ for $n\ge n_0$, since $\alpha_n'-a_n<-1$. For such indices $\alpha_n>1>0>\alpha_n'$, so
$$
\alpha_n-\alpha_n'=\frac{2\sqrt d}{Q_n}>0,\qquad \alpha_n+\alpha_n'=\frac{2P_n}{Q_n}>0,\qquad \alpha_n'=\frac{P_n-\sqrt d}{Q_n}<0.
$$
These give $Q_n>0$ and $0<P_n<\sqrt d$. Then $Q_nQ_{n+1}=d-P_{n+1}^2<d$ gives $0<Q_n<d$. Only finitely many pairs $(P_n,Q_n)$ are possible, so $\alpha_k=\alpha_l$ for some $n_0<k<l$. The algorithm is deterministic, so the expansion is periodic from index $k$ on with period dividing $l-k$.
:::

The proof is an algorithm. Recurrence (3) computes the expansion of any quadratic irrational exactly, in integer arithmetic, and detects the period as the first repeated pair $(P_n,Q_n)$. The figures use it.

::: remark Purely periodic expansions (stated without proof)
The expansion of a quadratic irrational is *purely* periodic (no preperiod) exactly when $\alpha>1$ and $-1<\alpha'<0$. Such numbers are called *reduced*. We use only the special case $\sqrt d$ in the next section, where we prove it directly.
:::

## Pell's equation

Let $d\ge2$ be an integer that is not a square. **Pell's equation** is
$$
x^2-dy^2=1,\qquad x,y\in\Z.
$$
It always has the trivial solutions $(\pm1,0)$. A solution with $y\neq0$ gives a fraction $x/y$ extremely close to $\sqrt d$, since $|x/y-\sqrt d|=1/(y(x+y\sqrt d))$. So we should look for solutions among the convergents of $\sqrt d$. For $\alpha=\sqrt d$, recurrence (3) starts from $P_0=0$, $Q_0=1$, and the expansion is $\sqrt d=[a_0;a_1,\dots]$ with $a_0=\lfloor\sqrt d\rfloor$.

<PellTable />

::: lemma Norms of the convergents of √d
For every $n\ge0$,
$$
p_n^2-d\,q_n^2=(-1)^{n+1}\,Q_{n+1}.
$$
:::

::: proof
Write $P=P_{n+1}$ and $Q=Q_{n+1}$, so that $\alpha_{n+1}=(P+\sqrt d)/Q$. The identity $\sqrt d=(\alpha_{n+1}p_n+p_{n-1})/(\alpha_{n+1}q_n+q_{n-1})$, multiplied out and multiplied by $Q$, reads
$$
\sqrt d\,\big((P+\sqrt d)q_n+Qq_{n-1}\big)=(P+\sqrt d)p_n+Qp_{n-1}.
$$
Since $\sqrt d$ is irrational, the rational parts and the coefficients of $\sqrt d$ agree separately: $dq_n=Pp_n+Qp_{n-1}$ and $Pq_n+Qq_{n-1}=p_n$. Hence
$$
p_n^2-dq_n^2=p_n(Pq_n+Qq_{n-1})-q_n(Pp_n+Qp_{n-1})=Q\,(p_nq_{n-1}-p_{n-1}q_n)=(-1)^{n-1}Q.
$$
:::

So $p_n^2-dq_n^2=\pm1$ exactly when $Q_{n+1}=1$. The next proposition locates those indices.

::: proposition The expansion of √d
Let $r$ be the period length of $\sqrt d$. The expansion is periodic from $a_1$ on, $\sqrt d=[a_0;\overline{a_1,\dots,a_r}]$, and for $n\ge1$ we have $Q_n=1$ if and only if $r$ divides $n$.
:::

::: proof
Here $\alpha_1'=1/(-\sqrt d-a_0)\in(-1,0)$. Then $\alpha_{n+1}'=1/(\alpha_n'-a_n)\in(-1,0)$ for all $n\ge1$ by induction, as in the proof of the periodicity theorem. Conjugating $\alpha_n=a_n+1/\alpha_{n+1}$ gives $-1/\alpha_{n+1}'=a_n-\alpha_n'\in(a_n,a_n+1)$, so $a_n=\lfloor-1/\alpha_{n+1}'\rfloor$. Hence $\alpha_{n+1}$ determines $a_n$ and therefore $\alpha_n$. The step $\alpha_n\mapsto\alpha_{n+1}$ is thus injective for $n\ge1$. Since the expansion is eventually periodic, $\alpha_k=\alpha_{k+r}$ for some $k\ge1$, and injectivity pushes this back to $\alpha_1=\alpha_{1+r}$.

If $Q_n=1$ for some $n\ge1$, then $\alpha_n=P_n+\sqrt d$ and $\alpha_n'=P_n-\sqrt d\in(-1,0)$, so $P_n=\lfloor\sqrt d\rfloor=a_0$. Then $a_n=2a_0$ and $\alpha_{n+1}=1/(\sqrt d-a_0)=\alpha_1$, so $r$ divides $n$. Conversely, if $r\mid n$ then $\alpha_{n+1}=\alpha_1$, so $(P_{n+1},Q_{n+1})=(P_1,Q_1)=(a_0,d-a_0^2)$, and $Q_nQ_{n+1}=d-P_{n+1}^2$ gives $Q_n=1$.
:::

In particular the period always ends with $a_r=2a_0$. In fact the rest of the period, $a_1,\dots,a_{r-1}$, is a palindrome. We do not prove this here, but the figure shows it for every $d\le200$ and the tests check it for $d<400$.

::: theorem Pell's equation from the period
Let $r$ be the period length of $\sqrt d$.

1. The solutions of $x^2-dy^2=\pm1$ with $x,y\ge1$ are exactly the pairs $(p_n,q_n)$ with $r\mid n+1$, and $p_{kr-1}^2-d\,q_{kr-1}^2=(-1)^{kr}$.
2. In particular Pell's equation has solutions with $y\ge1$. The one with the smallest $y$, the **fundamental solution** $(x_1,y_1)$, is $(p_{r-1},q_{r-1})$ if $r$ is even and $(p_{2r-1},q_{2r-1})$ if $r$ is odd. In the second case $x^2-dy^2=-1$ is solvable.
3. The solutions of $x^2-dy^2=1$ with $x,y\ge1$ are the pairs $(x_k,y_k)$, $k\ge1$, defined by $x_k+y_k\sqrt d=(x_1+y_1\sqrt d)^k$.
:::

::: proof
(1) Let $x,y\ge1$ with $x^2-dy^2=\pm1$. Then $\gcd(x,y)=1$ and $x^2\ge dy^2-1\ge y^2$, so $x\ge y$ and $x+y\sqrt d>2y$. Hence
$$
\left|\sqrt d-\frac xy\right|=\frac{1}{y\,(x+y\sqrt d)}<\frac{1}{2y^2},
$$
so $x/y$ is a convergent $p_n/q_n$ by the theorem on good approximations. Both fractions are in lowest terms with positive denominators, so $(x,y)=(p_n,q_n)$. By the lemma, $Q_{n+1}=1$, so $r\mid n+1$ by the proposition. Conversely, for $n=kr-1$ the lemma and the proposition give $p_n^2-dq_n^2=(-1)^{kr}$.

(2) The denominators $q_n$ increase, so the smallest solution of the $+1$ equation is the first $n=kr-1$ with $kr$ even.

(3) Put $N(x+y\sqrt d)=x^2-dy^2=(x+y\sqrt d)(x-y\sqrt d)$. It is multiplicative, so the numbers $u=x+y\sqrt d$ with $x,y\in\Z$ and $N(u)=1$ form a group under multiplication, with $u^{-1}=x-y\sqrt d$. If such a $u$ is greater than $1$, then $x-y\sqrt d=1/u\in(0,1)$. Adding gives $2x>1$ and subtracting gives $2y\sqrt d>0$, so $x,y\ge1$. Among the solutions with $x,y\ge1$, the size of $u$ increases with $y$, so $u_1=x_1+y_1\sqrt d$ is the smallest element of the group greater than $1$. Given any $u>1$ in the group, choose $k\ge1$ with $u_1^k\le u<u_1^{k+1}$. Then $uu_1^{-k}$ is in the group and lies in $[1,u_1)$, so it equals $1$, and $u=u_1^k$.
:::

::: example d = 61
The period of $\sqrt{61}$ has length $r=11$, which is odd. So $(p_{10},q_{10})=(29718,3805)$ solves $x^2-61y^2=-1$, and the fundamental solution of Pell's equation is $(p_{21},q_{21})=(1766319049,\,226153980)$. Select $d=61$ in the figure to see both.
:::

The size of the fundamental solution varies wildly with $d$. For $d=60$ it is $(31,4)$, while for $d=61$ it has ten digits. The number $x_1+y_1\sqrt d$ is a unit of the ring $\Z[\sqrt d]$, and part (3) says that it generates the units of norm $1$. Units of rings of this kind are a central object of algebraic number theory.

## Exercises

::: exercise
Expand $1071/462$ and $157/68$ as continued fractions. For $157/68=[2;3,4,5]$, compute the convergents with the recurrences (1) and check the determinant identity for $n=2$ and $n=3$.
:::

::: solution
$1071/462=[2;3,7]$, with convergents $2$, $7/3$ and $51/22=1071/462$ (the gcd $21$ cancels). For $157/68$ the convergents are $2/1$, $7/3$, $30/13$, $157/68$. For $n=2$: $30\cdot3-7\cdot13=90-91=-1=(-1)^{1}$. For $n=3$: $157\cdot13-30\cdot68=1=(-1)^2$.
:::

::: exercise
Show that $\sqrt3=[1;\overline{1,2}]$. Find the convergents $p_n/q_n$ for $n\le3$ and the fundamental solution of $x^2-3y^2=1$. Which $n$ give solutions, according to the theorem on Pell's equation?
:::

::: solution
$\sqrt3=1+(\sqrt3-1)$, then $1/(\sqrt3-1)=(\sqrt3+1)/2=1+(\sqrt3-1)/2$, then $2/(\sqrt3-1)=\sqrt3+1=2+(\sqrt3-1)$, and the pattern repeats. So $r=2$. The convergents are $1/1$, $2/1$, $5/3$, $7/4$, with $p_n^2-3q_n^2=-2,1,-2,1$. Since $r$ is even, the solutions are $(p_n,q_n)$ with $n+1$ even. The fundamental solution is $(p_1,q_1)=(2,1)$, and $(p_3,q_3)=(7,4)$ comes from $(2+\sqrt3)^2=7+4\sqrt3$.
:::

::: exercise
In Klein's figure with $\alpha=\sqrt2$, predict from the partial quotients how many lattice points lie on the edge of the lower polygon from $(1,1)$ to $(5,7)$, and which they are. Then check in the figure. Why does every edge for $\alpha=\varphi$ contain only its two endpoints?
:::

::: solution
$\sqrt2=[1;2,2,\dots]$. The edge from $v_0=(1,1)$ to $v_2=(5,7)$ consists of $a_2=2$ steps of $v_1=(2,3)$, so it holds $a_2+1=3$ points: $(1,1)$, $(3,4)$ and $(5,7)$. For $\varphi$ every $a_n=1$, so every edge is a single step of $v_{n-1}$ and contains only its endpoints.
:::

::: exercise
Show that $|\sqrt2-p/q|>1/(4q^2)$ for all integers $p$ and $q\ge1$. Conclude that for every $\varepsilon>0$ only finitely many fractions satisfy $|\sqrt2-p/q|<q^{-2-\varepsilon}$.
:::

::: solution
If $|\sqrt2-p/q|\ge1$, the claim is clear since $1/(4q^2)\le1/4$. Otherwise $0<p/q+\sqrt2<2\sqrt2+1<4$, and $p^2-2q^2$ is a nonzero integer because $\sqrt2$ is irrational. So $|\sqrt2-p/q|=|p^2-2q^2|/(q^2(p/q+\sqrt2))>1/(4q^2)$. If also $|\sqrt2-p/q|<q^{-2-\varepsilon}$, then $1/(4q^2)<q^{-2-\varepsilon}$, so $q^\varepsilon<4$. This bounds $q$, and for each $q$ only finitely many $p$ are within distance $1$ of $q\sqrt2$.
:::

::: exercise
The period of $\sqrt{61}$ has length $11$, and $(29718,3805)$ satisfies $x^2-61y^2=-1$. Without using the figure, show that $(1766319049,226153980)$ solves Pell's equation, and explain why no solution with $1\le y<226153980$ exists.
:::

::: solution
$(29718+3805\sqrt{61})^2=29718^2+61\cdot3805^2+2\cdot29718\cdot3805\sqrt{61}=1766319049+226153980\sqrt{61}$. The norm is multiplicative, so this has norm $(-1)^2=1$. By part (1) of the theorem, the solutions of $x^2-61y^2=\pm1$ with $y\ge1$ are the pairs $(p_n,q_n)$ with $11\mid n+1$, with sign $(-1)^{n+1}$. The only one with $q_n<q_{21}$ is $n=10$, which gives $-1$. So no solution of Pell's equation has $y<q_{21}$, and it remains to see that the pair above is $(p_{21},q_{21})$. The argument of part (3), applied to the group of norm $\pm1$, shows that this group is generated by its smallest element greater than $1$, which is $\varepsilon=29718+3805\sqrt{61}$. Its elements of norm $1$ are the even powers of $\varepsilon$, so $\varepsilon^2$ is the fundamental solution $(p_{21},q_{21})$.
:::
