---
title: Change of Variables
idea: Stretch the values of a density, and its height must shrink, so that the area stays 1.
needs: ["4.12", "4.14"]
terms:
  Jacobian determinant: "Its size is the factor by which small areas grow when you change variables. A minus sign means a mirror image."
  z-score: "How many standard deviations a value lies above the mean."
  normal distribution: "The famous bell curve."
---
Spread a fixed amount of butter over a slice of bread. Now spread the same amount over a slice that is twice as large. The layer is only half as thick. A probability density behaves exactly like butter: the total amount is always 1.

## Stretch and thin

$X$ is spread evenly over 0 to 1. Its density has the height 1. Now multiply every value by 2 and add 1: $Y=2X+1$. The values of $Y$ fill 1 to 3. The width is 2, so the height must be $\frac{1}{2}$.

::: sim stretch
Butter on bread
Multiply and add. Which of the two changes the height? What happens for a factor below 1?
:::

::: rule Stretching a density
If $Y=kX+c$ and $k$ is not 0, then the density of $Y$ is the density of $X$, stretched $|k|$ times in width and divided by $|k|$ in height. A negative $k$ also mirrors it. Adding $c$ only moves it.
:::

::: ask
Q: A temperature is spread evenly over 0 to 10 degrees Celsius, so its density is 0.1. In Fahrenheit, $Y=1.8X+32$. What is the height of the density of $Y$, as a fraction?
A: 1/18 := (1/10)/(18/10) !fraction
H: The width grows 1.8 times.
S: The values fill 32 to 50, a width of 18. So the height is $\frac{1}{18}$.
W: 0.18 :: You multiplied. A wider density must be lower.
:::

## When the stretching is not the same everywhere

Take $Y=X^2$ instead of a line. Now small values are pushed together, and others are pulled apart. So the factor changes from place to place, and the derivative tells you how large it is.

::: why the same probability in both strips
Look at one thin strip. The probability in it must stay the same, before and after: height times width of the new strip = height times width of the old strip. So the new height is the old height, times old width divided by new width.
:::

::: rule Density after a curved change
Let $Y=g(X)$, where $g$ only rises or only falls, and never stands still. Then

$$f_Y(y)=f_X(x)\cdot\left|\frac{dx}{dy}\right|$$

Here $x$ is the value that gives this $y$. Write $x$ with the help of $y$ first (this is the inverse function from [[2.9]]), then take the derivative. (The rule holds at every place where this derivative exists.)
:::

Let $X$ be spread evenly over 0 to 1, so $f_X=1$, and $Y=X^2$. Going back, $x=\sqrt{y}$, and $\frac{dx}{dy}=\frac{1}{2\sqrt{y}}$. So the density of $Y$ is

$$f_Y(y)=\frac{1}{2\sqrt{y}}\qquad\text{for }0<y\le 1$$

Does it make sense? Near 0 it is very high, because squaring pushes small numbers even closer to 0. And the whole area is still 1: an antiderivative is $\sqrt{y}$, and $\sqrt{1}-\sqrt{0}=1$.

For the line $Y=2X+1$, the same rule gives $x=\frac{y-1}{2}$ and the factor $\frac{1}{2}$, just as before. Substitution in [[4.12]] uses the factor $\frac{dx}{du}$ for the same reason.

## Make random numbers with any distribution

A computer can easily give you random numbers $U$, spread evenly between 0 and 1 (never exactly 0). How do you get waiting times? Take the formula $F(x)=1-e^{-\lambda x}$, set it equal to $U$ and solve for $x$. This gives $-\frac{\ln(1-U)}{\lambda}$. But $1-U$ is also spread evenly between 0 and 1, so you may use $U$ itself. (For one and the same $U$, the two formulas give different waiting times. But over many draws, both give the same distribution.)

$$X=-\frac{\ln U}{\lambda}$$

::: why why this gives the right distribution
Let $F$ be a distribution function that is continuous and only rises. Draw $U$, and take the $x$ with $F(x)=U$. Call this random value $X$. When is $X$ at most some number $x$? Because $F$ only rises, exactly when $U$ is at most $F(x)$. So

$$P(X\le x)=P(U\le F(x))=F(x)$$

The last step is true because $U$ is spread evenly between 0 and 1: the probability of a piece from 0 to $F(x)$ is its length. So $X$ has exactly the distribution function $F$.
:::

