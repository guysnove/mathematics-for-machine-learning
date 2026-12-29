---
title: "Intersection: Both at Once"
idea: The intersection keeps only what is in A and also in B.
needs: ["3.2"]
terms:
  intersection: "All elements that are in both sets. We write A ∩ B."
  disjoint: "Two sets are disjoint if they share no element."
---
Mia is free on Monday, Tuesday and Thursday. Leo is free on Tuesday, Thursday and Friday. When can they meet? Only on days that are in both lists: Tuesday and Thursday.

## The overlap

The **intersection** of $A$ and $B$ contains everything that is in both:

$$\{1,2,3,4\}\cap\{3,4,5,6\}=\{3,4\}$$

::: sim venn {"op":1}
The part in the middle
Only the middle is colored now. Move numbers until the middle is empty. Then make A a subset of B. What is the intersection in this case?
:::

If the intersection is empty, the sets are **disjoint**. In probability we say that the two events can't happen together.

::: rule And, or
"A and B" is the intersection $A\cap B$. It is never larger than $A$ or $B$.

"A or B" is the union $A\cup B$. It is never smaller than $A$ or $B$.
:::

## A table is full of intersections

30 students were asked whether they play a sport and whether they have a pet.

| | Pet | No pet | Together |
|---|---|---|---|
| Sport | 8 | 10 | 18 |
| No sport | 5 | 7 | 12 |
| Together | 13 | 17 | 30 |

Each inner number is an intersection. The 8 counts students with a sport **and** a pet. So the probability that a student has both is $\frac{8}{30}=\frac{4}{15}$.

::: ask
Q: In the table, how many students play a sport or have a pet (or both)?
A: 23 := 18+13-8
H: Add up the inner numbers that fit.
S: $8+10+5=23$
S: Or all students without the 7 who have neither: $30-7=23$.
W: 31 :: You added 18 and 13. The 8 students with both were counted twice.
:::

## More than two sets

For three sets, keep what is in all three. $\{1,2,3,4\}$, $\{2,3,4,5\}$ and $\{3,4,5,6\}$ have the intersection $\{3,4\}$.

Intervals work the same way. "At least $-2$" and "less than 3" together mean $-2\le x<3$.

::: note Where this leads
How good is a detector of spam? Look at the intersection of "the model says spam" and "it really is spam". Count its emails. Divide this count by the size of the first set, and you get the precision. Divide it by the size of the second set, and you get the recall. For example, a model marks 50 emails as spam, and 40 of them really are spam. In all, there were 80 spam emails. The precision is $\frac{40}{50}=80\%$, and the recall is $\frac{40}{80}=50\%$. (If the model marks no email at all, the precision would be a division by 0. Then it has no value.) These two numbers appear in almost every report about a classifier.
:::

::: example Factors
Q: Which numbers divide both 12 and 18?
S: Factors of 12: $\{1,2,3,4,6,12\}$. Factors of 18: $\{1,2,3,6,9,18\}$.
S: The intersection is $\{1,2,3,6\}$.
A: 1, 2, 3 and 6. The largest one, 6, is the greatest common factor from [[1.9]].
:::

::: example A die
Q: $A$ is "even" and $B$ is "more than 3". Find $P(A\cap B)$.
S: $A=\{2,4,6\}$ and $B=\{4,5,6\}$.
S: Both: $\{4,6\}$.
A: $\frac{2}{6}=\frac{1}{3}$.
:::

## Practice

::: practice
Q: Find $\{2,4,6,8\}\cap\{4,8,12\}$.
A: 4, 8 := [4,8] !set
H: Which numbers are in both?
S: Only 4 and 8 appear in both sets.

Q: Which numbers divide both 8 and 20?
A: 1, 2, 4 := sorted(FiniteSet(*divisors(8)).intersect(FiniteSet(*divisors(20)))) !set
H: Factors of 8: 1, 2, 4, 8.
S: Of these, 1, 2 and 4 also divide 20.

Q: Are the prime numbers and the even numbers disjoint?
A: [ ] Yes, because prime numbers are odd :: Almost all of them are. But look at the smallest one.
A: [x] No, because 2 is in both :: Yes. 2 is prime and even.
A: [ ] No, because 9 is in both :: 9 is neither prime nor even.
S: The intersection is $\{2\}$, so it is not empty.

Q: You roll a die. $A$ is "odd" and $B$ is "less than 4". Find $P(A\cap B)$ as a fraction.
A: 1/3 := Rational(2,6) !simplest
H: Which odd numbers are less than 4?
S: $\{1,3\}$, so $\frac{2}{6}=\frac{1}{3}$.

Q: $A=\{1,2,3,4,5\}$, $B=\{4,5,6\}$, $C=\{5,6,7\}$. Which number is in all three?
A: 5 := sorted(FiniteSet(1,2,3,4,5).intersect(FiniteSet(4,5,6)).intersect(FiniteSet(5,6,7)))[0]
H: First find $A\cap B$.
S: $A\cap B=\{4,5\}$, and of these only 5 is in $C$.

Q: What is $A\cap\varnothing$?
A: [ ] $A$ :: This is the union with the empty set.
A: [x] $\varnothing$ :: Yes. Nothing can be in a set that has no elements.
A: [ ] It does not exist. :: Every two sets have an intersection. It may be empty.
S: An element would have to be in the empty set too, and nothing is.
:::

## Common mistakes

::: mistakes
$\{1,2\}\cap\{2,3\}$ is $\{1,2,3\}$. => This is the union. The intersection is $\{2\}$.
$\{1\}\cap\{2\}$ is 0. => It is the empty set $\varnothing$, not the number 0.
:::
