---
title: Partitions and Intervals
idea: Cut a set into parts so that every element is in exactly one of them.
needs: ["3.4", "2.5"]
terms:
  partition: "A way to cut a set into parts that are not empty, don't overlap and leave nothing out."
  half-open interval: "An interval that includes one end but not the other, such as [20, 30)."
---
A museum has prices for ages 0 to 12, 12 to 18, and 18 to 65. You are exactly 12. Which price do you pay? And what about your grandmother, who is 70? This list has two mistakes: one age is in two groups, and some ages are in none.

## Every element in exactly one part

A **partition** of a set cuts it into parts, so that

1. no part is empty,
2. no element is in two parts,
3. no element is left out.

For $\{1,2,3,4,5,6\}$, the parts $\{1,2\},\{3,4\},\{5,6\}$ are a partition. The parts $\{1,2,3\},\{3,4,5,6\}$ are not: 3 is in both. The parts $\{1,2\},\{4,5,6\}$ are not either: 3 is missing.

A set $A$ and its complement always make a partition, if neither of them is empty.

::: rule Probabilities of a partition
Cut everything that can happen into a partition with 2, 3 or any other number of parts that you can count to the end. Then the probabilities of the parts add to 1.
:::

::: why why the probabilities add to 1
Something must happen, so all results together have the probability 1. The parts of a partition have nothing in common. So you may simply add their probabilities, as in [[3.5]]. And no result is left out, so together they are everything. That makes the sum exactly 1.

If two parts share results, the probability of the shared results is counted twice. If results are missing, their probability is missing too.

But be careful: a sum of 1 does not prove that you have a partition. Take a random number between 0 and 1, with all places equally likely. Then the probability of a piece is its length. The parts $[0,\frac{1}{2}]$ and $[\frac{1}{2},1]$ share the number $\frac{1}{2}$, so they are not a partition. Still, both have the probability $\frac{1}{2}$, because a single point has the length 0.
:::

::: ask
Q: A ball is red, blue or green. $P(\text{red})=0.45$ and $P(\text{blue})=0.3$. Find $P(\text{green})$.
A: 0.25 := 1-0.45-0.3
H: All three together make 1.
S: $1-0.45-0.3=0.25$
W: 0.75 :: This is red or blue. Green is what is left.
:::

## Intervals fit together

To sort ages or heights into groups, use a **half-open interval** for each group: $[20,30)$ includes 20 but not 30. The next group is $[30,40)$. So a person who is exactly 30 belongs to exactly one group.

Remember: a square bracket includes the end, a round one does not. $[3,\infty)$ means 3 and everything above it.

::: sim intervals
Two pieces of the line
The yellow interval includes its ends, the blue one does not. The green part is in both. Which bracket does the green part get at each end? Then let the blue one start exactly where the yellow one ends. Do they share a number?
:::

The intersection of $[0,10]$ and $[5,15)$ is $[5,10]$. The union is $[0,15)$.

## Worked examples

::: example Museum prices
Q: Write the museum groups so that every age from 0 up has exactly one price.
S: Use half-open intervals that touch each other.
S: Add a last group without an upper end.
A: $[0,12)$, $[12,18)$, $[18,65)$ and $[65,\infty)$.
:::

::: example The part that is missing
Q: 200 adults were asked how they get to work. 54 walk, 81 drive, and all the others take the bus. Nobody gave two answers. How many take the bus?
S: The three groups are a partition of 200.
S: $200-54-81=65$
A: 65 adults.
:::

::: example Go through the parts
Q: A shop has three groups of customers: 50% are students, 30% are workers and 20% are retired. 10% of the students, 20% of the workers and 40% of the retired people buy a book. What percentage of all customers buy a book?
S: The shop puts every customer into exactly one group. So the three groups are a partition, and every customer who buys a book is in exactly one of them.
S: Take 100 customers. Students: $0.1\times 50=5$ buy a book.
S: Workers: $0.2\times 30=6$. Retired: $0.4\times 20=8$.
S: Together: $5+6+8=19$ of 100.
A: 19%.
:::

