---
title: The Chain Rule with Many Variables
idea: Multiply along each route, and add up the routes.
needs: ["4.7", "4.4"]
terms:
  multivariable chain rule: "Multiply the derivatives along each route from input to output, then add the routes."
  sigmoid: "The S-shaped function 1/(1 + e⁻ᶻ). It turns any number into one between 0 and 1."
  loss: "The number that says how wrong a model is. Smaller is better."
---
A bakery stays open longer. More hours bring more customers, and that brings more money. But more hours also bring higher wages, and that costs money. What is the effect on the profit? There are two routes from "hours" to "profit". You need both.

## One route

From [[4.4]] you know the chain rule for one route. If $y=f(u)$ and $u=g(x)$, then $\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$. The derivative of $(3x+1)^2$ is $2(3x+1)\cdot 3$.

## Two routes

Now $z$ depends on $x$ and on $y$, and both depend on $t$.

::: sim routes
Two ways from t to z
Change the four numbers. Each arrow multiplies. Can you make the two routes cancel each other?
:::

::: rule Multivariable chain rule
$$\frac{dz}{dt}=\frac{\partial z}{\partial x}\cdot\frac{dx}{dt}+\frac{\partial z}{\partial y}\cdot\frac{dy}{dt}$$

Multiply along each route. Add the routes.
:::

::: why why the routes are added
Let a short time $\Delta t$ pass. Then $x$ changes by about $\frac{dx}{dt}\,\Delta t$, and $y$ changes by about $\frac{dy}{dt}\,\Delta t$. You know from [[4.8]] that for a small step each part adds its own rise:

$$\Delta z\approx\frac{\partial z}{\partial x}\cdot\frac{dx}{dt}\,\Delta t+\frac{\partial z}{\partial y}\cdot\frac{dy}{dt}\,\Delta t$$

Divide by $\Delta t$ and let it shrink. What is left is the rule. Both changes happen at the same time, and each one moves $z$. So you must add them.
:::

This is the **multivariable chain rule**. With vectors it is a dot product: the gradient of $z$ times the velocity $(\frac{dx}{dt},\frac{dy}{dt})$. A velocity says how fast you move, and also in which direction.

Take $z=x^2y$ with $x=t$ and $y=t^2$. Then

$$\frac{dz}{dt}=2xy\cdot 1+x^2\cdot 2t=2t\cdot t^2+t^2\cdot 2t=4t^3$$

Check it directly: $z=t^2\cdot t^2=t^4$, and its derivative is $4t^3$.

::: ask
Q: The temperature has the gradient $(-2,5)$ at your place (degrees for each meter). You walk with the velocity $(1,1)$ (meters for each second). By how many degrees does the temperature change in each second, at this moment?
A: 3 := -2*1+5*1
H: The dot product of the gradient and the velocity.
S: $-2\times 1+5\times 1=3$. It gets warmer by 3 degrees in each second.
:::

## The smallest model

Here is a model with one weight $w$. It predicts $wx$, and the right answer is $y$. The **loss** is the squared error:

$$L=(wx-y)^2\qquad\frac{dL}{dw}=2(wx-y)\cdot x$$

With $x=3$, $y=2$ and $w=1$: the prediction is 3, and the derivative is $2\times 1\times 3=6$. It is positive. So a larger $w$ makes the loss larger. You should make $w$ smaller.

## A soft switch

Many models need an output between 0 and 1. The **sigmoid** does that:

$$\sigma(z)=\frac{1}{1+e^{-z}}\qquad\sigma'(z)=\sigma(z)\,(1-\sigma(z))$$

At $z=0$ it is 0.5, and its slope there is $0.5\times 0.5=0.25$. Its derivative is easy to work out when you already know its value. That is one reason why it became so popular.

Where does this short formula come from? Use the chain rule on $(1+e^{-z})^{-1}$. The outside gives $-(1+e^{-z})^{-2}$, and the inside gives $-e^{-z}$. The two minus signs cancel:

$$\sigma'(z)=\frac{e^{-z}}{(1+e^{-z})^2}=\frac{1}{1+e^{-z}}\cdot\frac{e^{-z}}{1+e^{-z}}$$

The first factor is $\sigma(z)$. The second one is $1-\sigma(z)$, because both fractions together make $\frac{1+e^{-z}}{1+e^{-z}}=1$.

## Worked examples

::: example Two inputs
Q: Let $z=x^2+y^2$ with $x=s+t$ and $y=s-t$. Find $\frac{\partial z}{\partial s}$.
S: Over $x$: $2x\cdot 1$. Over $y$: $2y\cdot 1$.
S: $2x+2y=2(s+t)+2(s-t)$
A: $4s$.
:::

