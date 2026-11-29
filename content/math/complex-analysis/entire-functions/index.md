<script setup>
import SineProduct from './components/SineProduct.vue'
import JensenFigure from './components/JensenFigure.vue'
</script>

**An entire function can have zeros at any sequence of points tending to infinity, and how fast it grows controls how many zeros it can have.** Polynomials are determined, up to a constant, by their roots. Entire functions almost are: by Weierstrass's theorem every entire function is $e^{g}$ times a convergent product over its zeros, and by Hadamard's theorem the extra factor $e^g$ is a polynomial exponential when the function grows at most like $e^{|z|^\rho}$. This module proves the product theorems, derives the product formula for $\sin\pi z$, constructs meromorphic functions with prescribed poles (Mittag-Leffler), and proves Jensen's formula, the bridge between zeros and growth.

## Infinite products

::: definition
A product $\prod_{n\ge1}(1+a_n)$ of complex numbers **converges** if only finitely many factors vanish and the partial products of the remaining factors converge to a *nonzero* limit.
:::

Excluding the limit $0$ makes "the product is zero" equivalent to "some factor is zero", as for finite products. The basic test:

::: proposition
If $\sum|a_n|<\infty$, then $\prod(1+a_n)$ converges. More generally, if $u_n$ are holomorphic on an open set $\Omega$ and $\sum|u_n|$ converges uniformly on compact subsets, then $\prod(1+u_n)$ converges uniformly on compact subsets to a holomorphic $F$, whose zeros are exactly those of the factors, with multiplicities added.
:::

::: proof
For $|w|\le\frac12$, $|\Log(1+w)|\le\sum_k\frac{|w|^k}k\le|w|(1+|w|+\cdots)\le2|w|$. On a compact $K$, all but finitely many $u_n$ satisfy $|u_n|\le\frac12$. For those, $\sum\Log(1+u_n)$ converges uniformly, absolutely, to some $L$, and $\prod(1+u_n)=e^{\sum\Log(1+u_n)}\to e^L\ne0$ uniformly on $K$. Multiplying by the finitely many remaining factors gives uniform convergence of the whole product. $F$ is holomorphic by the Weierstrass convergence theorem. It vanishes exactly where one of the finitely many exceptional factors does, since $e^L\ne0$.
:::

## Weierstrass factorisation

To force convergence when $\sum|1/a_n|=\infty$, Weierstrass multiplied each factor $1-z/a_n$ by an exponential that cancels its first Taylor terms.

::: lemma Elementary factors
Let $E_0(z)=1-z$ and $E_p(z)=(1-z)\exp\big(z+\frac{z^2}2+\cdots+\frac{z^p}p\big)$. Then $|1-E_p(z)|\le|z|^{p+1}$ for $|z|\le1$.
:::

::: proof
Differentiating, $E_p'(z)=-z^p\exp(z+\cdots+z^p/p)$, whose Taylor series at $0$ has nonpositive coefficients and starts with $z^p$. So $1-E_p(z)=\sum_{k\ge p+1}b_kz^k$ with all $b_k\ge0$. For $|z|\le1$, $|1-E_p(z)|\le|z|^{p+1}\sum b_k=|z|^{p+1}(1-E_p(1))=|z|^{p+1}$, since $E_p(1)=0$.
:::

::: theorem Weierstrass
Let $(a_n)$ be a sequence of nonzero complex numbers with $|a_n|\to\infty$, repetitions allowed, and $m\ge0$. Then
$$
f(z)=z^m\prod_{n\ge1}E_{n-1}\Big(\frac z{a_n}\Big)
$$
converges to an entire function whose zeros are exactly $0$ (of order $m$) and the $a_n$ (with multiplicity equal to the number of repetitions). Every entire function $f\not\equiv0$ with these zeros is $f(z)e^{g(z)}$ for some entire $g$.
:::

::: proof
On $|z|\le R$, for all $n$ with $|a_n|\ge2R$, the lemma gives $|1-E_{n-1}(z/a_n)|\le(R/|a_n|)^n\le2^{-n}$. The series of these bounds converges, so the proposition applies. For the second statement, if $h$ has the same zeros, then $h/f$ is entire with no zeros (the singularities are removable), and on $\C$ it has a logarithm $g$ (contour-integrals module).
:::

