<script setup>
import ArgumentLab from './components/ArgumentLab.vue'
</script>

Every other subject in this library states theorems and proves them. This one studies the language those proofs are written in. **A proof convinces because of its form: each step follows from earlier ones by a rule that anyone can check, whatever the statements are about.** This page shows why evidence is not proof, tells how logic and set theory became the common foundation of mathematics, lists the main ideas of the subject without proofs, and maps the modules that prove them.

## The central question: what makes an argument a proof?

Consider the polynomial $n^2+n+41$. For $n=0,1,2,3,\ldots$ it gives
$$
41,\ 43,\ 47,\ 53,\ 61,\ 71,\ 83,\ 97,\ 113,\ 131,\ \ldots
$$
and every value up to $n=39$ is prime. Forty confirmations in a row look like strong evidence that the polynomial always produces primes. Yet at $n=40$,
$$
40^2+40+41=40\cdot41+41=41\cdot 41,
$$
which is not prime. No number of checked cases proves a statement about infinitely many integers. A proof must explain why the statement holds in *every* case, and it must do so with steps that the reader can verify one at a time.

Which steps are allowed? Compare two arguments about a street:

- If it rains, the street is wet. It rains. So the street is wet.
- If it rains, the street is wet. The street is wet. So it rained.

The first is convincing and the second is not, although every sentence in it may well be true. The difference does not lie in rain or streets. It lies in the **form** of the argument. Replace "it rains" by $p$ and "the street is wet" by $q$. The first argument is "$p\to q$ and $p$, so $q$", and the second is "$p\to q$ and $q$, so $p$". The second form has an instance with true premises and a false conclusion: a street washed by a cleaning truck on a dry day.

::: definition
A **proposition** is a statement that is either true or false. An argument from premises $A_1,\ldots,A_n$ to a conclusion $B$ is a **valid argument** if every assignment of truth values that makes all the premises true also makes the conclusion true. A valid argument whose premises are actually true is a **sound argument**.
:::

For arguments built from a few propositions with "not", "and", "or" and "if … then", validity can be decided by listing every case in a **truth table**. The figure does this.

<ArgumentLab />

A mathematical proof is a chain of valid steps that starts from axioms, definitions and results already proved. Because each step is valid, the conclusion is true whenever the starting points are true. Because the steps are checked by form alone, readers who disagree about what the objects "really are" can still agree that the proof is correct.

::: remark Informal and formal proofs
The proofs in this library are written in ordinary mathematical prose. They are *informal* in the sense that they skip routine steps, but each could in principle be expanded into a *formal* proof: a finite list of formulas in which every line is an axiom or follows from earlier lines by an explicit rule. Proof assistants carry out this expansion by computer (see the last section).
:::

## A short history

**Aristotle and Euclid.** Aristotle's logical works, among them the *Prior Analytics*, contain the earliest formal study of logic that survives. His central notion is the deduction, and his best-known forms are syllogisms such as "every $A$ is $B$, every $B$ is $C$, so every $A$ is $C$". Aristotle did not develop a logic of whole propositions joined by connectives. Euclid's *Elements*, written around 300 BC, became the model of the axiomatic method. Its thirteen books start from definitions, postulates and "common notions", and derive every proposition from them by explicit proofs.

**Algebra of logic.** In *The Mathematical Analysis of Logic* (1847) and *The Laws of Thought* (1854), George Boole applied the methods of symbolic algebra to logic. Statements became symbols, and reasoning became calculation with them. Boole's algebra is the ancestor of the truth tables in the figure, and of the digital circuits that compute with them.

**Quantifiers.** In his *Begriffsschrift* (1879), Gottlob Frege introduced modern quantificational logic. Frege could now write "for every $x$" and "there exists $x$" inside formulas, and so express statements such as the definition of a limit. With quantifiers, the reasoning of real analysis and algebra could be written in a formal language for the first time.

