---
title: Integration by Parts
idea: For a product, trade one integral for an easier one.
needs: ["4.12"]
terms:
  integration by parts: "The product rule backwards: the integral of u dv is uv minus the integral of v du."
  improper integral: "An integral with an infinite end, or of a function that grows without end. It is a limit."
---
What is the mean time that you wait for a phone call? The formula is an integral of $x$ times an exponential function. Substitution does not help here, because neither factor is the derivative of the other one's inside. We need the other tool: **integration by parts**. It is the product rule, backwards.

## Turn the product rule around

The product rule says $(uv)'=u'v+uv'$. Integrate both sides and rearrange:

::: rule Integration by parts
$$\int u\,dv=uv-\int v\,du$$
:::

::: why the product rule, backwards
Integrate every part of $(uv)'=u'v+uv'$. On the left side, the integral undoes the derivative, and $uv$ is left:

$$uv=\int u'v\,dx+\int uv'\,dx$$

Write $du$ for $u'\,dx$ and $dv$ for $v'\,dx$. Then $uv=\int v\,du+\int u\,dv$. Take $\int v\,du$ away on both sides, and you have the rule. So nothing disappears: one integral is exchanged for another one.
:::

You split the integral into two pieces, $u$ and $dv$. Then you differentiate $u$ and integrate $dv$. The new integral should be easier than the old one.

There is a picture behind it.

::: sim parts
One rectangle, two areas
The blue area under ln x is hard. The yellow area is easy: seen from the side, it is an exponential curve. Together they make a rectangle. So what is blue?
:::

For $\int x\,e^x\,dx$ choose $u=x$ and $dv=e^x\,dx$. Then $du=dx$ and $v=e^x$:

$$\int x\,e^x\,dx=x\,e^x-\int e^x\,dx=x\,e^x-e^x+C$$

**How to choose $u$?** Take the part that becomes simpler when you differentiate it. A logarithm is a good $u$. So is $x$. An exponential is a good $dv$.

::: ask
Q: You want $\int x^2\ln x\,dx$. What do you choose for $u$?
A: [x] $\ln x$ :: Yes. Its derivative $\frac{1}{x}$ is simple, and $x^2$ is easy to integrate.
A: [ ] $x^2$ :: Then you must integrate $\ln x$, which makes things harder.
A: [ ] $x^2\ln x$ :: Then nothing is left for $dv$ except $dx$, and the new integral is not easier.
S: $u=\ln x$ and $dv=x^2\,dx$ give $\frac{x^3}{3}\ln x-\int\frac{x^2}{3}\,dx=\frac{x^3}{3}\ln x-\frac{x^3}{9}+C$.
:::

## Ends that go on forever

What does $\int_1^{\infty}\frac{1}{x^2}\,dx$ mean? Stop at some large $b$, work it out, and let $b$ grow. This is an **improper integral**:

$$\int_1^b\frac{1}{x^2}\,dx=1-\frac{1}{b}\quad\text{goes to}\quad 1$$

An endless area can have a finite size. But not always: for $\frac{1}{x}$ you get $\ln b$, and that grows without end.

## The mean waiting time

The mean of a continuous quantity is $\int_{-\infty}^{\infty}x\,f(x)\,dx$: each value times its density, all added up. (This works if the integral has a finite value. In [[4.15]] you meet a density without a mean.) Where the density is 0, nothing is added. For the exponential distribution from [[4.11]], start at 0:

$$\int_0^{\infty}x\,\lambda e^{-\lambda x}\,dx=\frac{1}{\lambda}$$

Why? Take $u=x$ and $dv=\lambda e^{-\lambda x}\,dx$, so $v=-e^{-\lambda x}$. The part $uv=-x\,e^{-\lambda x}$ is 0 at the start, and far away it goes to 0 again, because $e^{-\lambda x}$ shrinks much faster than $x$ grows. What is left is $\int_0^{\infty}e^{-\lambda x}\,dx=\frac{1}{\lambda}$. If waiting times are exponential and 4 calls come in an hour on average, you wait $\frac{1}{4}$ of an hour on average: 15 minutes. That is what common sense says, and now it is proved.

## Worked examples

::: example A logarithm alone
Q: Work out $\int_1^e\ln x\,dx$.
S: Choose $u=\ln x$ and $dv=dx$. So $du=\frac{1}{x}\,dx$ and $v=x$.
S: $x\ln x-\int x\cdot\frac{1}{x}\,dx=x\ln x-x$
S: From 1 to $e$: $(e-e)-(0-1)=1$.
A: 1.
:::

::: example With e²ˣ
Q: Find $\int x\,e^{2x}\,dx$.
S: $u=x$, $dv=e^{2x}\,dx$. So $du=dx$ and $v=\frac{1}{2}e^{2x}$.
S: $\frac{1}{2}x\,e^{2x}-\int\frac{1}{2}e^{2x}\,dx$
A: $\frac{1}{2}x\,e^{2x}-\frac{1}{4}e^{2x}+C$.
:::

