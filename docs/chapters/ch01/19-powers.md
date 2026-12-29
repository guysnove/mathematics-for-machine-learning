---
title: Powers
idea: A power is a number multiplied by itself again and again, and it can grow or shrink very fast.
needs: ["1.11", "1.17"]
terms:
  base: "The number that is multiplied by itself. In 2⁵ the base is 2."
  exponent: "The small raised number. It says how many times you use the base."
  power: "A base with an exponent, such as 2⁵."
---
Fold a sheet of paper in half, and it has 2 layers. Fold it again: 4 layers. Again: 8. After 10 folds it would have 1,024 layers. This is what happens when you multiply by the same number again and again.

## A short way to write it

$$2^5=2\times 2\times 2\times 2\times 2=32$$

This is a **power**. The large number 2 is the **base**. The small number 5 is the **exponent**. It counts how many times you use the base.

Two powers have their own names. $3^2$ is "3 squared", the area of a square with side 3. $2^3$ is "2 cubed", the volume of a cube with side 2.

The exponent does not multiply the base. $3^4$ is $3\times 3\times 3\times 3=81$, not $3\times 4=12$.

::: sim power
Grow or shrink
Move the exponent from left to right. Then set the base to 0.5. When do the bars grow, and when do they shrink? What do they do at 1?
:::

## Exponent 0 and negative exponents

::: why follow the pattern
Go down one step at a time. Every step divides by 2:

| $2^3$ | $2^2$ | $2^1$ | $2^0$ | $2^{-1}$ | $2^{-2}$ |
|---|---|---|---|---|---|
| 8 | 4 | 2 | 1 | $\frac{1}{2}$ | $\frac{1}{4}$ |

So the pattern itself tells us what these powers must be.
:::

::: rule Zero and negative exponents
$a^0=1$ and $a^{-n}=\frac{1}{a^n}$, for every base $a$ that is not 0.
:::

A negative exponent does not make the number negative. It means 1 divided by the power: $10^{-2}=\frac{1}{10^2}=\frac{1}{100}=0.01$.

## A negative base

$(-3)^2=(-3)\times(-3)=9$. But without brackets, the power comes first and the minus sign later: $-3^2=-9$.

## Rules for the same base

- Multiply: add the exponents. $2^3\times 2^4=2^7$, because you use the 2 three times and then four more times.
- Divide: subtract the exponents. $2^5\div 2^2=2^3$.
- A power of a power: multiply the exponents. $(2^3)^2=2^6$.

These rules need the same base. For $2^3\times 3^2$ you must calculate: $8\times 9=72$.

::: ask
Q: Write $3^4\times 3^5$ as a single power of 3.
A: 3^9 := 3^4*3^5 !power
H: How many times do you use the 3 in all?
S: $3^4\times 3^5=3^9$, because $4+5=9$.
W: 3^20 :: You multiplied the exponents. When you multiply powers, add the exponents.
:::

## Worked examples

::: example Two powers
Q: Work out $4^3-3^2$.
S: $4^3=4\times 4\times 4=64$
S: $3^2=9$
S: $64-9=55$
A: 55.
:::

::: example Guessing on a test
Q: A test has 6 questions with "true" or "false". How many ways are there to fill it in? What is the chance that pure guessing gets everything right?
S: Every question has 2 possible answers, so there are $2^6=64$ ways.
S: Only one of them is all correct.
A: 64 ways, and a chance of $\frac{1}{64}$, which is about 1.6%.
:::

::: example Write it with one base
Q: Write $\frac{4^3\times 2^5}{8^2}$ as one power of 2.
S: 4 and 8 are powers of 2: $4=2^2$ and $8=2^3$.
S: $4^3=(2^2)^3=2^6$ and $8^2=(2^3)^2=2^6$.
S: On top: $2^6\times 2^5=2^{11}$. Divided by $2^6$: $2^{11-6}=2^5$.
S: Check with numbers: $64\times 32\div 64=32$.
A: $2^5$, which is 32.
:::

## In machine learning

::: note
Three yes-or-no questions give $2^3=8$ possible answers. Twenty questions give $2^{20}=1{,}048{,}576$. The number of possibilities explodes. This is why a model can't simply try everything. It needs a clever way to search, and Chapter 6 is about that way.
:::

## Practice

::: practice
Q: $3^5$
A: 243 := 3^5
H: 3, 9, 27, and so on.
S: $3\times 3\times 3\times 3\times 3=243$
W: 15 :: This is 3 times 5. The exponent counts how often you multiply.

Q: Two numbers that look alike:
A: $(-5)^2$ || 25 := (-5)^2
A: $-5^2$ || -25 := -(5^2)
H: In the second one, the power belongs only to the 5.
S: $(-5)\times(-5)=25$
S: $-5^2=-(5\times 5)=-25$

Q: Write $2^{-4}$ as a fraction.
A: 1/16 := 2^(-4) !simplest
H: $2^{-4}$ is 1 over something.
S: $2^{-4}=\frac{1}{2^4}=\frac{1}{16}$
W: -16 :: A negative exponent does not make the number negative. It means 1 divided by the power.
W: -8 :: You multiplied. A negative exponent means 1 over the power.

Q: $7^8\div 7^6$
A: 49 := 7^8/7^6
H: Subtract the exponents.
S: $7^8\div 7^6=7^2=49$

Q: $\left(\frac{2}{3}\right)^3$, as a fraction.
A: 8/27 := (2/3)^3 !simplest
H: The power is for the top and for the bottom.
S: $\frac{2\times 2\times 2}{3\times 3\times 3}=\frac{8}{27}$

Q: You roll a die three times. How many different results are possible, if the order counts?
A: 216 := 6^3
H: Every roll has 6 possibilities.
S: $6^3=6\times 6\times 6=216$
W: 18 :: You added. Every result of the first roll goes with every result of the second.
:::

## Common mistakes

::: mistakes
$3^4=12$ => $3^4=3\times 3\times 3\times 3=81$.
$-3^2=9$ => $-3^2=-9$, but $(-3)^2=9$.
$2^{-3}=-8$ => $2^{-3}=\frac{1}{2^3}=\frac{1}{8}$.
:::

## On your own

::: own
Q: Bacteria in a dish double every hour. After 10 hours the dish is full. After how many hours was it half full?
A: 9 := 10-1 !uhours
S: Go backwards. One hour before the end there was half as much, because each hour doubles the number.
S: So it was half full after 9 hours. (Not after 5 hours. Then it was filled only to $\frac{1}{2^5}=\frac{1}{32}$.)
:::

## Explain it yourself

::: tell
Q: Why is $5^0$ equal to 1 and not 0? Explain it with a pattern or with the rule for dividing.
S: In the pattern 125, 25, 5, each step divides by 5. The next step gives 1, and its exponent is 0.
S: Or: $5^3\div 5^3$ is 1, because a number divided by itself is 1. The rule says $5^{3-3}=5^0$.
S: The exponent 0 does not mean "nothing". It means that you start with 1 and don't multiply by 5 at all.
:::
