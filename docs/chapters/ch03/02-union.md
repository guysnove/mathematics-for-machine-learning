---
title: "Union: One or the Other"
idea: The union collects everything that is in A, or in B, or in both.
needs: ["3.1"]
terms:
  union: "All elements that are in A, in B, or in both. We write A ∪ B."
---
A café gives a free cookie to everyone who buys coffee or tea. You buy both. Do you get a cookie? Of course. In mathematics, "or" works in the same friendly way: one, or the other, or both.

## Put them together

The **union** of $A$ and $B$ contains everything that is in at least one of them:

$$\{1,2,3,4\}\cup\{3,4,5,6\}=\{1,2,3,4,5,6\}$$

The 3 and the 4 are in both sets, but you write them only once. The sign $\cup$ looks like the letter U, as in union.

::: sim venn
Two circles
The left circle is A, the right one is B. Move numbers in and out, and look at the colored part. Can the union have fewer elements than A?
:::

## How large is it?

$A$ has 4 elements and $B$ has 4 elements. But the union has 6, not 8. The two shared elements would be counted twice.

::: rule Size of a union
$n(A\cup B)$ is at most $n(A)+n(B)$. For sets that you can count to the end, it is equal only if they share nothing.
:::

::: why why the union can be smaller than the sum
Count all of $A$ first, then all of $B$. You have counted every element of the union at least once, because each one is in $A$ or in $B$. So the union can't have more than $n(A)+n(B)$ elements.

An element that is in both was counted two times. If there is at least one such element, your count is too large. If there is none, every element was counted exactly once, and the count is right.
:::

::: ask
Q: Every element of $A$ is also in $B$. $A$ has 4 elements and $B$ has 9. How many elements does $A\cup B$ have?
A: 9 := Max(4,9)
H: Does $A$ bring anything new?
S: $A$ brings no new element, so $A\cup B$ is just $B$.
W: 13 :: You counted the elements of $A$ twice.
:::

## "Or" in probability

You roll a die. $A$ is "even", $\{2,4,6\}$. $B$ is "more than 4", $\{5,6\}$. The event "A or B" is the union $\{2,4,5,6\}$:

$$P(A\cup B)=\frac{4}{6}=\frac{2}{3}$$

If you simply add $\frac{3}{6}+\frac{2}{6}$, you get $\frac{5}{6}$. This is wrong, because the 6 was counted twice. In [[1.22]] you added probabilities. That was correct, because those events could not happen together.

## Worked examples

::: example Multiples
Q: Find the union of the multiples of 3 and the multiples of 4, from 1 to 12.
S: Multiples of 3: $\{3,6,9,12\}$. Multiples of 4: $\{4,8,12\}$.
S: Together, with 12 only once: $\{3,4,6,8,9,12\}$.
A: $\{3,4,6,8,9,12\}$, with 6 elements.
:::

::: example Two coins
Q: $A$ is "the first coin shows heads". $B$ is "the second coin shows heads". Describe $A\cup B$ in words.
S: $A=\{HH,HT\}$ and $B=\{HH,TH\}$.
S: The union is $\{HH,HT,TH\}$.
A: "At least one coin shows heads".
:::

::: example How small, how large?
Q: $A$ has 8 elements and $B$ has 5. How many elements can $A\cup B$ have at least, and how many at most?
S: At most: if they share nothing, $8+5=13$.
S: At least: the union contains all of $A$, so it has 8 or more elements.
S: Can it be exactly 8? Yes, if every element of $B$ is also in $A$.
A: At least 8 and at most 13.
:::

## In machine learning

::: note
Search engines and databases use unions all day: "show me documents with the word cat or the word kitten". In Python you write `A | B` for the union of two sets.
:::

## Practice

::: practice
Q: Find $\{1,3,5\}\cup\{2,3,4\}$.
A: 1, 2, 3, 4, 5 := [1,2,3,4,5] !set
H: Write the 3 only once.
S: $\{1,2,3,4,5\}$

Q: How many elements does $\{2,4,6,8,10\}\cup\{5,10,15\}$ have?
A: 7 := len(FiniteSet(2,4,6,8,10,5,15))
H: Which number is in both?
S: The union is $\{2,4,5,6,8,10,15\}$. Only 10 is in both: $5+3-1=7$.
W: 8 :: 10 is in both sets. Count it once.

Q: What is $A\cup\varnothing$?
A: [x] $A$ :: Yes. The empty set brings nothing new.
A: [ ] $\varnothing$ :: Everything in $A$ stays in the union.
A: [ ] The set of all things :: The union has only what is in one of the two sets.
S: The union collects the elements of $A$ and the elements of $\varnothing$. The second set has none.

Q: You roll a die. $A$ is "less than 3" and $B$ is "odd". Find $P(A\cup B)$ as a fraction.
A: 2/3 := Rational(len(FiniteSet(1,2,3,5)),6) !simplest
H: List both sets and join them.
S: $A=\{1,2\}$ and $B=\{1,3,5\}$. The union is $\{1,2,3,5\}$.
S: $\frac{4}{6}=\frac{2}{3}$
W: 5/6 :: The 1 is in both events. You counted it twice.

Q: In which case is $n(A\cup B)=n(A)+n(B)$?
A: [ ] always :: Try $\{1,2\}$ and $\{2,3\}$: the union has 3 elements.
A: [ ] if $A\subseteq B$ :: Then all of $A$ would be counted twice.
A: [x] if $A$ and $B$ share no element :: Yes. Then nothing is counted twice.
S: Shared elements are counted twice in the sum. Without shared elements, the sum is right.
:::

## Common mistakes

::: mistakes
"A or B" leaves out the elements that are in both. => In mathematics, "or" includes both.
Always adding $n(A)+n(B)$. => Shared elements would count twice.
:::

## On your own

::: own
Q: Look at the numbers from 1 to 20. $A$ is the set of the multiples of 2, $B$ of the multiples of 3, and $C$ of the multiples of 5. How many elements does $A\cup B\cup C$ have?
A: 14 := 10+6+4-3-2-1+0
S: $A$ has the 10 even numbers.
S: New from $B$: only the odd multiples of 3: 3, 9 and 15. That is 3 more.
S: New from $C$: multiples of 5 that are odd and not divisible by 3: only 5. The 15 was already there. That is 1 more, so 14 so far.
S: Check the list: 2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20.
:::

## Explain it yourself

::: tell
Q: In everyday language, "coffee or tea?" often means only one of them. What does "or" mean in mathematics? Why is the size of a union often smaller than the sum of the two sizes?
S: In mathematics, "or" means at least one: the first, the second, or both.
S: Elements that are in both sets appear only once in the union.
S: If you add the two sizes, you count these elements two times.
:::
