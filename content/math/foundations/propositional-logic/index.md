<script setup>
import LawsLab from './components/LawsLab.vue'
import QuantifierGrid from './components/QuantifierGrid.vue'
</script>

Mathematical statements are built from five connectives and two quantifiers. **To negate any statement, push the negation inward: $\land$ becomes $\lor$, $\forall$ becomes $\exists$, and "if $p$ then $q$" becomes "$p$ and not $q$".** This module defines the connectives by truth tables and explains why implication is defined the way it is. It shows that truth tables decide equivalence and valid inference, and that three connectives can express every truth table. It then adds the quantifiers, shows why their order matters, and applies the negation rules to the ε–δ definitions of analysis.

## Propositions and connectives

::: definition
A **proposition** is a statement that is either true or false. Its truth value is written T or F. A **propositional variable** $p,q,r,\ldots$ stands for an unspecified proposition.
:::

"$7$ is prime" and "every even integer greater than $2$ is a sum of two primes" are propositions. The second one is Goldbach's conjecture, whose truth value is unknown. "$x>2$" is not a proposition until $x$ is given a value. Statements of that kind are handled by quantifiers in the [section on quantifiers](#quantifiers).

Propositions are combined by **connectives**: negation $\lnot$ (not), conjunction $\land$ (and), disjunction $\lor$ (or), implication $\to$ (if … then) and the biconditional $\leftrightarrow$ (if and only if). Each connective is *defined* by its truth table, which gives the truth value of the compound for each truth value of the parts:

| $p$ | $q$ | $\lnot p$ | $p\land q$ | $p\lor q$ | $p\to q$ | $p\leftrightarrow q$ |
| --- | --- | --- | --- | --- | --- | --- |
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

The mathematical "or" is *inclusive*: $p\lor q$ is true when both parts are. The exclusive "either … or" is $(p\lor q)\land\lnot(p\land q)$.

::: definition
The **propositional formulas** over a set of variables are built by these rules: each variable is a formula, and so are the constants $\top$ (always true) and $\bot$ (always false); if $\varphi$ and $\psi$ are formulas, then so are $\lnot\varphi$, $(\varphi\land\psi)$, $(\varphi\lor\psi)$, $(\varphi\to\psi)$ and $(\varphi\leftrightarrow\psi)$. A **valuation** assigns a truth value to each variable. It extends to every formula, one connective at a time, by the table above. The **truth table** of a formula lists its value under every valuation of its variables.
:::

A formula with $n$ variables has a truth table with $2^n$ rows. To save parentheses, $\lnot$ binds most tightly, then $\land$, then $\lor$, then $\to$, then $\leftrightarrow$. So $\lnot p\land q\to r$ means $((\lnot p)\land q)\to r$. In this module, mixed connectives are always written with parentheses anyway.

## Implication

::: intuition A promise
Read $p\to q$ as a promise: "if $p$ happens, then $q$ will happen". The promise is broken in exactly one case, when $p$ happens and $q$ does not. If $p$ does not happen, the promise has not been broken, so $p\to q$ counts as true.
:::

The two rows with $p$ false are the ones that surprise readers. They are forced by how implication is used in mathematics. Consider the theorem "for every integer $n$, if $4$ divides $n$ then $n$ is even". A theorem about every $n$ is true only if each of its instances is true:

- $n=8$: $4\mid 8$ is T and "$8$ is even" is T.
- $n=6$: $4\mid 6$ is F and "$6$ is even" is T.
- $n=7$: $4\mid 7$ is F and "$7$ is even" is F.

All three instances must count as true, which fixes the rows T T, F T and F F of the table. The row T F must be false, or the implication would assert nothing. An implication with a false hypothesis is said to be **vacuously true**.

::: remark Material implication
$p\to q$ asserts nothing about causes or relevance. "If $2+2=5$, then the moon is made of cheese" is true, because its hypothesis is false. This is called **material implication**. It is exactly what is needed to state theorems with hypotheses, and its consequences are harmless once they are understood.
:::

The parts of $p\to q$ are the **hypothesis** (or antecedent) $p$ and the **conclusion** (or consequent) $q$. Mathematical English has several phrasings for it: "$q$ if $p$", "$p$ only if $q$", "$p$ is sufficient for $q$", "$q$ is necessary for $p$". Three related implications have names:

