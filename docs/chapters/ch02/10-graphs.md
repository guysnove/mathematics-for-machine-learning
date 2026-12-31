---
title: Graphs of Functions
idea: A graph shows every input and output at once, and the slope says how fast the output changes.
needs: ["2.9", "1.5"]
terms:
  coordinates: "The two numbers of a point, such as (3, 2): first across, then up."
  slope: "How much a line goes up for each step to the right."
  intercept: "The place where a graph crosses an axis."
  parabola: "The U-shaped graph of a function such as x²."
---
A table with 50 rows of numbers tells you little at first sight. Draw the same numbers as points, and you see at once: it goes up, then it falls. Our eyes are very good at shapes. A graph turns a function into a shape.

## Two number lines

Put one number line flat and another one upright, so that they cross at 0. The flat one is the $x$-axis. The upright one is the $y$-axis.

Every point has two **coordinates**. The point $(3,2)$ is 3 to the right and 2 up. The point $(-2,1)$ is 2 to the left and 1 up. The first number is always for across.

To draw a function, use the input for across and the output for up. For $y=2x+1$, the inputs 0, 1 and 2 give the points $(0,1)$, $(1,3)$ and $(2,5)$. They lie on a straight line.

## How steep is a line?

::: sim slope
Drag two points
The blue part goes across. The pink part goes up. Make a line that falls. Then make a flat line. What is the slope each time?
:::

The **slope** says how much the line goes up for each step to the right.

::: rule Slope
The slope of the line through two different points $(x_1,y_1)$ and $(x_2,y_2)$ is

$$m=\frac{y_2-y_1}{x_2-x_1}$$
:::

From $(1,3)$ to $(4,9)$ we go 6 up and 3 across, so the slope is $\frac{9-3}{4-1}=2$. A negative slope means that the line falls. The slope 0 means that it is flat. If both points have the same $x$, the line goes straight up. Then you would divide by 0, so such a line has no slope.

In $y=mx+b$ you can read both: $m$ is the slope, and $b$ is the height where the line meets the $y$-axis. Such a point on an axis is an **intercept**. To find where a graph crosses the $x$-axis, set $y=0$.

::: why why any two points give the same slope
On the line $y=mx+b$ take two points, at $x_1$ and at $x_2$. The heights are $mx_1+b$ and $mx_2+b$. Subtract them, and the $b$ cancels:

$$y_2-y_1=mx_2-mx_1=m(x_2-x_1)$$

Divide by $x_2-x_1$, and $m$ is left. So it does not matter which two points you take. The slope is always the number in front of $x$.
:::

::: ask
Q: What is the slope of the line through $(-1,4)$ and $(3,-4)$?
A: -2 := (-4-4)/(3-(-1))
H: Up: from 4 to $-4$. Across: from $-1$ to 3.
S: $\frac{-4-4}{3-(-1)}=\frac{-8}{4}=-2$
W: 2 :: The size is right, but this line falls.
W: -1/2 :: You divided across by up. It is up divided by across.
:::

## Curves

The graph of $y=x^2$ is a **parabola**, a U-shape. Its lowest point is $(0,0)$.

::: sim shift
Move the curve
The dashed curve is x². Move h, k and a. Which one moves the curve to the side? What does a negative a do?
:::

Look closely at the minus sign. $(x-2)^2$ moves the curve 2 to the **right**, because now $x$ must be 2 to give 0.

## Read a graph backwards

To find $f(2)$, go to 2 on the $x$-axis and look up. To solve $f(x)=5$, go to 5 on the $y$-axis and look across. So the solutions of $x^2-4=0$ are the places where the graph of $x^2-4$ crosses the $x$-axis: $-2$ and 2.

## Worked examples

::: example Find the line
Q: Find the line through $(1,-2)$ and $(4,7)$.
S: Slope: $\frac{7-(-2)}{4-1}=\frac{9}{3}=3$. So $y=3x+b$.
S: Put in the first point: $-2=3\times 1+b$, so $b=-5$.
S: Check the second one: $3\times 4-5=7$.
A: $y=3x-5$.
:::

::: example Both intercepts
Q: Where does $y=2x-6$ cross the two axes?
S: $y$-axis: set $x=0$. Then $y=-6$.
S: $x$-axis: set $y=0$. Then $2x=6$ and $x=3$.
A: At $(0,-6)$ and $(3,0)$.
:::