In practice a fixed exponent suffices whenever $\sum|a_n|^{-(p+1)}<\infty$. For zeros at the integers, $p=1$ works, since $\sum n^{-2}<\infty$. The same theorem with $\C$ replaced by an arbitrary domain $\Omega$ (zeros accumulating only at $\partial\Omega$) produces functions on $\Omega$ that cannot be continued across any boundary point, as announced in the analytic-continuation module. A further consequence: **every meromorphic function on $\C$ is a quotient of two entire functions**. Multiply it by an entire function with zeros at its poles, of the same orders.

## The product for sine

::: theorem
For all $z\in\C$,
$$
\sin\pi z=\pi z\prod_{n\ge1}\Big(1-\frac{z^2}{n^2}\Big).
$$
:::

::: proof
The product $g(z)$ converges by the proposition, since $\sum|z|^2/n^2<\infty$ locally uniformly, and its zeros are exactly the integers, all simple. So $\sin\pi z=e^{h(z)}g(z)$ for an entire $h$, and it remains to show that $e^h=1$. Logarithmic differentiation, justified by locally uniform convergence of the sum of logarithmic derivatives, gives
$$
\pi\cot\pi z=h'(z)+\frac1z+\sum_{n\ge1}\frac{2z}{z^2-n^2}.
$$
The function $\Delta(z)=\pi\cot\pi z-\frac1z-\sum_{n\ge1}\frac{2z}{z^2-n^2}$ is entire: at each integer the simple poles of the two sides have residue $1$ and cancel. It has period $1$, because $\frac1z+\sum\frac{2z}{z^2-n^2}=\lim_N\sum_{|n|\le N}\frac1{z-n}$, and shifting $z$ by $1$ changes the symmetric partial sum only by two terms that tend to $0$. On the strip $0\le\Re z\le1$, $|\Im z|\ge1$, both $\pi\cot\pi z$ and the sum are bounded (the sum by comparison with $\sum\frac{2|z|}{n^2}$ grouped appropriately), and on the compact rectangle $|\Im z|\le1$ the entire function $\Delta$ is bounded. By periodicity $\Delta$ is bounded on $\C$, so it is constant by Liouville. Since $\Delta$ is odd, the constant is $0$. So $h'=0$, and comparing $\frac{\sin\pi z}{\pi z}\to1$ with $\frac{g(z)}{\pi z}\to1$ at $0$ gives $e^h=1$.
:::

At $z=\frac12$: $1=\frac\pi2\prod_n\big(1-\frac1{4n^2}\big)$, i.e. the **Wallis product** $\frac\pi2=\prod_{n\ge1}\frac{4n^2}{4n^2-1}$. Comparing the coefficients of $z^3$ on both sides of the theorem gives $-\frac{\pi^3}6=-\pi\sum\frac1{n^2}$, an evaluation of $\zeta(2)=\frac{\pi^2}6$ without residues (exercise 2).

<SineProduct />

## Prescribed poles: Mittag-Leffler

::: theorem Mittag-Leffler
Let $b_n\to\infty$ be distinct points and $P_n$ polynomials without constant term. There is a meromorphic function on $\C$ with poles exactly at the $b_n$ and principal part $P_n\big(\frac1{z-b_n}\big)$ at each $b_n$.
:::

::: proof
Assume $b_n\ne0$ (a pole at $0$ is added at the end). $P_n\big(\frac1{z-b_n}\big)$ is holomorphic on $|z|<|b_n|$, so it has a Taylor series there. Let $T_n$ be its Taylor polynomial at $0$ of degree large enough that the difference is at most $2^{-n}$ on $|z|\le\frac12|b_n|$. Then $\sum_n\big(P_n(\frac1{z-b_n})-T_n(z)\big)$ converges uniformly on every disc $|z|\le R$, once the finitely many terms with $|b_n|<2R$ are removed. So it defines a meromorphic function with the required principal parts.
:::

