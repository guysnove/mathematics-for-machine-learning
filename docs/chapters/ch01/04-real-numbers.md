---
title: Fractions, Endless Decimals and Real Numbers
idea: Between the integers there are endlessly many more numbers, and together they fill the whole line.
needs: ["1.3"]
terms:
  fraction: "A number written as one number over another, such as 3/4. It is also a division: 3 ÷ 4."
  numerator: "The top number of a fraction. It says how many parts you have."
  denominator: "The bottom number of a fraction. It says into how many equal parts the whole is cut."
  rational number: "A number you can write as one integer divided by another integer that is not 0."
  irrational number: "A number on the line that you can’t write as a fraction of integers, such as √2 or π."
  real numbers: "All the numbers on the number line, rational and irrational."
---
Three friends share one pizza equally. How much does each friend get? Not 0 pizzas, and not 1 pizza. The answer lies between the integers. We need new numbers.

## Numbers between the integers

Each friend gets one of three equal parts: $\frac{1}{3}$. This is a **fraction**. The bottom number, the **denominator**, says how many equal parts there are. The top number, the **numerator**, says how many of them you have.

A fraction is also a division:

$$\frac{3}{4}=3\div 4=0.75$$

Numbers with a point, such as 0.75, get their own lesson: [[1.12]]. For now, think of money. 0.75 dollars are 75 cents.

The denominator can never be 0. You can share a pizza between 3 friends, or 2, or 1. Sharing it between 0 friends makes no sense. So dividing by 0 has no answer.

## Rational numbers

A **rational number** is a number that you can write as one integer over another integer that is not 0. The word comes from "ratio". Many numbers are rational:

- $\frac{1}{2}$ and $-\frac{2}{3}$, of course
- $5$, because $5=\frac{5}{1}$
- $0.75$, because $0.75=\frac{3}{4}$

Written as a decimal number, a rational number does one of two things. It ends, like $\frac{1}{4}=0.25$. Or, from some place on, the same group of digits repeats forever, like $\frac{1}{3}=0.333\dots$ and $\frac{2}{11}=0.1818\dots$

## Numbers that are not fractions

Draw a square with sides of length 1. How long is the line from corner to corner? It is a number that gives 2 when you multiply it by itself. We call it the square root of 2 and write $\sqrt{2}$. ([[1.20]] is about square roots.)

Its decimal starts $1.41421356\dots$ It never ends, and it never falls into a pattern that repeats. Long ago, people proved that no fraction of two integers is equal to it. A number like this is an **irrational number**. Another famous one is $\pi$, which starts $3.14159\dots$ It tells you how far a circle of width 1 rolls in one full turn.

::: sim zoom
Zoom in on a number
Choose a number and zoom in, ten times each step. Does the point ever sit exactly on a mark? Compare 1/4, 1/3 and √2.
:::

## No gaps

Between any two numbers there is another one. Between 0 and 1 you find $\frac{1}{2}$. Between 0 and $\frac{1}{2}$ you find $\frac{1}{4}$. You can do this forever.

The easy way to find a number between two numbers is to go halfway. Between 0.5 and 0.6:

$$(0.5+0.6)\div 2=0.55$$

All rational and irrational numbers together are the **real numbers**. Every point on the number line is a real number.

::: rule Families of numbers
Every natural number is a whole number. Every whole number is an integer. Every integer is a rational number. Every rational number is a real number. The irrational numbers are the real numbers that are left.
:::

::: note Where this leads
A computer stores most numbers with a limited number of digits. It can't store $\sqrt{2}$ exactly, only something very close. This is good enough for machine learning, but it explains small surprises, such as a result of 0.30000000000000004 where you expected 0.3.
:::

::: example Which family?
Q: Are 0.6, $-4$ and $\pi$ rational or irrational?
S: $0.6=\frac{6}{10}$, an integer over an integer. Rational.
S: $-4=\frac{-4}{1}$. Rational.
S: The digits of $\pi$ never end and never repeat. Irrational.
A: Rational, rational, irrational.
:::

::: example Find the place on the line
Q: Order $-1.5$, $\sqrt{2}$, $\frac{3}{4}$ and $\pi$ from small to large.
S: $-1.5$ is the only negative number, so it comes first.
S: $\frac{3}{4}=0.75$. Then $\sqrt{2}\approx 1.41$ and $\pi\approx 3.14$.
A: $-1.5$, $\frac{3}{4}$, $\sqrt{2}$, $\pi$.
:::

## Practice

::: practice
Q: In $\frac{5}{8}$, which number is the denominator?
A: 8 := 5/(5/8)
H: The denominator is the bottom number.
S: The bottom number, 8, says that the whole is cut into 8 equal parts.
W: 5 :: 5 is the numerator. It says how many parts you have.

Q: Write $\frac{1}{5}$ as a decimal number.
A: 0.2 := 1/5 !decimal
H: Work out 1 divided by 5. Or think of one dollar shared between 5 people.
S: One dollar is 100 cents. Shared between 5 people, each one gets 20 cents.
S: 20 cents are 0.20 dollars, so $\frac{1}{5}=0.2$.

Q: Find the number halfway between 0.2 and 0.3.
A: 0.25 := (2/10+3/10)/2
H: Add the two numbers and divide by 2.
S: Think of 20 cents and 30 cents. The gap is 10 cents, so go 5 cents up from 20: 25 cents.
S: As a calculation: $(0.2+0.3)\div 2=0.5\div 2=0.25$

Q: Which of these numbers is irrational?
A: [ ] $0.333\dots$ :: The digit 3 repeats forever, so this is a fraction: one third.
A: [ ] $-7$ :: Every integer is rational. Write it over 1.
A: [x] $\pi$ :: Yes. The digits never end and never repeat.
A: [ ] $\frac{22}{7}$ :: This is a fraction, so it is rational. It is only close to $\pi$.
S: Three of the numbers can be written as a fraction of integers. $\pi$ can't.

Q: For $\sqrt{2}$, a calculator shows 1.41421356. Does this prove that $\sqrt{2}$ is rational?
A: [ ] Yes, because the number ends. :: The number on the calculator ends. The real $\sqrt{2}$ does not.
A: [x] No, the calculator shows only the first digits. :: Yes. The small window has no room for more digits.
A: [ ] No, because the calculator is broken. :: It works well. It just can't show digits that never end.
S: A calculator has room for only a few digits. It leaves out the rest, so it can't tell you whether a decimal ends.

Q: A wheel has 8 equal parts, and 1 part is red. What fraction of the wheel is red?
A: 1/8 := 1/8 !simplest
H: How many equal parts are there, and how many are red?
S: 1 of 8 equal parts is red: $\frac{1}{8}$.
:::

## Common mistakes

::: mistakes
Writing $\frac{5}{0}$. => You can't divide by 0. This has no answer.
Thinking that every long decimal number is irrational. => If the digits repeat, it is rational: $\frac{1}{3}=0.333\dots$
:::
