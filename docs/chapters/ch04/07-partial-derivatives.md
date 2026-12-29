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

A **contour line** joins places with the same height, as on a hiking map. The gradient always crosses it at a right angle.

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

::: note Where this leads
You have just done machine learning by hand. The model is $a+bx$, the parameters are $a$ and $b$, the error is the sum of squares, and training means finding the lowest place, where the gradient is zero. A large language model has billions of parameters. There nobody can solve the equations directly, so the computer walks downhill step by step. Chapter 6 shows how.
:::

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

%% diff(x**2*y-y**3,x).subs({x:2,y:1}) == 4
%% diff(x**2*y-y**3,y).subs({x:2,y:1}) == 1
%% solve([3*a+3*b-7,3*a+5*b-10],[a,b]) == {a:5/6,b:3/2}
%% diff((1-a)**2+(2-a-b)**2+(4-a-2*b)**2,a) == 2*(3*a+3*b-7)
%% diff((1-a)**2+(2-a-b)**2+(4-a-2*b)**2,b) == 2*(3*a+5*b-10)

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