::: example
$\displaystyle\frac{\pi^2}{\sin^2\pi z}=\sum_{n\in\Z}\frac1{(z-n)^2}$. Both sides have double poles with principal part $\frac1{(z-n)^2}$ at each integer (for the left side, $\sin\pi z\approx\pm\pi(z-n)$, and the expansion has no $\frac1{z-n}$ term because the function is even about $n$). The difference is entire, has period $1$, and tends to $0$ as $|\Im z|\to\infty$ uniformly in $\Re z$. So it is bounded, constant, and equal to $0$. Here no correction terms $T_n$ are needed, because $\sum|z-n|^{-2}$ already converges.
:::

## Growth: Jensen's formula and order

::: theorem Jensen’s formula
Let $f$ be holomorphic on a neighbourhood of $\overline D(0,r)$ with $f(0)\ne0$, no zeros on $|z|=r$, and zeros $a_1,\dots,a_n$ in $D(0,r)$ (with multiplicity). Then
$$
\frac1{2\pi}\int_0^{2\pi}\log|f(re^{i\theta})|\,\d\theta=\log|f(0)|+\sum_{k=1}^n\log\frac r{|a_k|}.
$$
:::

::: proof
Let $B(z)=\prod_k\frac{r(z-a_k)}{r^2-\bar a_kz}$, a product of disc automorphisms of $D(0,r)$. It has $|B|=1$ on $|z|=r$ and the same zeros as $f$ inside. $F=f/B$ is holomorphic with no zeros near $\overline D(0,r)$, so $\log|F|$ is harmonic there, and its mean value on the circle equals $\log|F(0)|$. On the circle $\log|F|=\log|f|$, and $|B(0)|=\prod|a_k|/r$, so $\log|F(0)|=\log|f(0)|+\sum\log\frac r{|a_k|}$.
:::

<JensenFigure />

::: definition
An entire function $f$ has **finite order** if $|f(z)|\le\exp(|z|^\rho)$ for some $\rho$ and all large $|z|$. Its **order** is the infimum of such $\rho$. Equivalently, it is $\limsup_{r\to\infty}\frac{\log\log M(r)}{\log r}$, where $M(r)=\max_{|z|=r}|f|$.
:::

Polynomials have order $0$, and $e^z$, $\sin z$, $\cos z$ have order $1$. $e^{z^2}$ has order $2$, $\cos\sqrt z=\sum(-z)^n/(2n)!$ has order $\frac12$, and $e^{e^z}$ has infinite order.

::: corollary Counting zeros
Let $n(r)$ be the number of zeros in $|z|<r$. If $f(0)\ne0$, then $n(r)\log2\le\log M(2r)-\log|f(0)|$. In particular, if $f$ has order $\rho$, then $n(r)=O(r^{\rho+\eps})$ for every $\eps>0$, and $\sum|a_n|^{-s}<\infty$ for every $s>\rho$.
:::

::: proof
Apply Jensen on the circle of radius $2r$ and keep only the zeros in $|z|<r$, each of which contributes at least $\log2$, while the other terms are nonnegative. Then $\log M(2r)\ge\frac1{2\pi}\int\log|f|$. For the sum, $\sum_{|a_n|\ge1}|a_n|^{-s}=\int_1^\infty t^{-s}\,\d n(t)=s\int_1^\infty n(t)t^{-s-1}\,\d t+\text{boundary terms}$, which converges if $s>\rho+\eps$.
:::

So the exponents $p$ in the Weierstrass product can be taken constant, $p=\lfloor\rho\rfloor$, and then the exponential factor is controlled as well:

::: theorem Hadamard factorisation (statement)
If $f$ is entire of finite order $\rho$, with a zero of order $m$ at $0$ and other zeros $a_n$, then
$$
f(z)=z^me^{P(z)}\prod_nE_p\Big(\frac z{a_n}\Big),\qquad p=\lfloor\rho\rfloor,
$$
where $P$ is a polynomial of degree at most $\rho$.
:::

The proof combines the counting corollary with estimates of $\log|f|$ from below away from the zeros. See Conway, or Stein–Shakarchi. Two consequences: **an entire function of finite non-integer order has infinitely many zeros** (otherwise $f=e^P\cdot$polynomial, of integer order). And **a zero-free entire function of finite order is $e^{P}$ with $P$ a polynomial**. For example, $\cos\sqrt z$ has order $\frac12$ and zeros at $\big((k+\frac12)\pi\big)^2$, and $\cos\sqrt z=\prod_{k\ge0}\Big(1-\frac{4z}{(2k+1)^2\pi^2}\Big)$.

