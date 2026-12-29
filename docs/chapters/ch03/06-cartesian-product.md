---
title: Pairs and the Cartesian Product
idea: Combine every element of one set with every element of another, and you get a grid.
needs: ["3.1", "2.10"]
terms:
  ordered pair: "Two things in a fixed order, such as (2, 5). It is not the same as (5, 2)."
  Cartesian product: "The set of all ordered pairs with the first part from A and the second from B. We write A × B."
---
A shop sells shirts in 2 colors and 3 sizes. How many different shirts must it keep? Draw a table with the colors on the side and the sizes on top. Every cell is one shirt. There are $2\times 3=6$ cells.

## Order matters now

An **ordered pair** $(a,b)$ has a first and a second place. $(2,5)$ is not $(5,2)$. Compare this with sets, where $\{2,5\}$ and $\{5,2\}$ are the same.

The **Cartesian product** $A\times B$ is the set of all pairs with the first part from $A$ and the second from $B$:

$$\{1,2\}\times\{x,y\}=\{(1,x),(1,y),(2,x),(2,y)\}$$

::: rule Count the pairs
$n(A\times B)=n(A)\times n(B)$

With more sets you go on multiplying.
:::

::: why why you multiply
Draw a table. Give every element of $A$ a row, and every element of $B$ a column. Each cell is one pair, and each pair has exactly one cell. A table with 2 rows and 3 columns has $2\times 3$ cells.

With a third set, take each of these pairs and combine it with every element of the new set. Each pair turns into $n(C)$ results. So you multiply again.
:::

::: ask
Q: A menu has 4 starters, 6 main dishes and 3 desserts. How many different meals with one of each are possible?
A: 72 := 4*6*3
H: Every starter goes with every main dish and every dessert.
S: $4\times 6\times 3=72$
W: 13 :: You added. Each choice combines with all the others, so multiply.
:::

## Two dice

The results of two dice are the pairs in $D\times D$, where $D=\{1,2,3,4,5,6\}$. There are 36. If both dice are fair **and** independent, all 36 are equally likely. Fair alone is not enough: if the second die always copied the first one, only 6 of the 36 pairs could happen. In this book, dice are fair and independent.

::: sim pairs
The grid of two dice
Choose an event and count the yellow cells. Why is the sum 7 more likely than the sum 2? Which events make a diagonal?
:::

$(2,5)$ and $(5,2)$ are two different results. If this feels strange, imagine one red die and one blue die.

The sum 7 has six cells, so its probability is $\frac{6}{36}=\frac{1}{6}$.

## The plane is a product too

Take all real numbers $\mathbb{R}$ two times. The pairs in $\mathbb{R}\times\mathbb{R}$ are all points of the plane, just as in [[2.10]]. We write $\mathbb{R}^2$. The graph of $y=2x+1$ is a subset of it: all points $(x,y)$ that make the equation true.

## Worked examples

::: example Passwords
Q: A code has one letter (26 choices) and then one digit. How many codes are there?
S: 26 letters, and 10 digits from 0 to 9.
S: $26\times 10=260$
A: 260 codes.
:::

::: example Large sums
Q: You roll two dice. What is the probability that the sum is at least 10?
S: Sum 10: $(4,6),(5,5),(6,4)$. Sum 11: $(5,6),(6,5)$. Sum 12: $(6,6)$.
S: That is $3+2+1=6$ cells.
A: $\frac{6}{36}=\frac{1}{6}$.
:::

::: example Codes without repeating
Q: A code has 3 digits from 0 to 9. How many codes are there? How many have three different digits? What is the probability that a random code has at least two equal digits?
S: All codes: $10\times 10\times 10=1000$.
S: Three different digits: 10 choices, then 9, then 8: $10\times 9\times 8=720$.
S: At least two equal digits is the complement: $1000-720=280$ codes.
S: $280\div 1000=0.28$
A: 1,000 codes, 720 with different digits, and a probability of 0.28.
:::

## In machine learning

::: note
A house with 5 numbers (area, rooms, age and so on) is a point in $\mathbb{R}^5$. A small gray photo with 1,000 dots, one number for each dot, is a point in $\mathbb{R}^{1000}$. Nobody can draw such a space, but calculating with it works exactly as in the plane. Chapter 5 is about this.
:::

## Practice

::: practice
Q: $A$ has 8 elements and $B$ has 12. How many pairs does $A\times B$ have?
A: 96 := 8*12
H: Think of a table with 8 rows.
S: $8\times 12=96$
W: 20 :: You added. Every element of $A$ forms a pair with every element of $B$.

Q: Is $(3,5)$ in $\{1,2,3,4\}\times\{5,6,7,8\}$?
A: [x] Yes :: 3 is in the first set, and 5 is in the second.
A: [ ] No, 5 is not in the first set :: 5 is the second part of the pair, so it must be in the second set.
A: [ ] No, the pair must be $(5,3)$ :: The first part comes from the first set. 5 is not there.
S: First part from the first set, second part from the second set. Both fit.

Q: You roll two dice. What is the probability of the sum 4? Give a fraction.
A: 1/12 := 3/36 !fraction
H: List the pairs with the sum 4.
S: $(1,3),(2,2),(3,1)$: three of 36, so $\frac{3}{36}=\frac{1}{12}$.
W: 1/18 :: (1, 3) and (3, 1) are two different results.

Q: You roll two dice. What is the probability that both numbers are odd?
A: 1/4 := 9/36
H: How many odd numbers does each die have?
S: $3\times 3=9$ pairs, so $\frac{9}{36}=\frac{1}{4}$.

Q: How many results do 5 coin tosses have?
A: 32 := 2^5
H: Two possibilities for each toss.
S: $2^5=32$
W: 10 :: Multiply the possibilities, don't add them.

Q: Which points of the plane have $x=0$?
A: [ ] The $x$-axis :: On the $x$-axis, $y$ is 0.
A: [x] The $y$-axis :: Yes. All its points have the form $(0,y)$.
A: [ ] Only the point $(0,0)$ :: $y$ can be any number.
S: The points $(0,y)$ for every $y$ make the upright axis.
:::

## Common mistakes

::: mistakes
Two dice have 21 results, because $(2,5)$ and $(5,2)$ are the same. => They are two results. Only then are all 36 equally likely.
$n(A\times B)$ is $n(A)+n(B)$. => It is a table: rows times columns.
:::

## On your own

::: own
Q: You roll two dice and multiply the two numbers. What is the probability that the product is odd, and what is the probability that it is 12? Give fractions.
A: odd || 1/4 := 9/36 !fraction
A: 12 || 1/9 := 4/36 !fraction
S: Odd times odd is the only way to an odd product. That gives $3\times 3=9$ cells of 36: $\frac{9}{36}=\frac{1}{4}$.
S: The product 12 comes from $(2,6)$, $(3,4)$, $(4,3)$ and $(6,2)$. That is 4 cells: $\frac{4}{36}=\frac{1}{9}$.
:::

## Explain it yourself

::: tell
Q: With two dice, the sum 7 is more likely than the sum 2. Explain why. A friend says that $(2,5)$ and $(5,2)$ are the same. What do you answer?
S: All 36 pairs are equally likely, but the sums don't have the same number of pairs.
S: The sum 2 comes only from $(1,1)$. The sum 7 comes from six pairs.
S: $(2,5)$ and $(5,2)$ are different results. With one red die and one blue die you can see it.
:::
