---
title: Algebraic Expressions
idea: An expression is a recipe for a calculation, built from terms.
needs: ["2.1"]
terms:
  expression: "Numbers, letters and operations without an equals sign, such as 3x + 5."
  equation: "Two expressions with an equals sign between them, such as 3x + 5 = 20."
  term: "One of the pieces that are added in an expression. The sign in front belongs to it."
  coefficient: "The number in front of a letter. In 3x it is 3."
  like terms: "Terms with exactly the same letters and powers, such as 4p and −p."
---
"Take a number, multiply it by 3, then add 5." In words, this recipe needs a whole line. In algebra it needs four signs: $3x+5$.

## Phrase or sentence?

An **expression** has no equals sign. It is like a phrase: $3x+5$. You can work it out for a given $x$, but it does not claim anything.

An **equation** says that two expressions are equal: $3x+5=20$. It is like a full sentence, and it can be true or false.

## The pieces

The pieces that are added are the **terms**. The sign in front belongs to the term. So $3x^2+5x-7$ has three terms: $3x^2$, $5x$ and $-7$.

The number in front of the letter is the **coefficient**. Here it is 3 for $x^2$ and 5 for $x$. Some coefficients hide: $x$ has the coefficient 1, and $-x$ has $-1$. A term without a letter, here $-7$, is the constant term.

::: sim tiles
Tiles for each term
Build an expression from tiles. Then change the value of x. Which tiles change their size, and which do not?
:::

Two terms are **like terms** if the letters and the powers are the same. $4p$ and $-p$ are like terms. $4p$ and $4p^2$ are not, just as a stick and a square are not the same kind of tile.

::: ask
Q: What is the coefficient of $x$ in $7-x+4x^2$?
A: -1 := -1
H: The sign in front belongs to the term.
S: The term is $-x$, and that means $-1x$.
W: 1 :: Don't lose the minus sign.
W: 4 :: 4 belongs to $x^2$, not to $x$.
:::

## From words to algebra

| Words | Algebra |
|---|---|
| twice a number | $2n$ |
| half of a number | $\frac{n}{2}$ |
| 7 more than $y$ | $y+7$ |
| 5 less than $x$ | $x-5$ |
| 7 less than three times a number | $3n-7$ |

::: rule Watch the word "less"
"5 less than $x$" is $x-5$. The order turns around. Try it with a number: 5 less than 12 is $12-5=7$.
:::

::: why why the order turns around
"5 less than $x$" tells you where to start and what to do. You start at $x$ and take 5 away. The 5 comes first in the sentence, but it is what you take away, and so it comes second in the subtraction. For adding you would not notice: $x+5$ and $5+x$ are the same. For subtracting the order counts: $12-5=7$, but $5-12=-7$.
:::

## Brackets change the recipe

"Double it, then add 3" is $2x+3$. "Add 3, then double it" is $2(x+3)$. For $x=4$ the first one gives $2\times 4+3=11$, and the second one gives $2\times(4+3)=14$.

But $2(x+3)$ and $2x+6$ give the same value for every $x$. Such expressions are equal, even if they look different. In the next lesson you will learn to turn one into the other.

## Worked examples

::: example Translate and work out
Q: Write "seven less than three times a number" and work it out for the number 5.
S: Three times a number: $3n$.
S: Seven less: $3n-7$.
S: For $n=5$: $3\times 5-7=15-7=8$.
A: $3n-7$, and for 5 the value is 8.
:::

::: example A rectangle
Q: A rectangle is 4 centimeters longer than it is wide. The width is $w$. Write the distance around it. How long is it for $w=6$?
S: The sides are $w$ and $w+4$. Each appears twice: $2w+2(w+4)$.
S: For $w=6$: $2\times 6+2\times 10=12+20=32$.
A: $2w+2(w+4)$, and 32 centimeters for $w=6$.
:::

::: example A recipe for a price
Q: A shop takes 10 dollars off the price $p$ of a coat. After that, it takes 20% off. Write the new price as an expression. What does a coat of 60 dollars cost? Would the other order be the same?
S: 10 dollars off: $p-10$. Then 80% are left: $0.8(p-10)$.
S: For $p=60$: $0.8\times(60-10)=0.8\times 50=40$.
S: The other order is $0.8p-10$. For $p=60$: $0.8\times 60-10=48-10=38$.
A: $0.8(p-10)$, so 40 dollars. The other order gives 38 dollars. The brackets matter.
:::

%% 2*(x+3) == 2*x+6
%% (-2)**2-4*(-2)+3 == 15
%% 2*6+2*(6+4) == 32

## In machine learning

::: note
The simplest model for the price of a house is this: predicted price = $w\times$ area $+\,b$. The coefficient $w$ says how much one more square meter adds to the predicted price. In machine learning it is called a weight.
:::

## Practice

::: practice
Q: How many terms does $5y^3-2y+8$ have?
A: 3 := 3
H: Terms are separated by plus and minus signs.
S: The terms are $5y^3$, $-2y$ and 8.

Q: Write in algebra: five less than $x$.
A: x-5 := x-5 !expr
H: Try it with a number first. What is five less than 20?
S: Start with $x$ and take 5 away: $x-5$.

Q: Write in algebra: the product of 6 and a number $n$, decreased by 2.
A: 6n-2 := 6*n-2 !expr
H: "Product" means times.
S: The product is $6n$. Decreased by 2: $6n-2$.

Q: What is $x^2-4x+3$ for $x=-2$?
A: 15 := (-2)^2-4*(-2)+3
H: Put $-2$ in brackets, two times.
S: $(-2)^2-4\times(-2)+3=4+8+3=15$
W: -1 :: Look at $-4\times(-2)$. Two negative numbers give a positive product.
W: 7 :: Look at the square of $-2$. It is positive.

Q: Which pair are like terms?
A: [ ] $4p$ and $4p^2$ :: The powers differ, so these are different kinds of tiles.
A: [x] $4p$ and $-p$ :: Yes. Both have the letter $p$ with the same power.
A: [ ] $3q$ and $3p$ :: The coefficients are equal, but the letters differ.
S: Only the letters and their powers must be the same. The coefficients may differ.

Q: A square has the side $s$. Write the distance around it.
A: 4s := s+s+s+s !expr
H: A square has four equal sides.
S: $s+s+s+s=4s$
:::

## Common mistakes

::: mistakes
"5 less than $x$" is $5-x$. => It is $x-5$.
In $7-x$ the coefficient of $x$ is 1. => It is $-1$.
$3x$ and $3x^2$ are like terms. => The powers differ, so they are not.
:::

## On your own

::: own
Q: Somebody thinks of a number $n$, adds 4, doubles the result, takes away 8, and then divides by 2. Write the steps as one expression, or try some numbers. What is always the result?
A: n := ((n+4)*2-8)/2 !expr
S: The steps are: $n+4$, then $2(n+4)$, then $2(n+4)-8$, then all of it divided by 2.
S: Try 3: 7, 14, 6, 3. Try 10: 14, 28, 20, 10.
S: Doubling the 4 gives 8, and this 8 is taken away again. So $2n$ is left, and half of it is $n$. You always get back the first number.
:::

## Explain it yourself

::: tell
Q: Explain why $4p$ and $4p^2$ are not like terms, although both have a 4 and a $p$.
S: Like terms have the same letters with the same powers.
S: $p$ is a length, like a stick. $p^2$ is an area, like a square tile. You can't count them together.
S: You can see it with a number: for $p=3$, $4p$ is 12 and $4p^2$ is 36.
:::
