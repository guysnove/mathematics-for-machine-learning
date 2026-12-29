---
title: Variables and Constants
idea: A letter can hold the place of a number, so one rule covers every case.
needs: ["1.17"]
terms:
  variable: "A letter that stands for a number that can change or that you don't know yet."
  constant: "A number that does not change, such as 8 or π."
  substitute: "To put a number in the place of a letter."
  parameter: "A number that is fixed in one situation but can differ in another, such as the monthly fee of a phone plan."
  domain: "All the values that a variable is allowed to have."
---
A cinema ticket costs 8 dollars. Three tickets cost 24, five cost 40, ten cost 80. You could write a list for every group size, but it would never end. One short rule says it all: the price is 8 times the number of tickets.

## A letter keeps the place

Let $n$ stand for the number of tickets. Then the price is

$$8n$$

which is short for $8\times n$. In algebra we leave out the times sign, because it looks too much like the letter $x$.

A **variable** is a letter that stands for a number that can change. Think of a box with a label. The label stays, and the content changes. The 8 is a **constant**: it stays the same.

A few habits make formulas easy to read:

- Write the number first: $8n$, not $n8$.
- Write $x$ instead of $1x$.
- $ab$ means $a\times b$.
- Large and small letters are different variables: $X$ is not $x$.

## Put a number in

To **substitute** means to put a number in the place of a letter. For $n=5$, the rule $8n$ gives $8\times 5=40$.

::: sim subst
Put a number in
Choose an expression and move the slider. Look at the line below the machine. What happens to the brackets when the number is negative?
:::

::: rule Brackets for negative numbers
Put a negative number in brackets when you substitute it. For $x=-3$, the expression $x^2$ is $(-3)^2=9$.
:::

::: why why the brackets are needed
$x^2$ means "$x$ times $x$". The whole number that $x$ stands for is squared. If $x$ is $-3$, the minus sign is a part of this number, so it must be squared too: $(-3)\times(-3)=9$.

Without brackets you would write $-3^2$. By the order of operations, the power comes first and only the 3 is squared. You would get $-9$, and that is the answer to a different question.
:::

::: ask
Q: What is $5+3x$ for $x=-4$?
A: -7 := 5+3*(-4)
H: Write $5+3\times(-4)$. Multiply first.
S: $5+3\times(-4)=5-12=-7$
W: 17 :: You used 4 instead of $-4$.
W: -32 :: You added first. Multiplying comes before adding.
:::

## Three jobs for a letter

A letter can change freely, as in $8n$. It can also be one hidden number that you want to find: in $8n=56$, $n$ must be 7.

And it can be a **parameter**. A phone plan has a fixed fee $a$ and a price $b$ for each message, so $t$ messages cost $a+bt$. For one plan, $a$ and $b$ are fixed. Another plan has other values. The formula has the same form, but the parameters differ.

## Which values are allowed?

The number of tickets can be 0, 1, 2, 3 and so on. It can't be 2.5 or $-1$. The values that make sense are the **domain** of the variable. A temperature, on the other hand, can be 2.5 or $-1$.

## Many values, one letter

In data, one letter often stands for a whole list of values. Then a small number below the line says which value you mean: $x_1$ is the first value, $x_2$ is the second. The small 2 in $x_2$ is a name tag, not a power.

## Worked examples

::: example A taxi
Q: A taxi costs 3 dollars at the start and 2 dollars for each kilometer. Write a rule for $k$ kilometers. What do 7 kilometers cost?
S: Each kilometer costs 2, so $k$ kilometers cost $2k$. Add the start: $3+2k$.
S: Put in $k=7$: $3+2\times 7=3+14=17$.
A: The rule is $3+2k$, and 7 kilometers cost \$17.
:::

::: example A negative number
Q: What is $x^2-2x$ for $x=-3$?
S: With brackets: $(-3)^2-2\times(-3)$.
S: $(-3)^2=9$ and $-2\times(-3)=6$.
S: $9+6=15$
A: 15.
:::

