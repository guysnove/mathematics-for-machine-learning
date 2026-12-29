---
title: Simplifying Expressions
idea: Count like terms together, and open brackets by multiplying every term with every term.
needs: ["2.2", "1.7"]
terms:
  distributive law: "A number in front of a bracket multiplies every term inside: a(b + c) = ab + ac."
  expand: "To write an expression without its brackets."
  factor out: "To go backwards: take a common factor out and put it in front of a bracket."
---
In a bag are 7 pens and 4 more pens. You don't say "7 pens plus 4 pens". You say "11 pens". Simplifying is the same thing: say the same amount with fewer words.

## Count like terms

Add the coefficients and keep the letter:

$$7y+4y=11y\qquad 9ab-2ab=7ab$$

In a longer expression, first find the like terms. Take each sign along with its term:

$$5x+3-2x+8=3x+11$$

Stop when no like terms are left. $3x+11$ can't become $14x$, because pens and apples stay pens and apples.

Two similar signs are easy to mix up: $x+x=2x$, but $x\times x=x^2$.

## Open a bracket

::: sim spread
One height, two parts
The rectangle has the height a and two parts. Change the numbers. Why does the height belong to both parts?
:::

::: why one area, counted in two ways
The whole area is $a$ times the whole width. It is also the sum of the two parts. This is the **distributive law**.
:::

::: rule Distributive law
$a(b+c)=ab+ac$

The number in front multiplies every term inside the bracket.
:::

To **expand** an expression means to write it without brackets: $4(3y-5)=12y-20$.

Take care with a minus sign in front. It changes every sign inside:

$$-3(x-4)=-3x+12\qquad -(x-5)=-x+5$$

::: ask
Q: Expand $-2(a-6)$.
A: -2a+12 := -2*(a-6) !expr !expanded
H: Multiply both terms by $-2$. What is $-2\times(-6)$?
S: $-2\times a=-2a$ and $-2\times(-6)=12$.
S: So $-2(a-6)=-2a+12$.
:::

## Two brackets

What is $(x+2)(x+3)$? Think of a rectangle again. This time both sides have two parts, so there are four pieces.

::: sim fourparts
Two sides, four pieces
Change the two extra lengths. Which four pieces do you see? Which two of them can you put together?
:::

::: rule Multiply two brackets
Every term of the first bracket multiplies every term of the second one:

$(a+b)(c+d)=ac+ad+bc+bd$
:::