::: example One neuron
Q: A neuron computes $a=\sigma(wx)$ with $x=1$ and $w=0$. The right answer is 1, and the loss is $(a-1)^2$. Find $\frac{dL}{dw}$.
S: $a=\sigma(0)=0.5$
S: Chain: $2(a-1)\cdot a(1-a)\cdot x$
S: $2\times(-0.5)\times 0.25\times 1=-0.25$
A: $-0.25$. Make $w$ larger to reduce the loss.
:::

::: example A long balloon
Q: A long balloon has the shape of a cylinder, with the radius 5 centimeters and the height 10 centimeters. You blow air into it. The radius grows by 1 centimeter a second, and the height falls by 2 centimeters a second. How fast does the volume $V=\pi r^2h$ change at this moment?
S: Two routes lead from the time to the volume: over $r$ and over $h$.
S: $\frac{\partial V}{\partial r}=2\pi rh=100\pi$ and $\frac{\partial V}{\partial h}=\pi r^2=25\pi$.
S: Multiply along each route: $100\pi\times 1=100\pi$ and $25\pi\times(-2)=-50\pi$.
S: Add: $100\pi-50\pi=50\pi\approx 157.1$.
A: The volume grows by about 157 cubic centimeters a second, although the balloon gets shorter.
:::

%% simplify(1/(1+exp(-z))+exp(-z)/(1+exp(-z))) == 1
%% diff(t**2*t**2,t) == 4*t**3
%% diff((w*3-2)**2,w).subs(w,1) == 6
%% simplify(diff(1/(1+exp(-z)),z)-(1/(1+exp(-z)))*(1-1/(1+exp(-z)))) == 0
%% diff((1/(1+exp(-w))-1)**2,w).subs(w,0) == -1/4
%% expand(diff((a+t)**2+(a-t)**2,a)) == 4*a

## In machine learning

::: note
In a network, one weight can reach the loss over thousands of routes. The rule stays the same: multiply along each route, add all routes. The next step is to organize this work in a clever way. This is backpropagation, in [[6.3]].
:::

## Practice

::: practice
Q: What is the derivative of $(2x-5)^3$?
A: 6(2x-5)^2 := diff((2*x-5)^3,x) !expr
H: Outside: a third power. Inside: $2x-5$.
S: $3(2x-5)^2\cdot 2=6(2x-5)^2$

Q: Let $z=x+3y$ with $x=t^2$ and $y=5t$. Find $\frac{dz}{dt}$.
A: 2t+15 := diff(t^2+15*t,t) !expr
H: Over $x$: $1\cdot 2t$. Over $y$: $3\cdot 5$.
S: $2t+15$

Q: Let $z=xy$ with $x=s+t$ and $y=st$. Find $\frac{\partial z}{\partial s}$ at $s=1$, $t=2$.
A: 8 := diff((a+t)*a*t,a).subs({a:1,t:2})
H: $y\cdot 1+x\cdot t$
S: $x=3$ and $y=2$. Over $x$: $2\times 1=2$. Over $y$: $3\times 2=6$. Together 8.
W: 2 :: You used only one route. The other one goes over $y$.
W: 6 :: You used only one route. The other one goes over $x$.

Q: $\sigma(z)=0.8$ at some $z$. What is the slope of $\sigma$ there?
A: 0.16 := 0.8*0.2
H: $\sigma(1-\sigma)$
S: $0.8\times 0.2=0.16$

Q: A model predicts $wx$. Here $x=2$, $y=10$ and $w=3$. The loss is $(wx-y)^2$.
A: $\frac{dL}{dw}$ || -16 := 2*(6-10)*2
H: $2(wx-y)x$
S: $2\times(6-10)\times 2=-16$. The derivative is negative, so $w$ should grow.

Q: Why must you add the routes?
A: [x] Each route brings its own change, and all changes happen together. :: Yes. The total change is the sum of all of them.
A: [ ] Because the routes are independent events :: This is not about probability.
A: [ ] You should multiply them :: You multiply along a route. Different routes are added.
S: A small change of $t$ moves $x$ and $y$ at the same time. Each of them moves $z$ a little.
:::

## Common mistakes

::: mistakes
Using only one route. => Look for every way from the input to the output.
Multiplying the routes. => Multiply along a route, add between routes.
:::

## On your own

::: own
Q: At your place the temperature has the gradient $(3,4)$. You walk with the velocity $(v,3)$. For which $v$ does the temperature not change at this moment?
A: -4 := -4*3/3
S: Two routes: the change is $3v+4\times 3$.
S: It must be 0: $3v+12=0$, so $v=-4$.
S: The velocity $(-4,3)$ stands at a right angle to the gradient $(3,4)$. At this moment you walk in the direction of the contour line. If the line bends, you must turn to stay on it.
:::

## Explain it yourself

::: tell
Q: More hours in a bakery bring more money, and they also cost more wages. Explain the multivariable chain rule with this example.
S: The hours reach the profit over two routes: over the sales and over the wages.
S: Along each route you multiply: how fast the middle part changes, times how strongly it moves the profit.
S: At the end you add the routes, with their signs. The wages count as negative.
:::