::: example Two plans in one formula
Q: A phone plan costs $a+bt$ dollars for $t$ messages. For plan A, $a=10$ and $b=0.05$. For plan B, $a=4$ and $b=0.08$. What does each plan cost for 100 messages, and for 300 messages?
S: Plan A for 100 messages: $10+0.05\times 100=15$. Plan B: $4+0.08\times 100=12$.
S: Plan A for 300 messages: $10+0.05\times 300=25$. Plan B: $4+0.08\times 300=28$.
S: The formula is the same. The parameters decide which plan is cheaper, and it also depends on $t$.
A: 100 messages: 15 and 12 dollars. 300 messages: 25 and 28 dollars.
:::

%% 3+2*7 == 17
%% (-3)**2-2*(-3) == 15
%% (-2)**2+7 == 11

## In machine learning

::: note
"This model has 7 billion parameters." Now you know what that means. The formula of the model has 7 billion letters like $a$ and $b$, and training finds a number for each of them.
:::

## Practice

::: practice
Q: What is $6k$ for $k=9$?
A: 54 := 6*9
H: $6k$ means 6 times $k$.
S: $6\times 9=54$
W: 69 :: The 6 and the $k$ are multiplied, not written next to each other.

Q: What is $a^2+b$ for $a=-2$ and $b=7$?
A: 11 := (-2)^2+7
H: Write $(-2)^2$ with brackets.
S: $(-2)^2+7=4+7=11$
W: 3 :: $(-2)^2$ is positive.

Q: A T-shirt costs 12 dollars. Sending a package costs 5 dollars. Write the price for $t$ T-shirts in one package.
A: 12t+5 := 12*t+5 !expr
H: What depends on $t$, and what does not?
S: The shirts cost $12t$ dollars. The package costs 5 once. Together $12t+5$.
W: 17 :: This is the price for one shirt. Use the letter $t$ for the number of shirts.

Q: Which number is $n$ if $9n=72$?
A: 8 := 72/9
H: 9 times what is 72?
S: $72\div 9=8$

Q: Three values are $x_1=4$, $x_2=9$ and $x_3=5$. What is their mean?
A: 6 := (4+9+5)/3
H: Add the three values and divide by 3.
S: $(4+9+5)\div 3=18\div 3=6$

Q: $c$ is the number of children in a family. Which values are in its domain?
A: [x] 0, 1, 2, 3 and so on :: Yes. You count children, and there can be none.
A: [ ] All numbers from 0 up, such as 2.5 :: An average can be 2.5, but one family can't have 2.5 children.
A: [ ] All integers, also negative ones :: A family can't have $-1$ children.
S: Children are counted, so only whole numbers make sense, and 0 is possible.
:::

## Common mistakes

::: mistakes
For $x=-3$, $x^2$ is $-9$. => Use brackets: $(-3)^2=9$.
Reading $8n$ with $n=5$ as 85. => It means $8\times 5=40$.
:::

## On your own

::: own
Q: Squares are laid in a row with matches. One square needs 4 matches. Every further square shares one side with the square before, so it needs only 3 more. Write a rule for the number of matches for $n$ squares. How many matches do 20 squares need?
A: rule || 3n+1 := 4+3*(n-1) !expr
A: 20 squares || 61 := 3*20+1
S: The first match stands alone. Then every square adds 3 matches: $3n+1$.
S: Check with one square: $3\times 1+1=4$. With two: $3\times 2+1=7$.
S: For $n=20$: $3\times 20+1=61$.
:::

## Explain it yourself

::: tell
Q: What is the difference between a variable and a parameter? Use the taxi rule $3+2k$ in your explanation.
S: The variable $k$ changes from trip to trip. You put in the kilometers of today.
S: The numbers 3 and 2 stay fixed for this taxi company. They are the values of the parameters.
S: Another company has other parameters, but its rule has the same form, $a+bk$.
:::