::: example Two lines and a triangle
Q: The line $y=2x+4$ and the two axes make a triangle. What is its area? Where does this line meet the line $y=-x+7$?
S: $y$-axis: $x=0$ gives $y=4$. $x$-axis: $2x+4=0$ gives $x=-2$.
S: The triangle has the sides 2 and 4 at a right angle. It is half of a rectangle: $2\times 4\div 2=4$.
S: At the meeting point both heights are equal: $2x+4=-x+7$, so $3x=3$ and $x=1$.
S: The height there is $2\times 1+4=6$. Check: $-1+7=6$.
A: The area is 4, and the lines meet at $(1,6)$.
:::

%% (7-(-2))/(4-1) == 3
%% 3*1-5 == -2
%% 3*4-5 == 7
%% solve(2*x-6,x) == [3]
%% solve(x**2-4,x) == [-2,2]

## In machine learning

::: note
The slope is the most important idea on the way to machine learning. It answers the question "if I increase this number a little, what happens to the result?" Many models, such as neural networks, learn by asking this question for every one of their numbers.
:::

## Practice

::: practice
Q: Look at $y=-4x+7$.
A: Slope || -4 := -4
A: Height at $x=0$ || 7 := -4*0+7
H: Compare it with $y=mx+b$.
S: The number in front of $x$ is the slope, $-4$. The other number is the height at $x=0$, 7.

Q: What is the slope of the line through $(2,1)$ and $(6,9)$?
A: 2 := (9-1)/(6-2)
H: Up divided by across.
S: $\frac{9-1}{6-2}=\frac{8}{4}=2$

Q: At which $x$ does $y=3x-12$ cross the $x$-axis?
A: 4 := 12/3
H: On the $x$-axis, $y$ is 0.
S: $3x-12=0$, so $x=4$.
W: -12 :: This is the height at $x=0$.

Q: Write the equation of the line with slope 3 and height 2 at $x=0$.
A: $y=$ || 3x+2 := 3*x+2 !expr
H: $y=mx+b$
S: $m=3$ and $b=2$, so $y=3x+2$.

Q: How does the graph of $(x+2)^2$ differ from the graph of $x^2$?
A: [ ] It is 2 higher. :: That would be $x^2+2$.
A: [x] It is 2 further to the left. :: Yes. The lowest point is where $x+2=0$, at $-2$.
A: [ ] It is 2 further to the right. :: That would be $(x-2)^2$.
S: The lowest point is where the bracket is 0: $x=-2$.

Q: The price of a taxi ride is a line with the slope 2. The input is the distance in kilometers. What does the 2 mean?
A: [ ] The ride costs 2 dollars at the start. :: The price at the start is the height at 0 kilometers.
A: [x] Every kilometer costs 2 dollars more. :: Yes. The slope is the change for each step to the right.
A: [ ] You can drive 2 kilometers. :: The slope says nothing about how far you go.
S: The slope is the change of the output when the input grows by 1. Here that is 2 dollars for each kilometer.
:::

## Common mistakes

::: mistakes
Slope is across divided by up. => It is up divided by across: $\frac{y_2-y_1}{x_2-x_1}$.
Using the points in different orders above and below, as in $\frac{9-3}{1-4}$. => Start with the same point: $\frac{9-3}{4-1}=2$.
$(x-2)^2$ moves the curve to the left. => It moves 2 to the right.
:::

## On your own

::: own
Q: A candle is 20 centimeters long. After 2 hours it is 17 centimeters long. The length falls along a straight line. What is the slope, in centimeters for each hour? After how many hours is the candle burned down? Give the exact number of hours as a fraction.
A: slope || -1.5 := (17-20)/(2-0)
A: hours || 40/3 := 20/1.5 !fraction
S: The points are $(0,20)$ and $(2,17)$. Slope: $\frac{17-20}{2-0}=-1.5$.
S: The length after $t$ hours is $20-1.5t$. It is 0 when $1.5t=20$.
S: $t=20\div 1.5\approx 13.3$ hours, exactly $\frac{40}{3}$.
:::

## Explain it yourself

::: tell
Q: Why does the graph of $(x-2)^2$ lie further right than the graph of $x^2$, and not further left? Explain it to a friend.
S: The curve $x^2$ has its lowest point where the input of the square is 0.
S: For $(x-2)^2$ the part in the brackets is 0 when $x=2$. So the lowest point is now at 2.
S: Every point has to wait until $x$ is 2 larger. So the whole curve moves 2 to the right.
:::