%% Interval(0,10).intersect(Interval.Ropen(5,15)) == Interval(5,10)
%% Interval(-2,3).intersect(Interval.open(1,5)) == Interval.Lopen(1,3)

## In machine learning

::: note
Before you train a model, you cut your data into a training part, a validation part and a test part. This must be a partition. If one example is in the training part and in the test part, your test result can look better than it is. Two different rows can also belong to the same person. If the model must work for new people later, keep all rows of one person in one part. This mistake is called data leakage, and it happens to professionals too.
:::

## Practice

::: practice
Q: Which one is a partition of $\{1,2,3,4,5,6\}$?
A: [ ] $\{1,2\},\{2,3\},\{4,5,6\}$ :: 2 is in two parts.
A: [x] $\{1,3,5\},\{2,4,6\}$ :: Yes. Every number is in exactly one part.
A: [ ] $\{1,2,3\},\{5,6\}$ :: 4 is missing.
S: Check each number from 1 to 6. It must be in exactly one part.

Q: Which interval is $-3\le x<2$?
A: [ ] $(-3,2)$ :: The end $-3$ belongs to it, so it needs a square bracket.
A: [x] $[-3,2)$ :: Yes. $-3$ is included and 2 is not.
A: [ ] $[-3,2]$ :: 2 does not belong to it.
S: $\le$ gives a square bracket and $<$ gives a round one.

Q: Which interval is $x\le 6$?
A: [ ] $[6,\infty)$ :: These are the numbers from 6 upward.
A: [ ] $[-\infty,6]$ :: Infinity is not a number you can reach, so its bracket is round.
A: [x] $(-\infty,6]$ :: Yes. All numbers up to 6, with 6.
S: 6 is included. On the other side there is no end, so the bracket is round.

Q: What is the intersection of $[-2,3]$ and $(1,5)$?
A: [x] $(1,3]$ :: Yes. 1 is missing in the second one, and 3 is in both.
A: [ ] $[1,3]$ :: 1 is not in $(1,5)$.
A: [ ] $[-2,5)$ :: This is the union.
S: Both are true for $x$ greater than 1 and at most 3.

Q: Grades: F is $[0,50)$, C is $[50,65)$, B is $[65,80)$, A is $[80,100]$. Which grade does a score of exactly 65 get?
A: B := B !text
H: Which bracket stands at 65 in each interval?
S: $[50,65)$ does not include 65, but $[65,80)$ does. So it is a B.

Q: A random number lies between 0 and 1, and all places are equally likely. So the probability of a piece is its length divided by the whole length. What is the probability that the number is between 0.15 and 0.6?
A: 0.45 := 0.6-0.15
H: How long is this piece?
S: $0.6-0.15=0.45$
:::

## Common mistakes

::: mistakes
Groups such as 20 to 30 and 30 to 40. => Say where 30 belongs: $[20,30)$ and $[30,40)$.
Writing $[2,\infty]$. => Infinity always has a round bracket: $[2,\infty)$.
:::

## On your own

::: own
Q: Divide the whole numbers from 0 to 100 into groups by their remainder when you divide by 7. How many groups are there? How many numbers are in the group with the remainder 3?
A: groups || 7 := 6+1
A: numbers || 14 := floor((100-3)/7)+1
S: The possible remainders are 0, 1, 2, 3, 4, 5 and 6. So there are 7 groups, and every number is in exactly one of them. It is a partition.
S: The remainder 3 belongs to 3, 10, 17 and so on, up to 94. The next one would be 101.
S: From 3 to 94 are $91\div 7=13$ steps, so there are 14 numbers.
:::

## Explain it yourself

::: tell
Q: You sort people by age into $[0,18]$, $[18,65]$ and $[70,100]$. Explain what is wrong with this, and repair it.
S: The age 18 is in two groups.
S: Ages between 65 and 70 are in no group, and ages above 100 are missing too.
S: Repaired, for example: $[0,18)$, $[18,65)$ and $[65,\infty)$.
:::