::: sim sampler
From even to exponential
Draw numbers and compare the bars with the yellow curve. When do they fit well?
:::

## In two dimensions

If you stretch the plane 2 times in one direction and 3 times in the other, every small area grows 6 times. In general the factor comes from the partial derivatives. For $x=x(u,v)$ and $y=y(u,v)$ it is the size of

$$J=\frac{\partial x}{\partial u}\cdot\frac{\partial y}{\partial v}-\frac{\partial x}{\partial v}\cdot\frac{\partial y}{\partial u}$$

This is the **Jacobian determinant**. For $x=2u+v$ and $y=u+3v$ it is $2\times 3-1\times 1=5$. So a square of size 1 becomes a shape of size 5. In Chapter 5 you will see this number again, under the name determinant.

For a circle it is easier to use the distance $r$ from the middle and the angle $\theta$ in radians ([[4.6]]), so a full turn is $2\pi$. Then a small area is $r\,dr\,d\theta$. The further out you are, the wider a small angle becomes.

You can check the factor $r$ with the formula for $J$. The point is $x=r\cos\theta$ and $y=r\sin\theta$. The four partial derivatives give

$$J=\cos\theta\cdot r\cos\theta-(-r\sin\theta)\cdot\sin\theta$$

$$J=r\left((\cos\theta)^2+(\sin\theta)^2\right)=r$$

## The bell curve

The most famous density is the **normal distribution**. Its simplest form is

$$f(x)=\frac{1}{\sqrt{2\pi}}\,e^{-x^2/2}$$

Why $\sqrt{2\pi}$? Because this is the exact area under $e^{-x^2/2}$. The proof uses the circle trick from above.

Any normal quantity with the mean $\mu$ and the standard deviation $\sigma>0$ can be moved and shrunk to this simple form. The new value is the **z-score**:

$$z=\frac{x-\mu}{\sigma}$$

## Worked examples

::: example Compare two tests
Q: On test A the mean is 60 and the standard deviation is 8. You get 72. On test B the mean is 50 and the standard deviation is 20. You get 75. Which result is better, compared with the others?
S: Test A: $z=\frac{72-60}{8}=1.5$.
S: Test B: $z=\frac{75-50}{20}=1.25$.
A: Test A. You are 1.5 standard deviations above the mean.
:::

::: example The area of a circle
Q: Use $r\,dr\,d\theta$ to find the area of a circle with radius 3.
S: Integrate $r$ from 0 to 3: $\frac{9}{2}$.
S: The angle goes once around, $2\pi$: $\frac{9}{2}\cdot 2\pi=9\pi$.
A: $9\pi$, and this fits the well-known formula $\pi r^2$.
:::

::: example Many small causes
Q: $X$ is spread evenly over 0 to 1, and $Y=\frac{1}{X}$. Which values can $Y$ take? Find its density. What is $P(Y>4)$?
S: For $x$ close to 0, $\frac{1}{x}$ is huge, and for $x=1$ it is 1. So $Y$ takes the values from 1 on.
S: Go back: $x=\frac{1}{y}$, so $\frac{dx}{dy}=-\frac{1}{y^2}$. The sign does not matter.
S: $f_Y(y)=1\cdot\frac{1}{y^2}$ for $y\ge 1$. The whole area is $\int_1^{\infty}\frac{1}{y^2}\,dy=1$, as it must be.
S: $P(Y>4)=\int_4^{\infty}\frac{1}{y^2}\,dy=\frac{1}{4}$
S: Check without the density: $\frac{1}{X}>4$ means $X<\frac{1}{4}$, and that has the probability $\frac{1}{4}$.
A: Values from 1 on, the density is $\frac{1}{y^2}$, and $P(Y>4)=\frac{1}{4}$.
:::

%% integrate(1/(2*sqrt(y)),(y,0,1)) == 1
%% diff(sqrt(y),y) == 1/(2*sqrt(y))
%% simplify(cos(t)*r*cos(t)+r*sin(t)*sin(t)) == r
%% integrate(exp(-x**2/2),(x,-oo,oo)) == sqrt(2*pi)
%% integrate(r,(r,0,3))*2*pi == 9*pi
%% 2*3-1*1 == 5
%% -log(0.2) ~ 1.61

## In machine learning

