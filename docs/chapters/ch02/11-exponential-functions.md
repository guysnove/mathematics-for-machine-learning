---
title: Exponential Functions
idea: Adding the same amount makes a line. Multiplying by the same factor makes an explosion, or a slow fade.
needs: ["2.10", "1.19", "1.16"]
terms:
  exponential function: "A function of the form a · bˣ, with the variable in the exponent."
  growth factor: "The number you multiply by in each step. For 5% growth it is 1.05."
  half-life: "The time after which half of something is left."
---
Someone offers you a job for a month. You can have 100 dollars every day. Or you get 1 cent on the first day, 2 cents on the second, 4 cents on the third, and so on, always double. Which one do you take? After ten days the second offer still looks silly. On day 30, it pays more than 5 million dollars for that day alone.

## Adding or multiplying

- 1, 4, 7, 10: each step adds 3. This is a straight line.
- 1, 3, 9, 27: each step multiplies by 3. This is exponential growth.

An **exponential function** has the variable in the exponent:

$$f(x)=a\cdot b^x$$

(The dot means times.) The number $a$ is the value at the start, because $b^0=1$. The number $b$ is the **growth factor**. Here $a$ and $b$ are positive. If $b$ is greater than 1, the function grows. If $b$ lies between 0 and 1, it shrinks. If $b$ is 1, nothing changes.

Remember the order: powers first. So $5\cdot 2^3=5\cdot 8=40$, not $10^3$.

::: sim growth
The race
Blue adds the same amount in each step. Yellow multiplies. Move the step slider to the right. Who wins at the start? Who wins at the end? Then try a negative percentage.
:::

## Percent means a factor

::: rule From percent to the factor
Growth of 5% in each step: multiply by $1+0.05=1.05$.

Loss of 20% in each step: multiply by $1-0.20=0.8$.
:::

::: why why percent becomes a factor
Take any amount $A$. After a growth of 5% you have the old amount and 5% of it: $A+0.05A$. Take out the $A$, as in [[2.3]]: $(1+0.05)A=1.05A$. So one step is always one multiplication, and it does not matter how large $A$ is. For a loss of 20% it is $A-0.2A=0.8A$.

The next step multiplies again. 1,000 dollars with 5% interest a year become $1000\cdot 1.05^t$ dollars after $t$ years. After 2 years: $1000\times 1.05^2=1102.5$. After 10 years: about 1,628.89.
:::

A medicine may have a **half-life** of 6 hours. This means that after every 6 hours, half of it is left: 200, 100, 50, 25 milligrams. It never becomes exactly 0. The graph comes closer and closer to 0, but it does not touch it.

::: ask
Q: 500 dollars grow by 10% a year. How much is it after 2 years?
A: 605 := 500*1.1^2 !udollars
H: The factor is 1.1, and you use it two times.
S: $500\times 1.1^2=500\times 1.21=605$
W: 600 :: You added 50 dollars two times. In the second year, the first 50 dollars grow too.
:::

## Worked examples

::: example Find the rule
Q: A table shows the values 2, 6, 18, 54 for $x=0,1,2,3$. Which exponential function fits?
S: Divide neighbors: $6\div 2=3$, $18\div 6=3$, $54\div 18=3$. The factor is always 3.
S: The value at the start is 2.
A: $f(x)=2\cdot 3^x$.
:::

::: example Will there be a six?
Q: You roll a die 10 times. What is the chance of at least one 6?
S: The chance of no 6 in one roll is $\frac{5}{6}$.
S: Ten times no 6: $\left(\frac{5}{6}\right)^{10}\approx 0.16$.
S: At least one: $1-0.16=0.84$.
A: About 84%.
:::

::: example How old is it?
Q: A material loses 10% of its strength every year. In which year does it fall below half of its first strength?
S: Every year 90% is left, so after $t$ years the strength is $0.9^t$ of the first value.
S: Try some years: $0.9^2=0.81$, and $0.9^4=0.81^2=0.6561$.
S: $0.9^6=0.6561\times 0.81\approx 0.531$. This is still more than a half.
S: $0.9^7\approx 0.531\times 0.9\approx 0.478$. This is less than a half.
A: During the 7th year. (Not after 5 years. Each year the 10% are taken from a smaller amount.)
:::

%% 2**29/100 == 5368709.12
%% 1000*1.05**10 ~ 1628.89
%% (5/6)**10 ~ 0.16
%% 0.9**100 ~ 0.00003
%% 5000*1.04**3 ~ 5624
%% 18000*0.85**2 == 13005

## In machine learning

::: note
When a deep network learns, a signal travels back through its layers and says what must change. If every layer makes this signal a little smaller, say times 0.9, then after 100 layers almost nothing is left: $0.9^{100}\approx 0.00003$. This is called the vanishing gradient problem, and it held deep learning back for years.
:::

## Practice

::: practice
Q: What is $4\cdot 3^2$?
A: 36 := 4*3^2
H: Powers come first.
S: $4\cdot 9=36$
W: 144 :: You multiplied first. The power belongs only to the 3.

Q: Which factor belongs to a growth of 8% in each step?
A: 1.08 := 1+8/100
H: You keep 100% and add 8%.
S: $1+0.08=1.08$
W: 0.08 :: With this factor, almost everything would be lost.

Q: Which factor belongs to a loss of 30% in each step?
A: 0.7 := 1-30/100
H: How much is left?
S: $1-0.3=0.7$
W: 0.3 :: This is the part that is lost. You need the part that is left.

Q: Let $f(x)=100\cdot\left(\frac{1}{2}\right)^x$. Find $f(3)$.
A: 12.5 := 100*(1/2)^3
H: Take a half three times.
S: $100\div 8=12.5$

Q: A car costs 18,000 dollars and loses 15% of its value each year. What is it worth after 2 years?
A: 13005 := 18000*0.85^2 !udollars
H: The factor is 0.85.
S: $18{,}000\times 0.85^2=18{,}000\times 0.7225=13{,}005$
W: 12600 :: You took away 30% of the first price. In the second year the 15% belong to the smaller value.

Q: Can $a\cdot b^x$ be negative when $a$ and $b$ are positive?
A: [ ] Yes, for negative $x$ :: A negative exponent means 1 divided by a power, and that is still positive.
A: [ ] Yes, if $b$ is less than 1 :: Then it shrinks towards 0, but it stays above 0.
A: [x] No, it is always positive :: Yes. You only multiply and divide positive numbers.
S: Multiplying and dividing positive numbers always gives a positive number. So the graph stays above 0.
:::

## Common mistakes

::: mistakes
$5\cdot 2^3=10^3$ => Powers first: $5\cdot 2^3=40$.
Growth of 5% has the factor 0.05. => The factor is 1.05.
A loss of 20% has the factor 0.2. => The factor is 0.8.
:::

## On your own

::: own
Q: A plant on a lake doubles its area every day. It covers the lake completely on day 30. On which day did it cover only a quarter of the lake?
A: 28 := 30-2 !uday
S: One day before day 30 it covered a half, because it doubles every day.
S: One more day back it covered a half of this half, a quarter. That was day 28.
S: So for four weeks nobody would have been worried.
:::

## Explain it yourself

::: tell
Q: Explain to a friend the difference between "it grows by 100 each year" and "it grows by 10% each year". Which one wins in the long run?
S: "By 100" adds the same amount every year. This is a straight line.
S: "By 10%" multiplies by 1.1 every year. The amount that is added gets larger and larger, because 10% of more is more.
S: In the long run the growth by 10% always wins, even if it starts far behind.
:::
