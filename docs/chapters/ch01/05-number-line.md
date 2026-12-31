---
title: The Number Line
idea: A picture of all numbers, where you can see order, distance and the middle.
needs: ["1.3", "1.4"]
terms:
  origin: "The point 0 on a number line."
  distance: "How far apart two numbers are. It is never negative."
  midpoint: "The number halfway between two numbers: add them and divide by 2."
  interval: "All the numbers between two ends."
---
A ruler, a thermometer and the signs along a highway have something in common. All of them put numbers on a line, with equal steps. This one idea is behind almost every graph you will ever see.

## Four parts

Every number line needs four things:

1. An **origin**: the place of 0.
2. A direction: an arrow shows where the numbers grow. Usually that is to the right.
3. A step: one fixed length. All steps have the same length.
4. Numbers on some of the marks.

One step can stand for 1, for 10, or for 100,000. You choose. But equal gaps must always stand for equal amounts.

## Distance and middle

The **distance** between two numbers says how far apart they are. It is never negative, and it does not say which way. Count the gaps between the two numbers, and multiply by what one gap stands for. If the marks are 0, 10, 20 and 30, then three gaps are a distance of 30.

The **midpoint** is the number exactly halfway between two numbers.

::: sim distance
How far apart?
Drag the two points, or use the sliders. First put both on the same side of 0. Then put them on different sides. How do you find the distance each time?
:::

On the same side of 0, take one from the other: from 3 to 8 is $8-3=5$. Left of 0 it works the same way: $-3$ and $-8$ are also $8-3=5$ apart. On different sides, go through 0 and add the two parts: from $-4$ to 6 is $4+6=10$.

::: rule Halfway
Call the two ends $a$ and $b$. The midpoint is $(a+b)\div 2$.
:::

::: why adding and halving gives the middle
Let $a$ be the smaller number. To reach the middle, start at $a$ and go half of the distance to the right. The distance to $b$ is $b-a$. So the middle is $a$, plus half of $b$, minus half of $a$. Half of $a$ is left, plus half of $b$. That is the same as half of $a+b$. With numbers: between 4 and 10 you go $4+3=7$, and $(4+10)\div 2=7$ gives the same. (If you start with the larger number, you walk to the left and arrive at the same place. So in the rule $(a+b)\div 2$ the order does not matter.)
:::

For $-4$ and 6, the midpoint is $(-4+6)\div 2=1$. Check: 1 is 5 steps from each end. You can also walk: the distance is 10, so go half of it, 5 steps, from $-4$ to the right. You arrive at 1.

## Pieces of the line

Often we need all the numbers between two ends, for example all ages from 20 up to 30. Such a piece is an **interval**.

Does an end belong to the piece? A filled dot says yes. An empty circle says no.

::: fig interval {"a":20,"b":30,"lo":10,"hi":40,"step":5}
All ages from 20 up to, but not including, 30. A person who is exactly 20 belongs to this group. A person who is exactly 30 belongs to the next group.
:::

## Worked examples

::: example Read a scale
Q: The marks on a line say 0, 10, 20, 30, 40, 50. A point lies halfway between 30 and 40. Which number is it?
S: Each step stands for 10.
S: Halfway: $(30+40)\div 2=70\div 2=35$.
A: 35.
:::

::: example Distance and midpoint
Q: Find the distance and the midpoint of $-3$ and 7.
S: The numbers are on different sides of 0, so add the parts: $3+7=10$.
S: Midpoint: $(-3+7)\div 2=4\div 2=2$.
S: Check: from $-3$ to 2 is 5, and from 2 to 7 is 5.
A: The distance is 10 and the midpoint is 2.
:::

::: example From the middle to the other end
Q: The midpoint of two numbers is 3. One of the numbers is $-8$. What is the other one?
S: From $-8$ to the middle 3 is a distance of $8+3=11$.
S: The other number is just as far away on the other side: $3+11=14$.
S: Check with the rule: $(-8+14)\div 2=6\div 2=3$.
A: 14.
:::

## In machine learning

::: note
A model that guesses the price of a house also makes mistakes. How large is a mistake? It is the distance between the guess and the real price. For such a model, "learning" means making that distance small.
:::

## Practice

::: practice
Q: What is the distance between $-5$ and 3?
A: 8 := Abs(-5-3)
H: Go from $-5$ to 0 first. Then from 0 to 3.
S: $5+3=8$
W: 2 :: You took 3 from 5. The numbers are on different sides of 0, so add the two parts.
W: -8 :: A distance is never negative.

Q: What is the distance between 12 and 5?
A: 7 := Abs(12-5)
H: Both numbers are on the same side of 0.
S: $12-5=7$

Q: Which number is halfway between 4 and 10?
A: 7 := (4+10)/2
H: Add them and divide by 2.
S: $(4+10)\div 2=14\div 2=7$
W: 14 :: You added the numbers. Now divide by 2.
W: 3 :: That is half of the distance. Start at 4 and go 3 steps.

Q: Which number is halfway between $-6$ and 2?
A: -2 := (-6+2)/2
H: $-6+2=-4$. What is half of that?
S: $(-6+2)\div 2=-4\div 2=-2$

Q: A line has equal gaps between its marks. The marks say 0, 1, 2, 5, 10. What is wrong?
A: [ ] The line needs negative numbers. :: A number line may show only the part you need.
A: [x] Equal gaps stand for different amounts. :: Yes. The steps are 1, 1, 3 and 5, but the gaps look the same.
A: [ ] The numbers must go up by 1. :: Steps of 10 or 100 are fine, if every step is the same.
S: The steps between the marks are 1, 1, 3 and 5. Equal gaps must stand for equal amounts, so this line misleads the reader.

Q: An interval goes from 1, with an empty circle, to 4, with a filled dot. Which number belongs to it?
A: [ ] 1 :: The circle at 1 is empty, so 1 does not belong.
A: [x] 4 :: Yes. The dot at 4 is filled, so 4 belongs.
A: [ ] 5 :: 5 lies outside, to the right of 4.
S: The interval has all numbers greater than 1, up to 4, and 4 itself.
:::

## Common mistakes

::: mistakes
Counting marks without reading the numbers. => If one step stands for 10, three marks to the right of 0 is 30.
Giving a negative distance. => Distance is never negative. From 8 to 3 is 5, and from 3 to 8 is 5.
:::

## On your own

::: own
Q: On a number line, only two marks have a number: $-10$ and 30. Between them are three more marks without a number. All gaps are equal. How much does one gap stand for? Which number belongs to the mark that is one gap to the left of $-10$?
A: one gap || 10 := (30+10)/4
A: the mark on the left || -20 := -10-10
S: From $-10$ to 0 are 10 steps, and from 0 to 30 are 30 more. The distance is 40.
S: Three marks between the two ends make 4 gaps, not 3. Four equal gaps make 40, so one gap is 10. Check: $-10$, 0, 10, 20, 30.
S: One gap to the left of $-10$ is $-10-10=-20$.
:::

## Explain it yourself

::: tell
Q: The distance between $-3$ and 6 is 9, and the distance between 3 and 6 is 3. Explain to a friend why you add in the first case and subtract in the second case.
S: A distance counts the steps from one number to the other.
S: $-3$ and 6 are on different sides of 0. You go 3 steps to 0 and then 6 more, so you add.
S: 3 and 6 are on the same side. The steps from 0 to 3 don't belong to the way, so you take them off.
:::