**Sets and the axioms of arithmetic.** In 1874 Georg Cantor proved that the real algebraic numbers can be listed in a sequence and the real numbers cannot. This paper is considered the first published work of set theory. Richard Dedekind (*Was sind und was sollen die Zahlen?*, 1888) and Giuseppe Peano (*Arithmetices principia*, 1889) gave axioms for the natural numbers, including the principle of induction. David Hilbert's *Grundlagen der Geometrie* (1899) gave Euclidean geometry an axiom system that met modern standards of rigour.

**The paradoxes and the axioms of set theory.** Frege tried to derive arithmetic from logic alone, using a principle that every property determines a set. On 16 June 1902 Bertrand Russell wrote to him that this principle is contradictory: the set of all sets that are not members of themselves would be a member of itself exactly when it is not. In 1908 Ernst Zermelo proposed axioms for set theory that restrict which sets can be formed. With later modifications, mainly by Abraham Fraenkel, they became the system ZF, and with the axiom of choice ZFC, which is the standard foundation of mathematics today.

**Gödel and after.** Kurt Gödel proved the completeness theorem for first-order logic in his 1929 dissertation: a statement that holds in every structure satisfying a set of axioms can be formally derived from them. In 1931 he proved the incompleteness theorem: a consistent formal system that can carry out a certain amount of elementary arithmetic contains statements that it can neither prove nor refute. Gödel showed in 1938 that the continuum hypothesis cannot be refuted in ZF, and Paul Cohen showed in 1963 that it cannot be proved either. Logic became a branch of mathematics with its own theorems, and the question "what is a proof?" received a precise answer.

## The main ideas

This section states the central notions and results informally, or precisely with a pointer to the module that proves them. Modules marked *planned* are not yet written.

**Propositions and quantifiers.** Statements are combined with the connectives $\lnot$ (not), $\land$ (and), $\lor$ (or), $\to$ (if … then) and $\leftrightarrow$ (if and only if), and with the quantifiers $\forall$ (for all) and $\exists$ (there exists). Two forms recur in every proof:

::: theorem Contrapositive and negation
For all propositions $p,q$, the implication $p\to q$ is equivalent to its contrapositive $\lnot q\to\lnot p$, and its negation $\lnot(p\to q)$ is equivalent to $p\land\lnot q$. For every property $P$, $\lnot\forall x\,P(x)$ is equivalent to $\exists x\,\lnot P(x)$, and $\lnot\exists x\,P(x)$ is equivalent to $\forall x\,\lnot P(x)$.
:::

These are proved in [Propositions and Quantifiers](/math/foundations/propositional-logic). With them, any statement can be negated mechanically, which is the first step of every proof by contradiction.

**Proof techniques.** A statement $p\to q$ can be proved directly (assume $p$, derive $q$), by contraposition (assume $\lnot q$, derive $\lnot p$), or by contradiction (assume $p$ and $\lnot q$, derive something false). An existence statement can be proved by constructing an example or, non-constructively, by showing that non-existence leads to a contradiction. A universal statement is refuted by a single counterexample, as $n=40$ refutes "$n^2+n+41$ is always prime". These are the subject of [Proof Techniques](/math/foundations/proof-techniques).

**Sets, functions and relations.** Almost every mathematical object is a set with structure.

::: definition
A **function** $f:A\to B$ assigns to every element of the set $A$ exactly one element of $B$. It is **injective** if distinct elements have distinct images, and **surjective** if every element of $B$ is an image.
:::

Relations generalise functions. An **equivalence relation** sorts a set into disjoint classes, and this is how $\Z/m\Z$, the rationals and many other objects are built. See [Sets, Functions and Relations](/math/foundations/sets-functions-relations).

**Induction.** The natural numbers are characterised by the axioms of Dedekind and Peano. Their key axiom is the principle of induction: if a property holds for $0$ and passes from each $n$ to $n+1$, it holds for every natural number. This principle, its strong form and recursive definitions are the subject of [Induction and the Natural Numbers](/math/foundations/induction).

**Sizes of infinite sets.** Two sets have the same **cardinality** if there is a bijection between them. Cantor's ideas show that infinite sets come in different sizes.

::: theorem Cantor
For every set $A$ there is no surjection from $A$ onto its power set $\mathcal P(A)$, the set of all subsets of $A$. In particular $\N$ and $\R$ do not have the same cardinality.
:::