So $(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6$. With minus signs, take each sign along with its term: $(x-4)(x+1)=x^2+x-4x-4=x^2-3x-4$.

Three cases come up so often that it helps to know them:

- $(a+b)^2=a^2+2ab+b^2$
- $(a-b)^2=a^2-2ab+b^2$
- $(a+b)(a-b)=a^2-b^2$

The square of a sum is **not** just $a^2+b^2$. The middle part $2ab$ comes from the two equal pieces in the picture. In the third case, these two pieces cancel.

## Go backwards

To **factor out** means to go the other way. In $6x+9$, both terms have the factor 3:

$$6x+9=3(2x+3)$$

## Check with a number

Did you simplify correctly? Put the same number into both forms. For $3(x+2)+4(x-1)$ we get $3x+6+4x-4=7x+2$. Try $x=1$. The long form gives $3\times 3+4\times 0=9$. The short form gives $7+2=9$. Both agree. If they don't, you know that there is a mistake. If they do, it is a good sign, but not a proof: $x^2$ and $x$ also agree at $x=1$. Don't use 0 for the test, because 0 hides many mistakes.

## Worked examples

::: example Expand and collect
Q: Simplify $2(x+5)-3(x-2)$.
S: First bracket: $2x+10$.
S: Second bracket, with $-3$: $-3x+6$.
S: Like terms: $2x-3x=-x$ and $10+6=16$.
S: Check with $x=1$: the long form gives $2\times 6-3\times(-1)=15$, and the short form gives $-1+16=15$.
A: $-x+16$, or $16-x$.
:::

::: example Why the differences from the mean add to zero
Q: The mean of three values $a$, $b$, $c$ is $m$. What is $(a-m)+(b-m)+(c-m)$?
S: Collect: $a+b+c-3m$.
S: The mean is $m=(a+b+c)\div 3$, so $3m=a+b+c$.
S: Both parts are equal, so the difference is 0.
A: Always 0, for any three numbers. You saw this in [[1.23]]. Now you know why.
:::

::: example Two brackets with numbers in front
Q: Expand $(2x-1)(x+4)$.
S: $2x$ meets both terms: $2x^2+8x$.
S: $-1$ meets both terms: $-x-4$.
S: Together: $2x^2+8x-x-4$.
A: $2x^2+7x-4$.
:::

::: example A trick for your head
Q: Work out $52\times 48$ in your head. Use one of the three special cases.
S: Both numbers are 2 away from 50: $52=50+2$ and $48=50-2$.
S: So it is $(a+b)(a-b)$ with $a=50$ and $b=2$, and that is $a^2-b^2$.
S: $50^2-2^2=2500-4=2496$
A: $52\times 48=2{,}496$.
:::

%% expand((x+2)*(x+3)) == x**2+5*x+6
%% expand((x-4)*(x+1)) == x**2-3*x-4
%% expand((2*x-1)*(x+4)) == 2*x**2+7*x-4
%% expand((a-b)**2) == a**2-2*a*b+b**2
%% 2*(x+5)-3*(x-2) == 16-x
%% 3*(x+2)+4*(x-1) == 7*x+2
%% -3*(x-4) == -3*x+12
%% 6*x+9 == 3*(2*x+3)
%% 4*(3*y-5) == 12*y-20
%% x**2+4*x-3*x**2+x == -2*x**2+5*x

## In machine learning

::: note
Simplifying is not only about beauty. A computer may work out the same formula billions of times during training. If a formula needs half as many steps, this part of the work costs about half as much.
:::

## Practice

::: practice
Q: Simplify $6m+2m-3m$.
A: 5m := 6*m+2*m-3*m !expr !expanded
H: Work with the coefficients: 6, 2 and $-3$.
S: $6+2-3=5$, so the result is $5m$.

Q: Simplify $9-4k+3k-2$.
A: 7-k := 9-4*k+3*k-2 !expr !expanded
H: Collect the numbers, then the terms with $k$.
S: $9-2=7$ and $-4k+3k=-k$. Together $7-k$.

Q: Simplify $x^2+4x-3x^2+x$.
A: -2x^2+5x := x^2+4*x-3*x^2+x !expr !expanded
H: $x^2$ and $x$ are different kinds of terms.
S: $x^2-3x^2=-2x^2$ and $4x+x=5x$.

Q: Multiply $-2p$ by $7q$.
A: -14pq := (-2*p)*(7*q) !expr !expanded
H: Multiply the numbers and write the letters next to each other.
S: $-2\times 7=-14$, so the product is $-14pq$.

Q: Simplify $3(y+4)+2(y-1)$.
A: 5y+10 := 3*(y+4)+2*(y-1) !expr !expanded
H: Open both brackets first.
S: $3y+12+2y-2=5y+10$

Q: Factor out the largest number you can: $8t+12$. Which bracket stays?
A: $8t+12=4($ ___ $)$ || 2t+3 := (8*t+12)/4 !expr
H: Divide both terms by 4.
S: $8t\div 4=2t$ and $12\div 4=3$, so $8t+12=4(2t+3)$.

Q: Expand $(x+4)(x+5)$.
A: x^2+9x+20 := (x+4)*(x+5) !expr !expanded
H: There are four products. Two of them are like terms.
S: $x^2+5x+4x+20=x^2+9x+20$

Q: Expand $(x-3)^2$.
A: x^2-6x+9 := (x-3)^2 !expr !expanded
H: It means $(x-3)(x-3)$.
S: $x^2-3x-3x+9=x^2-6x+9$

Q: Expand $(y+7)(y-7)$.
A: y^2-49 := (y+7)*(y-7) !expr !expanded
H: What happens to the two middle terms?
S: $y^2-7y+7y-49=y^2-49$
:::

## Common mistakes

::: mistakes
$(x+3)^2=x^2+9$ => $(x+3)^2=x^2+6x+9$. Don't forget the two middle pieces.
$x+x=x^2$ => $x+x=2x$, and $x\times x=x^2$.
$2(x+3)=2x+3$ => The 2 multiplies both terms: $2(x+3)=2x+6$.
$-3(x-4)=-3x-12$ => $-3\times(-4)$ is positive: $-3x+12$.
:::

## On your own

::: own
Q: The sum of two numbers is 10, and their product is 21. What is the sum of their squares? You don't need to find the numbers.
A: 58 := 10^2-2*21
S: $(a+b)^2=a^2+2ab+b^2$, so $a^2+b^2=(a+b)^2-2ab$.
S: Put in what you know: $10^2-2\times 21=100-42=58$.
S: Check: the numbers are 3 and 7, and $9+49=58$.
:::

## Explain it yourself

::: tell
Q: Your friend says that $(x+3)^2$ is the same as $x^2+9$. Explain with a picture or with a number why this is wrong.
S: Draw a square with the side $x+3$. It has four pieces: $x^2$, 9, and two rectangles with the area $3x$.
S: Your friend forgot the two rectangles. The right answer is $x^2+6x+9$.
S: With $x=1$: $(1+3)^2=16$, but $1^2+9=10$.
:::