::: definition
For the implication $p\to q$, the **converse** is $q\to p$, the **inverse** is $\lnot p\to\lnot q$, and the **contrapositive** is $\lnot q\to\lnot p$.
:::

Which of them mean the same as $p\to q$? Comparing truth tables answers this.

::: definition
Two formulas $\varphi$ and $\psi$ are **logically equivalent**, written $\varphi\equiv\psi$, if they have the same truth value under every valuation. A formula that is true under every valuation is a **tautology**. A formula that is false under every valuation is a **contradiction**.
:::

<LawsLab />

::: theorem Laws of equivalence
For all propositions $p,q,r$:

1. $\lnot\lnot p\equiv p$ (double negation);
2. $\lnot(p\land q)\equiv\lnot p\lor\lnot q$ and $\lnot(p\lor q)\equiv\lnot p\land\lnot q$ (**De Morgan's laws**);
3. $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$ and $p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$ (distributivity);
4. $p\to q\equiv\lnot p\lor q$;
5. $p\to q\equiv\lnot q\to\lnot p$ (an implication is equivalent to its **contrapositive**);
6. $\lnot(p\to q)\equiv p\land\lnot q$;
7. $p\leftrightarrow q\equiv(p\to q)\land(q\to p)$;
8. $(p\land q)\to r\equiv p\to(q\to r)$.
:::

::: proof
Each law is checked by comparing two columns of a truth table with at most $8$ rows. For (5):

| $p$ | $q$ | $p\to q$ | $\lnot q$ | $\lnot p$ | $\lnot q\to\lnot p$ |
| --- | --- | --- | --- | --- | --- |
| T | T | T | F | F | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | F | T | T | T | T |

The third and last columns agree. For (4) and (6), $p\to q$ is false only in the row $p=\mathrm{T}$, $q=\mathrm{F}$, and so is $\lnot p\lor q$, while $p\land\lnot q$ is true only in that row. For (8), both sides are false exactly when $p$, $q$ are true and $r$ is false. The remaining laws are checked in the same way, and each is a preset in the figure.
:::

The converse and the inverse are *not* equivalent to $p\to q$: in the row $p=\mathrm{F}$, $q=\mathrm{T}$, the implication is true and its converse is false. The converse and the inverse are each other's contrapositives, so they are equivalent to each other. Confusing an implication with its converse is the most common error in reasoning. A proof of "every square is a rectangle" says nothing about whether every rectangle is a square.

The laws hold for any propositions, so $p$, $q$ and $r$ may be replaced by whole formulas:

::: lemma Substitution
If $\varphi\equiv\psi$, and $\varphi'$, $\psi'$ are obtained by replacing a variable $p$ by the same formula $\theta$ everywhere in $\varphi$ and $\psi$, then $\varphi'\equiv\psi'$. If a subformula of $\chi$ is replaced by an equivalent formula, the result is equivalent to $\chi$.
:::

::: proof
Fix a valuation $v$, and let $v'$ agree with $v$ except that $v'(p)$ is the value of $\theta$ under $v$. Evaluating $\varphi'$ under $v$ evaluates the occurrences of $\theta$ exactly where $\varphi$ under $v'$ reads $p$, so $\varphi'$ under $v$ has the value of $\varphi$ under $v'$. The same holds for $\psi'$ and $\psi$. Since $\varphi$ and $\psi$ agree under $v'$, the formulas $\varphi'$ and $\psi'$ agree under $v$. For the second claim, the value of a formula depends on a subformula only through the subformula's value, which does not change.
:::

Together with the laws, the lemma gives an algorithm for negating a formula. Rewrite $\to$ and $\leftrightarrow$ with (4) and (7), then move $\lnot$ inward with De Morgan's laws, (6) and double negation, until every $\lnot$ stands in front of a variable. The result is a **negation normal form**. The figure prints it for $\lnot A$. For example,
$$
\lnot\big(p\to(q\lor\lnot r)\big)\equiv p\land\lnot(q\lor\lnot r)\equiv p\land\lnot q\land r.
$$

## Valid inference and complete sets of connectives

::: definition
A formula $\psi$ is a **logical consequence** of formulas $\varphi_1,\ldots,\varphi_n$, written $\varphi_1,\ldots,\varphi_n\models\psi$, if every valuation that makes all the $\varphi_i$ true makes $\psi$ true. The argument with premises $\varphi_1,\ldots,\varphi_n$ and conclusion $\psi$ is then called **valid**.
:::

::: proposition Equivalence and consequence as tautologies
1. $\varphi\equiv\psi$ if and only if $\varphi\leftrightarrow\psi$ is a tautology.
2. $\varphi_1,\ldots,\varphi_n\models\psi$ if and only if $(\varphi_1\land\cdots\land\varphi_n)\to\psi$ is a tautology.
:::

::: proof
(1) $\varphi\leftrightarrow\psi$ is true under a valuation exactly when $\varphi$ and $\psi$ have the same value under it. (2) The implication is false under a valuation exactly when all the $\varphi_i$ are true and $\psi$ is false. So it is false under no valuation exactly when no valuation refutes the argument.
:::

Truth tables therefore decide validity. The rules used in every proof are valid in this sense:

- **modus ponens**: $p\to q,\ p\models q$;
- **modus tollens**: $p\to q,\ \lnot q\models\lnot p$, the logic of proof by contraposition;
- **proof by cases**: $p\lor q,\ p\to r,\ q\to r\models r$;
- **chaining**: $p\to q,\ q\to r\models p\to r$.

Two forms that look similar are invalid. *Affirming the consequent* ($p\to q,\ q$, so $p$) and *denying the antecedent* ($p\to q,\ \lnot p$, so $\lnot q$) both fail at the valuation $p=\mathrm{F}$, $q=\mathrm{T}$. The figure in the [overview](/math/foundations/overview) compares these forms, and the last presets of the figure above test proof by cases and denying the antecedent.

How many connectives are needed? A formula in $n$ variables defines a **truth function** $\{\mathrm T,\mathrm F\}^n\to\{\mathrm T,\mathrm F\}$, and there are $2^{2^n}$ truth functions in $n$ variables. A set of connectives is **functionally complete** if every truth function, for every $n\ge1$, is the truth table of some formula built with those connectives only.

::: theorem Functional completeness
$\{\lnot,\land,\lor\}$ is functionally complete. Every truth function is the truth table of a formula in **disjunctive normal form**: a disjunction of conjunctions of variables and negated variables.
:::

::: proof
Let $f$ be a truth function of $p_1,\ldots,p_n$. For a valuation $v$, let $m_v$ be the conjunction of $\ell_1,\ldots,\ell_n$, where $\ell_i=p_i$ if $v(p_i)=\mathrm T$ and $\ell_i=\lnot p_i$ otherwise. Then $m_v$ is true under $v$ and false under every other valuation. If $f$ takes the value T at some valuation, let $\varphi$ be the disjunction of $m_v$ over all $v$ with $f(v)=\mathrm T$. Under a valuation $w$, $\varphi$ is true if and only if some disjunct $m_v$ is true, that is if and only if $w=v$ for some $v$ with $f(v)=\mathrm T$, that is if and only if $f(w)=\mathrm T$. If $f$ never takes the value T, use $\varphi=p_1\land\lnot p_1$.
:::

By De Morgan's laws, $p\lor q\equiv\lnot(\lnot p\land\lnot q)$, so $\{\lnot,\land\}$ is complete too, and likewise $\{\lnot,\lor\}$. Exercise 3 shows that a single connective suffices.

Negation cannot be dropped:

::: proposition {∧, ∨, →} is not functionally complete
Every formula built from variables with $\land$, $\lor$ and $\to$ alone is true under the valuation that makes every variable true. In particular no such formula is equivalent to $\lnot p$.
:::

::: proof
Let $v$ make every variable true. Each variable is true under $v$. If $\varphi$ and $\psi$ are true under $v$, then so are $\varphi\land\psi$, $\varphi\lor\psi$ and $\varphi\to\psi$, by the first row of the truth tables. Since every formula of this kind is built by these steps, every one is true under $v$. This is an induction on the construction of the formula, the method made precise in [Induction and the Natural Numbers](/math/foundations/induction). But $\lnot p$ is false under $v$.
:::

::: remark Research connection: the cost of truth tables
A truth table with $n$ variables has $2^n$ rows, so this decision method takes exponential time. Cook (1971) showed that every problem decidable in polynomial time by a nondeterministic Turing machine reduces in polynomial time to deciding whether a formula in disjunctive normal form is a tautology. So a polynomial-time method for tautologies would give one for every such problem. Whether such a method exists is equivalent to the P versus NP problem, which is open.
:::

## Quantifiers

A statement such as "$x>2$" becomes a proposition when $x$ is given a value. It becomes a proposition in a second way when we say *for which* $x$ it is claimed.

::: definition
Let $D$ be a set, the **domain**. A **predicate** $P(x)$ on $D$ is a statement that becomes a proposition $P(a)$ for each $a\in D$. The **universal quantifier** forms $\forall x\,P(x)$ ("for all $x$, $P(x)$"), which is true if $P(a)$ is true for every $a\in D$. The **existential quantifier** forms $\exists x\,P(x)$ ("there exists $x$ with $P(x)$"), which is true if $P(a)$ is true for at least one $a\in D$.
:::

The variable $x$ in $\forall x\,P(x)$ is **bound**: the statement is about $P$, not about any particular $x$, and $\forall x\,P(x)$ means the same as $\forall t\,P(t)$. A variable that is not bound by a quantifier is **free**, and a statement with free variables is a predicate, not yet a proposition. Predicates may have several variables, as $R(x,y)$: "$x<y$".

In mathematics the domain is usually written into the quantifier. The **bounded quantifiers** are abbreviations:
$$
\forall x\in A\;P(x)\ \text{ means }\ \forall x\,\big(x\in A\to P(x)\big),\qquad \exists x\in A\;P(x)\ \text{ means }\ \exists x\,\big(x\in A\land P(x)\big).
$$
The connectives differ: $\to$ for $\forall$ and $\land$ for $\exists$. If $A$ is empty, $\forall x\in A\,P(x)$ is vacuously true and $\exists x\in A\,P(x)$ is false, whatever $P$ is. "There is exactly one $x$" is written $\exists!\,x\,P(x)$ and means $\exists x\,\big(P(x)\land\forall y\,(P(y)\to y=x)\big)$.

Two quantified statements are **equivalent** if they have the same truth value for every domain and every choice of the predicates in them.

::: theorem Negation of quantifiers
For every domain and every predicate $P$:
$$
\lnot\forall x\,P(x)\equiv\exists x\,\lnot P(x),\qquad \lnot\exists x\,P(x)\equiv\forall x\,\lnot P(x).
$$
The same holds for bounded quantifiers: $\lnot\forall x\in A\,P(x)\equiv\exists x\in A\,\lnot P(x)$ and $\lnot\exists x\in A\,P(x)\equiv\forall x\in A\,\lnot P(x)$.
:::

::: proof
$\forall x\,P(x)$ is false if and only if $P(a)$ is false for some $a\in D$, that is if and only if $\lnot P(a)$ is true for some $a$, which is $\exists x\,\lnot P(x)$. Applying this to $\lnot P$ and negating both sides gives $\lnot\exists x\,P(x)\equiv\forall x\,\lnot P(x)$, using double negation. For the bounded forms, $\lnot\big(x\in A\to P(x)\big)\equiv x\in A\land\lnot P(x)$ by law (6), and $\lnot\big(x\in A\land P(x)\big)\equiv x\in A\to\lnot P(x)$ by De Morgan and law (4).
:::

A universal statement is refuted by a single **counterexample**, an $a$ with $\lnot P(a)$. An existential statement is refuted only by showing that $P(a)$ fails for *every* $a$.

### The order of quantifiers

Quantifiers of the same kind commute: $\forall x\,\forall y\,R(x,y)\equiv\forall y\,\forall x\,R(x,y)$, and similarly for $\exists$. Quantifiers of different kinds do not. Over the domain $\N$,
$$
\forall x\,\exists y\;(y>x)\qquad\text{and}\qquad \exists y\,\forall x\;(y>x)
$$
say different things. The first says that every number has a larger one, which is true. The second says that one number is larger than all numbers, including itself, which is false. In $\forall x\,\exists y$, the $y$ may depend on $x$. In $\exists y\,\forall x$, one $y$ must serve every $x$.

::: proposition Order of quantifiers
For every relation $R$, $\exists y\,\forall x\,R(x,y)$ implies $\forall x\,\exists y\,R(x,y)$. The converse fails.
:::

::: proof
Let $b$ be such that $R(x,b)$ holds for every $x$. Given any $a$, the element $y=b$ satisfies $R(a,y)$, so $\exists y\,R(a,y)$ holds. Since $a$ was arbitrary, $\forall x\,\exists y\,R(x,y)$ holds. For the converse, $R(x,y)$: "$y>x$" on $\N$ satisfies the hypothesis and not the conclusion, as shown above.
:::

On a finite domain a relation is a table, and the four mixed statements can be read off it. The figure shows $R\subseteq\{1,\ldots,5\}\times\{1,\ldots,5\}$, with $x$ indexing rows and $y$ indexing columns.

<QuantifierGrid />

In the table, $\forall x\,\exists y$ says that every row has a dot, and $\exists y\,\forall x$ says that some column is full. A full column puts a dot in every row, and this is the proof of the proposition. The figure also shows the negation theorem at work. When $\forall x\,\exists y\,R$ fails, a whole row is empty: that row is a witness of $\exists x\,\forall y\,\lnot R$.

::: example ∀ does not distribute over ∨
$\forall x\,(P(x)\land Q(x))\equiv\forall x\,P(x)\land\forall x\,Q(x)$, but $\forall$ does not distribute over $\lor$. On $\Z$, "every integer is even or odd" is true, while "every integer is even, or every integer is odd" is false. Dually, $\exists$ distributes over $\lor$ but not over $\land$.
:::

## Negating nested quantifiers: ε and δ

The definitions of analysis are statements with several alternating quantifiers. Repeating the negation theorem gives the rule for negating them all at once:

::: proposition Negation of a quantifier prefix
Let $Q_1x_1\cdots Q_kx_k\,\varphi$ be a statement in which each $Q_i$ is $\forall$ or $\exists$ (possibly bounded) and $\varphi$ has no quantifiers. Its negation is equivalent to $\overline{Q}_1x_1\cdots\overline{Q}_kx_k\,\lnot\varphi$, where $\overline{\forall}=\exists$ and $\overline{\exists}=\forall$, with the same bounds. Then $\lnot\varphi$ can be simplified by the laws of equivalence.
:::

::: proof
Apply the negation theorem to the outermost quantifier. This moves $\lnot$ past it and swaps it. Repeat this $k$ times. Each step replaces a subformula by an equivalent one, which preserves equivalence.
:::

The bounds stay unchanged: the negation of "for every $\eps>0$" is "for some $\eps>0$", never "for some $\eps\le0$".

::: example Convergence of a sequence
A sequence $(a_n)$ of real numbers **converges** to $L$ if
$$
\forall\eps>0\;\exists N\in\N\;\forall n\ge N\;\;|a_n-L|<\eps.
$$
By the proposition, $(a_n)$ does *not* converge to $L$ if and only if
$$
\exists\eps>0\;\forall N\in\N\;\exists n\ge N\;\;|a_n-L|\ge\eps.
$$
For example, $a_n=(-1)^n$ does not converge to $1$. Take $\eps=1$. For every $N$, the odd number $n=2N+1\ge N$ has $|a_n-1|=2\ge1$. Convergence itself is studied in [Sequences](/math/real-analysis/sequences).
:::

::: example Continuity at a point
A function $f:\R\to\R$ is **continuous at** $a$ if
$$
\forall\eps>0\;\exists\delta>0\;\forall x\;\big(|x-a|<\delta\to|f(x)-f(a)|<\eps\big).
$$
Its negation is
$$
\exists\eps>0\;\forall\delta>0\;\exists x\;\big(|x-a|<\delta\land|f(x)-f(a)|\ge\eps\big).
$$
The quantifiers swap, and the implication inside becomes "hypothesis and not conclusion" by law (6). The sign function, with $\operatorname{sgn}0=0$, is discontinuous at $0$. Take $\eps=\tfrac12$. For every $\delta>0$, the point $x=\delta/2$ has $|x|<\delta$ and $|\operatorname{sgn}x-\operatorname{sgn}0|=1\ge\tfrac12$. The ε–δ game in [Continuity](/math/real-analysis/continuity) plays this definition interactively.
:::

::: example Continuity versus uniform continuity
$f$ is continuous at every point of $\R$, and $f$ is **uniformly continuous** on $\R$, are respectively
$$
\forall a\;\forall\eps>0\;\exists\delta>0\;\forall x\;(\cdots)\qquad\text{and}\qquad \forall\eps>0\;\exists\delta>0\;\forall a\;\forall x\;(\cdots),
$$
with the same body $|x-a|<\delta\to|f(x)-f(a)|<\eps$. The only difference is the position of $\forall a$. In the first statement $\delta$ may depend on $a$, and in the second it may not. Moving $\exists\delta$ in front of $\forall a$ gives a stronger statement, by the same argument as the proposition on quantifier order, so uniform continuity implies continuity. The converse fails: $f(x)=x^2$ is continuous on $\R$ but not uniformly continuous, as the figure in [Continuity](/math/real-analysis/continuity) shows.
:::

::: remark Beyond truth tables
Quantified statements cannot be decided by tables, because domains may be infinite. In 1936 Alonzo Church, and independently Alan Turing, showed that no algorithm decides whether a statement of first-order logic is provable. By Gödel's completeness theorem, a statement is provable exactly when it is true in every domain under every interpretation, so no algorithm decides validity either. Propositional logic is decidable, and first-order logic is not.
:::

## Exercises

::: exercise
Show that $(p\to q)\lor(q\to p)$ is a tautology. Why is this not as strange as it sounds?
:::

::: solution
If $q$ is true, then $p\to q$ is true. If $q$ is false, then $q\to p$ is true, vacuously. So the disjunction is true in every row. The formula says nothing about a connection between $p$ and $q$. It reflects only that material implication is true whenever its conclusion is true or its hypothesis is false.
:::

::: exercise
Is $\to$ associative? Use the figure to compare $p\to(q\to r)$ with $(p\to q)\to r$, and find the rows where they differ.
:::

::: solution
No. They differ exactly when $p$ and $r$ are false. Then $p\to(q\to r)$ is vacuously true, while $p\to q$ is true and so $(p\to q)\to r$ is false. This is why $p\to q\to r$ is always written with parentheses, or read as $p\to(q\to r)$.
:::

::: exercise
The connective NAND is defined by $p\uparrow q:=\lnot(p\land q)$. Express $\lnot p$ and $p\land q$ using $\uparrow$ alone, and conclude that $\{\uparrow\}$ is functionally complete.
:::

::: solution
$p\uparrow p=\lnot(p\land p)\equiv\lnot p$, and $(p\uparrow q)\uparrow(p\uparrow q)\equiv\lnot(p\uparrow q)\equiv p\land q$. Every formula over $\{\lnot,\land\}$ can therefore be rewritten with $\uparrow$ alone, using the substitution lemma, and $\{\lnot,\land\}$ is complete.
:::

::: exercise
A sequence $(a_n)$ is a **Cauchy sequence** if $\forall\eps>0\;\exists N\in\N\;\forall m\ge N\;\forall n\ge N\;\;|a_m-a_n|<\eps$. Write the negation without $\lnot$, and use it to show that $a_n=\sqrt n$ is not a Cauchy sequence.
:::

::: solution
The negation is $\exists\eps>0\;\forall N\;\exists m\ge N\;\exists n\ge N\;\;|a_m-a_n|\ge\eps$. Take $\eps=1$. Given $N$, let $n=N$ and $m=4N+4$, which is at least $N$. Then $\sqrt m-\sqrt n\ge\sqrt{4N+4}-\sqrt{N+1}=\sqrt{N+1}\ge1$.
:::

::: exercise
In the figure, find a relation for which both $\forall x\,\exists y\,R$ and $\forall y\,\exists x\,R$ hold, while neither $\exists y\,\forall x\,R$ nor $\exists x\,\forall y\,R$ does. Which relations on $\{1,\ldots,n\}$ with exactly $n$ dots have this property?
:::

::: solution
$y=x$ works. With exactly $n$ dots, every row and every column must contain a dot, so each contains exactly one. Hence $R$ is the graph of a bijection of $\{1,\ldots,n\}$, a permutation. For $n\ge2$ no row or column is full, so the two "$\exists\forall$" statements fail. Conversely, every permutation has the property.
:::

::: exercise The drinker paradox
Show that in every *nonempty* domain, $\exists x\,\big(P(x)\to\forall y\,P(y)\big)$ is true: in every nonempty pub there is someone such that, if that person is drinking, then everyone is drinking. What happens in the empty domain?
:::

::: solution
If $\forall y\,P(y)$ is true, any $x$ in the domain works, because the conclusion of the implication is true. Otherwise there is an $x$ with $\lnot P(x)$, and for this $x$ the implication is vacuously true. Both cases need some element to exist. In the empty domain every $\exists$ statement is false, so the statement fails. The "paradox" comes from reading $\to$ as a causal link: the chosen person makes no one drink.
:::
