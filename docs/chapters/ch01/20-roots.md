---
title: Roots
idea: A root undoes a power. The square root of 49 is 7, because 7 squared is 49.
needs: ["1.4", "1.19"]
terms:
  square root: "The number, not negative, that gives you the original number when you square it."
  cube root: "The number whose third power is the original number."
---
A square garden has an area of 49 square meters. How long is each side? You need a number that gives 49 when you multiply it by itself. That is 7.

## Undo the square

The **square root** of 49 is 7:

$$\sqrt{49}=7\quad\text{because}\quad 7^2=49$$

It helps to know the first squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.

Both 7 and $-7$ give 49 when you square them. The sign $\sqrt{49}$ always means the one that is not negative, so 7.

A negative number has no real square root. No real number gives $-9$ when you square it, because a square is never negative.

## Between the squares

What about $\sqrt{50}$? Since $49<50<64$, it lies between 7 and 8, and close to 7.

::: sim side
Find the side of the square
The dashed yellow square has the area you want. Change the side until your blue square fits. Find the square root of 50, then of 2.
:::

You just did what a computer does: try, compare, make it better. The result is $\sqrt{50}\approx 7.07$.

## Rules

A root splits over multiplying: $\sqrt{4\times 9}=\sqrt{4}\times\sqrt{9}=2\times 3=6$.

It does not split over adding: $\sqrt{9+16}=\sqrt{25}=5$, but $\sqrt{9}+\sqrt{16}=3+4=7$.

::: rule Roots
$\sqrt{a\times b}=\sqrt{a}\times\sqrt{b}$ when $a$ and $b$ are not negative.

There is no such rule for $\sqrt{a+b}$. Add first, then take the root.
:::

::: why why roots split over times
Is $2\times 3$ really the root of $4\times 9$? Square it and see:

$$(2\times 3)^2=2\times 3\times 2\times 3=(2\times 2)\times(3\times 3)=4\times 9$$

You may change the order of the factors, so it always works. With adding it does not work, because $(3+4)^2=49$, but $9+16=25$. A square with the side $3+4$ is larger than the two small squares together.
:::

::: ask
Q: What is $\sqrt{25+144}$?
A: 13 := sqrt(25+144)
H: Add under the root first.
S: $\sqrt{25+144}=\sqrt{169}=13$
W: 17 :: You took two roots and added them. A root does not split over adding.
:::

## Other roots

The **cube root** undoes the third power: $\sqrt[3]{8}=2$, because $2^3=8$. A negative number does have a cube root: $\sqrt[3]{-8}=-2$, because $(-2)^3=-8$.

A root can also be written as a power. $9^{1/2}$ is another way to write $\sqrt{9}$, so $9^{1/2}=3$. It fits the rules: $9^{1/2}\times 9^{1/2}=9^1$.

## Worked examples

::: example A longer calculation
Q: Work out $3\sqrt{64}-\sqrt{81}$.
S: $\sqrt{64}=8$ and $\sqrt{81}=9$.
S: $3\times 8-9=24-9=15$
A: 15.
:::

::: example One digit after the point
Q: Find $\sqrt{90}$ with one digit after the point, without the root key.
S: $9^2=81$ and $10^2=100$, so it is between 9 and 10.
S: $9.4^2=88.36$ and $9.5^2=90.25$.
S: So it is between 9.4 and 9.5. To round, test the middle: $9.45^2=89.3025$. This is less than 90, so $\sqrt{90}$ is more than 9.45.
A: About 9.5.
:::

::: example Make the root simpler
Q: Write $\sqrt{72}$ with a smaller number under the root. Then use $\sqrt{2}\approx 1.414$ to find its value.
S: Look for a square number that divides 72: $72=36\times 2$.
S: $\sqrt{72}=\sqrt{36}\times\sqrt{2}=6\sqrt{2}$
S: $6\times 1.414=8.484$. Check: $8^2=64$ and $9^2=81$, so a value between 8 and 9 fits.
A: $\sqrt{72}=6\sqrt{2}$, about 8.48.
:::

## In machine learning

::: note
Spread in data is measured in two steps. First you square, and then you take the root at the end to get back to the normal units. If heights are in centimeters, the squares are in square centimeters, and the root brings you back to centimeters. You will do this in [[1.23]].
:::

## Practice

::: practice
Q: $\sqrt{169}$
A: 13 := sqrt(169)
H: Try 12, 13 and 14.
S: $13\times 13=169$

Q: $\sqrt{\frac{9}{25}}$, as a fraction.
A: 3/5 := sqrt(9/25) !simplest
H: Take the root of the top and of the bottom.
S: $\frac{3}{5}\times\frac{3}{5}=\frac{9}{25}$, so the root is $\frac{3}{5}$.

Q: $\sqrt[3]{-1000}$
A: -10 := cbrt(-1000)
H: Which number, used three times, gives $-1000$?
S: $(-10)\times(-10)\times(-10)=-1000$

Q: Between which two whole numbers is $\sqrt{120}$? Type both, the smaller one first.
A: 10, 11 := [floor(sqrt(120)),ceiling(sqrt(120))] !list
H: Which squares are close to 120?
S: $100<120<121$, so $\sqrt{120}$ is between 10 and 11, very close to 11.

Q: $\sqrt{0.36}$
A: 0.6 := sqrt(0.36)
H: $6\times 6=36$. How many digits after the point do you need?
S: $0.6\times 0.6=0.36$
W: 0.06 :: Check: 0.06 times 0.06 is 0.0036.

Q: Which one is not a real number?
A: [ ] $-\sqrt{9}$ :: The minus sign is outside the root. This is negative three.
A: [x] $\sqrt{-9}$ :: Yes. No real number gives negative nine when you square it.
A: [ ] $\sqrt[3]{-27}$ :: This is negative three, because its third power is negative 27.
S: A square is never negative, so $\sqrt{-9}$ is not a real number.
:::

## Common mistakes

::: mistakes
$\sqrt{16}=8$ => $\sqrt{16}=4$, because $4\times 4=16$. A root is not a half.
$\sqrt{9+16}=3+4$ => Add first: $\sqrt{25}=5$.
:::

## On your own

::: own
Q: A square field has an area of 200 square meters. A path goes straight from one corner to the opposite corner. How long is the path, in meters? (In a square with side 1, this line is $\sqrt{2}$ long. You saw this in [[1.4]].)
A: 20 := sqrt(200)*sqrt(2)
S: The side is $\sqrt{200}$ meters.
S: In a larger square everything grows in the same way. So the path is $\sqrt{200}\times\sqrt{2}$.
S: $\sqrt{200\times 2}=\sqrt{400}=20$ meters.
:::

## Explain it yourself

::: tell
Q: A friend works out $\sqrt{36+64}$ as $6+8$ and gets 14. Show the mistake, and say what is right.
S: A root does not split over adding. Add first: $36+64=100$.
S: The right answer is 10, because $10^2=100$.
S: You can check it: $14^2=196$, and that is not 100.
:::
