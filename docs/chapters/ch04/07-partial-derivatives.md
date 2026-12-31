---
title: Partial Derivatives and the Gradient
idea: With several inputs, ask for the slope in each direction. Together they point uphill.
needs: ["4.4", "3.6"]
terms:
  partial derivative: "The derivative for one variable, while all the others stand still."
  gradient: "The list of all partial derivatives. It points in the direction of the steepest way up."
  contour line: "A line on a map that joins places with the same height."
  least squares: "Choosing the line with the smallest sum of squared errors."
---
You stand on a hill in thick fog. You can't see the valley. But you can feel with your feet how steep the ground is to the east, and how steep it is to the north. With these two numbers you can find the steepest way down. That is all you need to get home.

## One direction at a time

The height of the hill depends on two numbers, $x$ (east) and $y$ (north): $f(x,y)$. The **partial derivative** for $x$ asks: how steep is it if I walk only east? So $y$ stands still, and you treat it like a constant. We write $\frac{\partial f}{\partial x}$, with a round d.

For $f(x,y)=x^2+3xy$:

- For $x$, think of $y$ as a fixed number: $\frac{\partial f}{\partial x}=2x+3y$.
- For $y$, think of $x$ as a fixed number: $\frac{\partial f}{\partial y}=3x$.

You need no new rules.

::: ask
Q: Let $f(x,y)=5x^2-3xy+y^4$. Find $\frac{\partial f}{\partial x}$.
A: 10x-3y := diff(5*x^2-3*x*y+y^4,x) !expr
H: Treat $y$ like a number, for example 7.
S: $5x^2$ gives $10x$, $-3xy$ gives $-3y$, and $y^4$ gives 0.
:::

## The gradient

Put both partial derivatives in a list. This is the **gradient**:

$$\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y}\right)$$

::: rule What the gradient tells you
The gradient points in the direction of the steepest way **up**. Its opposite, $-\nabla f$, points in the direction of the steepest way **down**. The next lesson, [[4.8]], shows why. Where the gradient is $(0,0)$, the ground is flat.
:::

::: sim hill
A map of a hill
The rings are contour lines: every point on a ring has the same height. Drag the yellow point. At which angle does the pink arrow cross the rings? Where does it disappear?
:::

A **contour line** joins places with the same height, as on a hiking map. Where the gradient is not $(0,0)$, it crosses this line at a right angle.

## The best line through points

You have three points: $(0,1)$, $(1,2)$, $(2,4)$. No line goes through all of them. Which line fits best? For the line $y=a+bx$, take the error at each point, square it, and add. Choose $a$ and $b$ so that this sum is as small as possible. This is the method of **least squares**.

::: sim fitline
Make the squares small
Each pink square is a squared error. Change a and b until the total area is as small as you can make it.
:::

The sum depends on two numbers, $a$ and $b$:

$$S=(a-1)^2+(a+b-2)^2+(a+2b-4)^2$$

At the best place both partial derivatives are 0. Use the chain rule and divide by 2:

$$(a-1)+(a+b-2)+(a+2b-4)=0\qquad (a+b-2)+2(a+2b-4)=0$$

Put like terms together. This gives two equations for two unknowns, and you can solve those since [[2.6]]:

$$3a+3b=7\qquad 3a+5b=10$$

So $b=1.5$ and $a=\frac{5}{6}\approx 0.83$.

::: why why the best place is flat
Suppose one partial derivative were not 0, for example the one for $a$ were 2. Then the sum $S$ rises if you make $a$ a little larger. So it falls if you make $a$ a little smaller. You could still get lower, and this would not be the lowest place. So at the lowest place both partial derivatives must be 0.

And why is this flat place a lowest one, and not a top? $S$ is a sum of squares. If you move $a$ or $b$ very far away, the errors get huge, and $S$ grows without end. So there is a lowest place somewhere, and we have found the only flat one.
:::

## Worked examples

::: example Gradient at a point
Q: Let $f(x,y)=x^2y-y^3$. Find the gradient at $(2,1)$.
S: $\frac{\partial f}{\partial x}=2xy$, and at $(2,1)$ this is 4.
S: $\frac{\partial f}{\partial y}=x^2-3y^2$, and at $(2,1)$ this is $4-3=1$.
A: $(4,1)$. So the steepest way up goes mostly in the $x$ direction.
:::

::: example Where is it flat?
Q: Find the point where the gradient of $f(x,y)=x^2+y^2-4x+6y$ is zero.
S: $2x-4=0$ gives $x=2$.
S: $2y+6=0$ gives $y=-3$.
A: $(2,-3)$.
:::

