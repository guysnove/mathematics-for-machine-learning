---
title: Derivatives of eˣ and ln x
idea: The function eˣ is its own derivative, and the derivative of ln x is 1/x.
needs: ["4.4", "2.12"]
terms:
  number e: "About 2.71828. The base for which the slope of the exponential function equals its height."
  log-likelihood: "The logarithm of the likelihood. It has its top at the same place, and it is easier to work with."
---
The more rabbits there are, the more rabbits are born. The more money is in an account, the more interest it earns. Twice as many rabbits have twice as many young ones. When the growth is proportional to the size like this, you always meet the same kind of function. And it has a very special derivative.

## A base for which slope equals height

::: sim expslope
Find the special base
The blue line is the height and the pink line is the slope. Change the base until the two numbers are as close as you can get them. Then move x. Do they stay close?
:::

There is exactly one such base. It is called the **number e**:

$$e\approx 2.71828$$

::: rule Exponential and logarithm
The derivative of $e^x$ is $e^x$.

The derivative of $\ln x$ is $\dfrac{1}{x}$, for $x>0$.

With the chain rule: $\left(e^{g(x)}\right)'=e^{g(x)}\cdot g'(x)$ and $\left(\ln g(x)\right)'=\dfrac{g'(x)}{g(x)}$.
:::

So the derivative of $e^{3x}$ is $3e^{3x}$. The derivative of $\ln(x^2+1)$ is $\frac{2x}{x^2+1}$.

For another base $b$, an extra factor appears: the derivative of $b^x$ is $b^x\ln b$. With $b=e$ this factor is $\ln e=1$. That is why everybody likes $e$.

::: ask
Q: What is the derivative of $e^{2x}$? (Type e^(2x) with brackets.)
A: 2e^(2x) := diff(exp(2*x),x) !expr
H: Outside: $e^u$. Inside: $2x$.
S: $e^{2x}\cdot 2=2e^{2x}$
:::

## Growth that depends on size

If $y=A\,e^{kt}$, then $y'=k\,y$. The growth is always the same share of the size. For $1000\,e^{0.05t}$ the growth is 50 at the start. When there are 2,000, it is 100. With a negative $k$, the same formula describes decay.

## The best guess, again

In [[2.14]] you looked for the best guess $p$ for a coin. Now take new data: 4 heads in 12 throws. For the exact order that you saw, the likelihood is $L(p)=p^4(1-p)^8$. (If you count all orders, a fixed number stands in front. It does not move the best $p$.) This is a product, and products are hard to differentiate. So take the logarithm. The result is the **log-likelihood**:

$$\ell(p)=4\ln p+8\ln(1-p)$$

The logarithm always grows when its input grows. So $\ell$ has its top at the same $p$ as $L$. At the top the slope is 0:

$$\frac{4}{p}-\frac{8}{1-p}=0$$

This gives $4(1-p)=8p$, so $p=\frac{4}{12}=\frac{1}{3}$. The best guess is simply the share of heads. Now you know why.

::: note Where this leads
Models that sort things into classes are trained with exactly this function, only with a minus sign, so that smaller is better. It is called cross-entropy or log loss. The simple derivative $\frac{1}{x}$ makes it easy for a computer.
:::

::: example Product with an exponential
Q: Find the derivative of $x^2e^x$.
S: Product rule: $2x\cdot e^x+x^2\cdot e^x$.
S: Take out $xe^x$.
A: $xe^x(2+x)$.
:::

::: example A cup of tea
Q: The difference between the tea and the room is $y=60e^{-0.1t}$ degrees after $t$ minutes. How fast does it fall at the start?
S: $y'=60\cdot(-0.1)e^{-0.1t}=-6e^{-0.1t}$
S: At $t=0$: $e^0=1$, so $y'=-6$.
A: By 6 degrees a minute.
:::

%% diff(x**2*exp(x),x) == x*exp(x)*(2+x)
%% diff(log(x**2+1),x) == 2*x/(x**2+1)
%% solve(4/p-8/(1-p),p) == [1/3]
%% diff(60*exp(-t/10),t).subs(t,0) == -6
%% diff(3**x,x) == 3**x*log(3)

## Practice

::: practice
Q: What is the derivative of $5e^x-3$?
A: 5e^x := diff(5*exp(x)-3,x) !expr
H: The 5 stays. The 3 disappears.
S: $5e^x$

Q: What is the derivative of $\ln(x^2+4)$?
A: 2x/(x^2+4) := diff(log(x^2+4),x) !expr
H: The derivative of the inside, divided by the inside.
S: $\frac{2x}{x^2+4}$

Q: What is the slope of $\ln x$ at $x=4$?
A: 0.25 := diff(log(x),x).subs(x,4)
H: $\frac{1}{x}$
S: $\frac{1}{4}=0.25$

Q: What is the derivative of $x\ln x$?
A: ln(x)+1 := diff(x*log(x),x) !expr
H: Product rule with $f=x$ and $g=\ln x$.
S: $1\cdot\ln x+x\cdot\frac{1}{x}=\ln x+1$

Q: Let $y=200e^{-0.1t}$. How fast does $y$ change at the moment when $y=50$?
A: -5 := -0.1*50
H: $y'=-0.1\,y$
S: $-0.1\times 50=-5$. At this moment it falls at a rate of 5 for each unit of time. (A little later $y$ is smaller, so it falls more slowly.)
W: -20 :: This is the change at the start, when $y=200$.

Q: You see 7 heads in 10 throws. Which $p$ makes this most likely?
A: 0.7 := 7/10
H: The best guess is the share of heads.
S: $\frac{7}{p}-\frac{3}{1-p}=0$ gives $p=0.7$.
:::

## Common mistakes

::: mistakes
The derivative of $e^x$ is $x\,e^{x-1}$. => The power rule is for $x^n$. Here $x$ is in the exponent, and the derivative is $e^x$.
The derivative of $\ln(5x)$ is $\frac{1}{5x}$. => The inside has the derivative 5: $\frac{5}{5x}=\frac{1}{x}$.
:::