::: example Do it two times
Q: Find $\int x^2e^x\,dx$.
S: $u=x^2$ and $dv=e^x\,dx$. So $du=2x\,dx$ and $v=e^x$.
S: $x^2e^x-\int 2x\,e^x\,dx$. The new integral is easier: $x$ instead of $x^2$. But it still needs the same tool.
S: You know $\int x\,e^x\,dx=x\,e^x-e^x$ from above.
S: Put it in: $x^2e^x-2(x\,e^x-e^x)+C$.
A: $e^x(x^2-2x+2)+C$. Each time you use it, the power of $x$ falls by 1.
:::

%% integrate(log(x),(x,1,E)) == 1
%% diff(x*exp(2*x)/2-exp(2*x)/4,x) == x*exp(2*x)
%% integrate(x*4*exp(-4*x),(x,0,oo)) == 1/4
%% diff(x**3*log(x)/3-x**3/9,x) == x**2*log(x)
%% integrate(1/x**2,(x,1,oo)) == 1

## In machine learning

::: note
Integrals of this kind appear whenever you want the mean of something random. In real models they are often too hard to solve by hand. Then the computer draws many random examples and takes their mean. This is called the Monte Carlo method.
:::

## Practice

::: practice
Q: Find an antiderivative of $x\,e^{3x}$, without the $C$.
A: x*e^(3x)/3-e^(3x)/9 := x*exp(3*x)/3-exp(3*x)/9 !expr
H: $u=x$ and $v=\frac{1}{3}e^{3x}$.
S: $\frac{x}{3}e^{3x}-\int\frac{1}{3}e^{3x}\,dx=\frac{x}{3}e^{3x}-\frac{1}{9}e^{3x}$

Q: Work out $\displaystyle\int_0^1 x\,e^x\,dx$.
A: 1 := integrate(x*exp(x),(x,0,1))
H: The antiderivative is $x\,e^x-e^x$.
S: At 1: $e-e=0$. At 0: $0-1=-1$. The difference is $0-(-1)=1$.

Q: Work out $\displaystyle\int_1^{\infty}\frac{1}{x^3}\,dx$.
A: 0.5 := integrate(1/x^3,(x,1,oo))
H: The antiderivative is $-\frac{1}{2x^2}$.
S: Far away it goes to 0. At 1 it is $-\frac{1}{2}$. So $0-(-\frac{1}{2})=\frac{1}{2}$.

Q: Waiting times are exponential, with 6 calls in an hour on average. How many minutes do you wait on average?
A: 10 := 60/6 !uminutes
H: The mean is $\frac{1}{\lambda}$.
S: $\frac{1}{6}$ of an hour is 10 minutes.

Q: Work out $\displaystyle\int_0^{\infty}x\,e^{-x}\,dx$.
A: 1 := integrate(x*exp(-x),(x,0,oo))
H: Compare it with the mean for $\lambda=1$.
S: It is the mean of the exponential distribution with $\lambda=1$, and that is $\frac{1}{1}=1$.

Q: Which area is finite?
A: [ ] The area under $\frac{1}{x}$ from 1 to infinity :: It is $\ln b$, and this grows without end.
A: [x] The area under $e^{-x}$ from 0 to infinity :: Yes. It is exactly 1.
A: [ ] The area under $\frac{1}{\sqrt{x}}$ from 1 to infinity :: This one is even larger than the area under $\frac{1}{x}$.
S: $\int_0^b e^{-x}\,dx=1-e^{-b}$ goes to 1.
:::

## Common mistakes

::: mistakes
Choosing $u=e^x$ in $\int x\,e^x\,dx$. => The new integral has $x^2$ and is harder. Take $u=x$.
Losing the minus sign in $uv-\int v\,du$. => Write the formula down first. Then fill it in.
:::

## On your own

::: own
Q: For the exponential distribution with $\lambda=1$ the mean is 1. Find the mean of the squares, $\int_0^{\infty}x^2e^{-x}\,dx$. Then find the variance. (The variance is the mean of the squares minus the square of the mean.)
A: mean of the squares || 2 := 2*1
A: variance || 1 := 2-1^2
S: $u=x^2$ and $v=-e^{-x}$. The part $uv$ is 0 at the start and goes to 0 far away.
S: What is left is $\int_0^{\infty}2x\,e^{-x}\,dx=2\times 1=2$, because $\int_0^{\infty}x\,e^{-x}\,dx$ is the mean, 1.
S: Variance: $2-1^2=1$.
:::

## Explain it yourself

::: tell
Q: Can an area that never ends have a finite size? Explain it with $\frac{1}{x^2}$ and $\frac{1}{x}$.
S: You stop at a large $b$, work out the area up to there, and let $b$ grow.
S: For $\frac{1}{x^2}$ from 1 on, the area is $1-\frac{1}{b}$, and this goes to 1. So it is finite.
S: For $\frac{1}{x}$ it is $\ln b$, and this grows without end. The curve must fall fast enough.
:::