::: note
Z-scores are the "standardizing" from [[1.23]]. And the bell curve is everywhere in machine learning: in the starting values of a network, and in the noise that picture generators learn to remove.
:::

## Practice

::: practice
Q: $X$ is spread evenly over 0 to 1. $Y=4X+1$. What is the height of the density of $Y$?
A: 0.25 := 1/4
H: Which values does $Y$ fill?
S: $Y$ fills 1 to 5, a width of 4. So the height is $\frac{1}{4}$.

Q: The random number is $U=0.2$ and $\lambda=1$. Which waiting time does the short formula $X=-\frac{\ln U}{\lambda}$ give? Give two digits after the point.
A: 1.61 := -log(0.2) !~0.005 !decimal
H: $-\ln 0.2$
S: $-\ln 0.2\approx 1.61$
W: 0.22 :: This is the other formula, with $1-U$. It is also a correct way to make waiting times, but the question asks for the one with $U$.

Q: Find the Jacobian determinant of $x=2u$, $y=3v$.
A: 6 := 2*3
H: The plane is stretched 2 times and 3 times.
S: $2\times 3-0\times 0=6$

Q: The mean is 60 and the standard deviation is 8. What is the z-score of 52?
A: -1 := (52-60)/8
H: Is 52 above or below the mean?
S: $\frac{52-60}{8}=-1$

Q: Someone has the z-score 2 on a test with the mean 100 and the standard deviation 15. How many points is that?
A: 130 := 100+2*15
H: Go backwards: $x=\mu+z\sigma$.
S: $100+2\times 15=130$

Q: You add 10 to every value of a random quantity. What happens to its density?
A: [x] It moves 10 to the right and keeps its shape. :: Yes. Nothing is stretched.
A: [ ] It becomes 10 times lower. :: This would happen if you multiplied by 10.
A: [ ] It becomes 10 higher. :: The area would not be 1 any more.
S: Adding only moves the curve. The width and the height stay.

Q: $X$ is spread evenly over 0 to 1, and $Y=X^2$. What is the height of the density of $Y$ at $y=\frac{1}{4}$?
A: 1 := 1/(2*sqrt(1/4))
H: The density is $\frac{1}{2\sqrt{y}}$.
S: $\sqrt{\frac{1}{4}}=\frac{1}{2}$, so the height is $\frac{1}{2\times 0.5}=1$.

Q: $X$ is spread evenly over 0 to 1, and $Y=3X^2$. Then $x=\sqrt{y/3}$. How large is $\left|\frac{dx}{dy}\right|$ at $y=3$? Give a fraction.
A: 1/6 := diff(sqrt(y/3),y).subs(y,3) !fraction
H: Use the chain rule. Or work out $\frac{dy}{dx}$ at $x=1$ and turn it over.
S: $\frac{dy}{dx}=6x$. At $y=3$ we have $x=1$, so $\frac{dy}{dx}=6$.
S: Turned over: $\frac{dx}{dy}=\frac{1}{6}$. This is also the height of the density there.
:::

## Common mistakes

::: mistakes
Stretching the values without changing the height. => The area would no longer be 1.
The z-score of 52 is 8. => The difference is $-8$ points. Divide it by the standard deviation.
:::

## On your own

::: own
Q: $U$ is spread evenly between 0 and 1. You want random numbers $X$ between 0 and 2 with the density $f(x)=\frac{x}{2}$. By which formula do you get $X$ from $U$? Test it: which $X$ do you get for $U=0.25$?
A: X for U = 0.25 || 1 := sqrt(4*1/4)
S: The distribution function is $F(x)=\int_0^x\frac{t}{2}\,dt=\frac{x^2}{4}$.
S: Set it equal to $U$ and solve: $x^2=4U$, so $X=2\sqrt{U}$.
S: For $U=0.25$: $X=2\times 0.5=1$.
S: Check: $P(X\le 1)=\frac{1}{4}$, and also $P(U\le 0.25)=\frac{1}{4}$.
:::

## Explain it yourself

::: tell
Q: Every value of a random quantity is multiplied by 3. Explain with butter why the density becomes 3 times lower.
S: The values now cover a range that is 3 times as wide.
S: The whole probability is still 1, just as the amount of butter stays the same.
S: The same amount on 3 times the width makes a layer that is only a third as high.
:::