## Exercises

::: exercise
Prove that $\cos\pi z=\prod_{n\ge1}\Big(1-\frac{4z^2}{(2n-1)^2}\Big)$.
:::

::: solution
$\cos\pi z=\frac{\sin2\pi z}{2\sin\pi z}$. Use the sine product for $\sin2\pi z$ (factors $1-\frac{4z^2}{n^2}$ over all $n$) and divide by the product for $\sin\pi z$. The factors with even $n=2k$ give $1-\frac{z^2}{k^2}$ and cancel, and the prefactor $\frac{2\pi z}{2\pi z}=1$. What remains are the factors with odd $n$.
:::

::: exercise Comparing coefficients
Compare the coefficients of $z^3$ in $\sin\pi z=\pi z-\frac{\pi^3z^3}6+\cdots$ and in the product to show $\sum\frac1{n^2}=\frac{\pi^2}6$. What do the $z^5$ coefficients give?
:::

::: solution
In $\pi z\prod(1-z^2/n^2)$, the $z^3$ coefficient is $-\pi\sum\frac1{n^2}$. Equating with $-\frac{\pi^3}6$ gives the Basel sum. The $z^5$ coefficient is $\pi\sum_{m<n}\frac1{m^2n^2}=\frac\pi2\Big[\big(\sum\frac1{n^2}\big)^2-\sum\frac1{n^4}\Big]$, and it must equal $\frac{\pi^5}{120}$. Hence $\sum\frac1{n^4}=\frac{\pi^4}{36}-\frac{\pi^4}{60}=\frac{\pi^4}{90}$, which matches the residue module.
:::

::: exercise Reading the figure
In the Jensen figure, put all four zeros outside the circle. What is the dashed line, and why does it not depend on $r$? Then drag one zero inside and explain the change of slope of the mean as a function of $r$.
:::

::: solution
With no zeros inside, $\log|f|$ is harmonic on the disc, and its mean on every circle is $\log|f(0)|$, independent of $r$. With one zero $a$ inside, the mean is $\log|f(0)|+\log\frac r{|a|}$, which grows like $\log r$. As a function of $\log r$, its slope is $n(r)$, the number of zeros inside. This is the content of Jensen's formula in differential form.
:::

::: exercise
Show that $f(z)=\sum_{n\ge0}\frac{z^n}{(n!)^2}$ has order $\frac12$, and deduce that it has infinitely many zeros.
:::

::: solution
For $|z|=r$, $M(r)=f(r)$, and the largest term $\frac{r^n}{(n!)^2}$ occurs near $n\approx\sqrt r$, where by Stirling it is about $e^{2\sqrt r}$ up to polynomial factors. Summing over the $O(\sqrt r)$ relevant terms gives $\log M(r)=2\sqrt r+O(\log r)$, so the order is $\frac12$. It is not an integer, so by Hadamard $f$ has infinitely many zeros. (In fact $f(-x^2/4)=J_0(x)$, the Bessel function, whose zeros are real.)
:::

::: exercise Research direction: the ξ function
The function $\xi(s)=\frac12s(s-1)\pi^{-s/2}\Gamma(\frac s2)\zeta(s)$ is entire of order $1$, with zeros exactly at the nontrivial zeros $\rho$ of the Riemann zeta function. Write its Hadamard product, and explain why the product $\prod_\rho(1-s/\rho)$ must be taken in a specific order, or with exponential factors.
:::

::: solution
With $\rho=1$ and $p=1$: $\xi(s)=e^{A+Bs}\prod_\rho\Big(1-\frac s\rho\Big)e^{s/\rho}$. The exponential factors are needed because $\sum1/|\rho|$ diverges: the number of zeros with $|\Im\rho|\le T$ grows like $T\log T$. If the zeros are paired $\rho$ with $1-\rho$, or taken in order of increasing $|\Im\rho|$, the factors $e^{s/\rho}$ cancel in pairs and the plain product converges conditionally. This product is the starting point of the explicit formulas of prime number theory (gamma-and-zeta module).
:::