::: example A box with little cardboard
Q: A box without a lid should hold 32 liters (32 cubic decimeters). Its bottom is $x$ by $y$ decimeters. How large must $x$ and $y$ be so that you need as little cardboard as possible?
S: The height is $\frac{32}{xy}$. Cardboard: the bottom $xy$, and four sides: $2x\cdot\frac{32}{xy}+2y\cdot\frac{32}{xy}=\frac{64}{y}+\frac{64}{x}$.
S: So $f(x,y)=xy+\frac{64}{x}+\frac{64}{y}$.
S: Both partial derivatives are 0: $y-\frac{64}{x^2}=0$ and $x-\frac{64}{y^2}=0$.
S: So $x^2y=64$ and $xy^2=64$. Divide the first one by the second one: $\frac{x}{y}=1$. So $x=y$, and then $x^3=64$ gives $x=4$.
S: Height: $\frac{32}{16}=2$. Cardboard: $16+16+16=48$ square decimeters.
S: Why is this the lowest value? If $x$ or $y$ gets close to 0, then $\frac{64}{x}$ or $\frac{64}{y}$ grows without end. If both stay away from 0 and one of them gets very large, then $xy$ grows without end. So the lowest value lies somewhere in between, at a flat point. And there is only one flat point.
A: $x=y=4$ decimeters, and the box is 2 decimeters high.
:::

%% diff(x**2*y-y**3,x).subs({x:2,y:1}) == 4
%% diff(x**2*y-y**3,y).subs({x:2,y:1}) == 1
%% solve([3*a+3*b-7,3*a+5*b-10],[a,b]) == {a:5/6,b:3/2}
%% diff((1-a)**2+(2-a-b)**2+(4-a-2*b)**2,a) == 2*(3*a+3*b-7)
%% diff((1-a)**2+(2-a-b)**2+(4-a-2*b)**2,b) == 2*(3*a+5*b-10)

## In machine learning

::: note
You have just done machine learning by hand. The model is $a+bx$, the parameters are $a$ and $b$, the error is the sum of squares, and training means finding the lowest place, where the gradient is zero. A large language model has billions of parameters. There nobody can solve the equations directly, so the computer walks downhill step by step. Chapter 6 shows how.
:::

## Practice

::: practice
Q: Let $f(x,y)=3x+xy^2$. What is $f(2,-1)$?
A: 8 := 3*2+2*(-1)^2
H: Put $-1$ in brackets.
S: $3\times 2+2\times(-1)^2=6+2=8$

Q: Let $f(x,y)=x^3y^2$. Find $\frac{\partial f}{\partial y}$.
A: 2x^3y := diff(x^3*y^2,y) !expr
H: $x^3$ is a constant now.
S: $x^3\cdot 2y=2x^3y$

Q: Find the gradient of $x^2+xy$ at the point $(1,3)$.
A: Part for $x$ || 5 := 2*1+3
A: Part for $y$ || 1 := 1
H: $\frac{\partial f}{\partial x}=2x+y$ and $\frac{\partial f}{\partial y}=x$.
S: $2\times 1+3=5$, and the second part is 1.

Q: Where is the gradient of $x^2+2y^2-6x+8y$ zero?
A: $x=$ || 3 := 6/2
A: $y=$ || -2 := -8/4
H: Set both partial derivatives to 0.
S: $2x-6=0$ gives 3. $4y+8=0$ gives $-2$.

Q: You are at a point where the gradient is $(4,1)$. In which direction do you walk to go down as fast as possible?
A: [ ] $(4,1)$ :: This is the steepest way up.
A: [x] $(-4,-1)$ :: Yes. Turn both signs around.
A: [ ] $(1,-4)$ :: This is along the contour line. There the height does not change at first.
S: The gradient points up. The opposite direction goes down fastest.

Q: What does it mean if $\frac{\partial f}{\partial x}=0$ but $\frac{\partial f}{\partial y}=5$ at some point?
A: [ ] The point is the lowest point. :: At the lowest point, both would be 0.
A: [x] Going east changes nothing at first, but going north goes up. :: Yes. Each partial derivative looks at one direction.
A: [ ] The function has no gradient there. :: It has one: $(0,5)$.
S: The slope is 0 in the $x$ direction and 5 in the $y$ direction.
:::

## Common mistakes

::: mistakes
For $\frac{\partial f}{\partial x}$, the term $y^4$ gives $4y^3$. => $y$ stands still, so $y^4$ is a constant and gives 0.
The gradient points to the valley. => It points up. Walk against it to go down.
:::

## On your own

::: own
Q: Fit the line $y=bx$, which goes through the origin, to the points $(1,2)$, $(2,3)$ and $(3,7)$ with least squares. Which $b$ is best? Give a fraction.
A: 29/14 := (1*2+2*3+3*7)/(1+4+9) !fraction
S: $S(b)=(b-2)^2+(2b-3)^2+(3b-7)^2$.
S: $S'(b)=2(b-2)+4(2b-3)+6(3b-7)=28b-58$.
S: $28b-58=0$ gives $b=\frac{58}{28}=\frac{29}{14}\approx 2.07$.
:::

## Explain it yourself

::: tell
Q: What does a partial derivative mean? Explain it with the price of a taxi ride that depends on the distance and on the waiting time.
S: You change only one of the two, for example the distance. The other one, the waiting time, stays fixed.
S: Then you ask how fast the price grows. This is the partial derivative for the distance.
S: The gradient puts both answers into one list.
:::