This will be proved in [Cardinality](/math/foundations/cardinality) (*planned*). Chapter 8 of Velleman's *How to Prove It*, on infinite sets, is a textbook treatment.

What makes this subject different from its neighbours is that its objects are statements and proofs themselves. Analysis studies functions, and algebra studies structures. Here we study the language in which both are written, and the rules that make an argument in that language correct.

## Map of the subject

Modules 1 to 4 are published. Module 5 is planned and will appear when it is written. The order below is a valid reading order, and each module lists its direct prerequisites at the top of its page.

**Logic.**

1. [Propositions and Quantifiers](/math/foundations/propositional-logic): connectives and truth tables, implication and its contrapositive, logical consequence, quantifiers and how to negate nested ones, with the ε–δ definitions as examples.
2. [Proof Techniques](/math/foundations/proof-techniques): direct proof, contraposition and contradiction as valid argument forms ($\sqrt2$ and every $\sqrt d$ with $d$ not a square are irrational), proof by cases, constructive and non-constructive existence, uniqueness, and counterexamples that show which hypotheses are needed.

**Sets and numbers.**

3. [Sets, Functions and Relations](/math/foundations/sets-functions-relations): set operations, images and preimages, injective and surjective maps as one-sided inverses, equivalence relations as partitions, quotients and the factorisation of a function, orders.
4. [Induction and the Natural Numbers](/math/foundations/induction): the Peano axioms, proof by induction and how it fails, the recursion theorem and the uniqueness of $\N$, strong induction and the well-ordering principle and exactly when they are equivalent to induction, structural induction.
5. [Cardinality](/math/foundations/cardinality) (*planned*): countable and uncountable sets, Cantor's diagonal argument and his theorem on the power set, Schröder–Bernstein.

After module 1, modules 2 and 3 can be read in either order. Module 4 uses both, and module 5 builds on modules 3 and 4.

## Where it leads

- **The rest of the library.** Every subject uses this language. [Sets, Functions and Relations](/math/foundations/sets-functions-relations) is a direct prerequisite of the first modules of linear algebra and probability, and induction is used throughout.
- **Digital logic.** The connectives $\lnot,\land,\lor$ are the gates of a digital circuit, and a truth table is the specification of a circuit. This is the subject of [Boolean Algebra](/engineering/digital-logic/boolean-algebra) (*planned*).
- **Mathematical logic and set theory.** The completeness and incompleteness theorems, models of set theory, and independence results such as that of the continuum hypothesis belong to mathematical logic. Enderton's *A Mathematical Introduction to Logic* is a standard entry point.
- **Computation.** A truth table decides whether a propositional formula is a tautology, but for $n$ variables it has $2^n$ rows. In 1971 Stephen Cook showed that every problem solvable in polynomial time by a nondeterministic machine reduces to this question. Whether some method decides it in polynomial time is equivalent to the P versus NP problem, and it is **open**.
- **Formal proof.** Proof assistants check formal proofs by computer. In 2017 Thomas Hales and 21 coauthors published a formal proof of the Kepler conjecture on the densest packing of spheres, checked in the HOL Light and Isabelle proof assistants (the Flyspeck project).

## Exercises

::: exercise
Use the figure to decide whether "if it rains the street is wet; it did not rain; so the street is not wet" is valid. Enter the premises $\texttt{rain -> wet}$ and $\texttt{\textasciitilde rain}$, and the conclusion $\texttt{\textasciitilde wet}$.
:::

::: solution
It is invalid. The row rain $=$ F, wet $=$ T makes both premises true and the conclusion false: the street can be wet for another reason. This form, "$p\to q$ and $\lnot p$, so $\lnot q$", is called *denying the antecedent*.
:::

::: exercise
The polynomial $n^2+n+41$ is prime for $n=0,\ldots,39$. Without computing, explain why $n=41$ also gives a composite number.
:::

::: solution
At $n=41$ every term is divisible by $41$: $41^2+41+41=41\cdot 43$. Both factors exceed $1$, so the value is composite. The same argument works at $n=40$, where $40^2+40+41=41(40+1)$.
:::
