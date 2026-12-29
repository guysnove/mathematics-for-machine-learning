---
title: Review
idea: Slopes and areas are two sides of one coin. See the whole chapter in one example.
needs: ["4.8", "4.9", "4.13", "4.15", "4.17"]
---
At the start of this chapter, a speedometer and a distance seemed to be different things. Now you know that one is the derivative of the other, and that the integral goes back. This lesson puts all the tools on one table.

## One example with everything

The waiting times are independent and exponential, all with the same rate $\lambda$ per minute. The time until the next call has the density $f(t)=\lambda e^{-\lambda t}$.

::: sim waiting
Waiting for a call
Change the rate and the time. The blue area is the probability that the call has come. Where is the mean? Is more or less than half of the area to the left of it?
:::

| Question | Tool | Answer |
|---|---|---|
| Is the whole area 1? | Improper integral | Yes |
| Has the call come before $t$? | Antiderivative | $1-e^{-\lambda t}$ |
| How long do you wait on average? | By parts | $\frac{1}{\lambda}$ |
| Which $\lambda$ fits my data? | Derivative of the log-likelihood | 1 divided by the mean of the data |
| How do I create such times? | Change of variables | $-\frac{\ln U}{\lambda}$ |

The fourth line deserves a look. For three independent waiting times 2, 3 and 7, you multiply the densities: $\lambda e^{-2\lambda}\cdot\lambda e^{-3\lambda}\cdot\lambda e^{-7\lambda}=\lambda^3e^{-12\lambda}$. So the log-likelihood is $\ell(\lambda)=3\ln\lambda-12\lambda$. Its slope is $\frac{3}{\lambda}-12$. This is 0 for $\lambda=\frac{3}{12}=\frac{1}{4}$. The mean of the data is 4.

## The chapter on one page

| Derivative | Integral (don't forget $+C$) |
|---|---|
| Slope at a point | Area under a curve |
| Limit of slopes | Limit of sums |
| $x^n$ becomes $n\,x^{n-1}$ | $x^n$ becomes $\frac{x^{n+1}}{n+1}$, if $n$ is not $-1$ |
| $e^x$ stays $e^x$ | $e^x$ stays $e^x$ |
| $\ln x$ becomes $\frac{1}{x}$ | $\frac{1}{x}$ becomes $\ln|x|$ |
| $\sin x$ becomes $\cos x$ | $\cos x$ becomes $\sin x$ |
| Chain rule | Substitution |
| Product rule | By parts |
| Partial derivatives, gradient | Double integral, volume |

::: rule Which tool?
Best value? Set the derivative to 0. Also check the ends, and the corners where there is no derivative.

Total amount, area, probability, mean? Integrate.

Too difficult? Use the tangent or a Taylor polynomial nearby.
:::

## Worked examples

::: example Flat place with two inputs
Q: Find the flat point of $f(x,y)=x^2+xy+y^2-6x$.
S: $2x+y-6=0$ and $x+2y=0$.
S: From the second: $x=-2y$. Then $-4y+y=6$, so $y=-2$ and $x=4$.
A: $(4,-2)$. It is the lowest point.
:::

::: example Product and chain rule together
Q: Find the derivative of $x^3e^{2x}$.
S: Product rule: $3x^2e^{2x}+x^3\cdot 2e^{2x}$.
S: Take out $x^2e^{2x}$.
A: $x^2e^{2x}(3+2x)$.
:::

::: example From the data to a prediction
Q: Three independent exponential waiting times are 2, 4 and 6 minutes. Which rate $\lambda$ fits best? With this $\lambda$, what is the probability that the next call takes longer than 8 minutes?
S: The log-likelihood is $\ell(\lambda)=3\ln\lambda-12\lambda$, because $2+4+6=12$.
S: $\ell'(\lambda)=\frac{3}{\lambda}-12=0$ gives $\lambda=\frac{1}{4}$.
S: $\ell''(\lambda)=-\frac{3}{\lambda^2}$ is negative, so this is a top.
S: $P(X>8)=e^{-8\lambda}=e^{-2}\approx 0.135$
A: $\lambda=\frac{1}{4}$, and the probability is about 13.5%.
:::

%% solve(diff(3*log(lam)-12*lam,lam),lam) == [1/4]
%% solve([2*x+y-6,x+2*y],[x,y]) == {x:4,y:-2}
%% diff(x**3*exp(2*x),x) == x**2*exp(2*x)*(3+2*x)
%% integrate(2*x+1/x,(x,1,E)) == exp(2)

## Mixed practice

::: practice
Q: Find $\displaystyle\lim_{x\to 2}\frac{x^2+x-6}{x-2}$.
A: 5 := limit((x^2+x-6)/(x-2),x,2)
H: Factor the top.
S: $\frac{(x-2)(x+3)}{x-2}=x+3$, and this goes to 5.

Q: What is the derivative of $\ln(3x^2+2)$?
A: 6x/(3x^2+2) := diff(log(3*x^2+2),x) !expr
H: Derivative of the inside, divided by the inside.
S: $\frac{6x}{3x^2+2}$

Q: Work out $\displaystyle\int_0^1 x(x^2+1)^3\,dx$. Give a fraction.
A: 15/8 := integrate(x*(x^2+1)^3,(x,0,1)) !fraction
H: $u=x^2+1$ goes from 1 to 2.
S: $\frac{1}{2}\int_1^2 u^3\,du=\frac{1}{2}\cdot\frac{16-1}{4}=\frac{15}{8}$

Q: Waiting times are exponential with the rate $\lambda=0.25$ in a minute. What is the probability of waiting longer than 8 minutes? Give three digits after the point.
A: 0.135 := exp(-2) !~0.0005 !decimal
H: $e^{-\lambda t}$
S: $e^{-0.25\times 8}=e^{-2}\approx 0.135$

Q: Four independent exponential waiting times are 1, 4, 4 and 3 minutes. Which $\lambda$ fits best? Give a fraction.
A: 1/3 := 4/(1+4+4+3) !fraction
H: 1 divided by the mean.
S: The mean is $\frac{12}{4}=3$, so $\lambda=\frac{1}{3}$.

Q: $f(x,y)=cxy$ is a density on the square from 0 to 2. Find $c$.
A: 1/4 := 1/integrate(x*y,(x,0,2),(y,0,2))
H: $\int_0^2 x\,dx=2$
S: The volume is $c\cdot 2\cdot 2=4c$, so $c=\frac{1}{4}$.

Q: What is $1+\frac{1}{3}+\frac{1}{9}+\dots$?
A: 1.5 := 1/(1-1/3)
H: $\frac{a}{1-r}$
S: $\frac{1}{1-\frac{1}{3}}=\frac{3}{2}$

Q: The gradient is $(5,12)$. What is the steepest slope at this place?
A: 13 := sqrt(5^2+12^2)
H: It is the length of the gradient.
S: $\sqrt{25+144}=\sqrt{169}=13$
W: 17 :: You added the two slopes. Take the length.

Q: In which direction does a function of two variables fall fastest?
A: [ ] In the direction of the gradient :: This is the steepest way up.
A: [x] Against the gradient :: Yes. Turn the signs around.
A: [ ] Along the contour line :: There the height does not change.
S: The gradient points up as steeply as possible. The way down is the opposite.
:::

## Common mistakes

::: mistakes
More than half of the waiting times are longer than the mean. => About 63% are shorter: $1-e^{-1}\approx 0.63$. A few very long ones pull the mean up.
Mixing up the two lists. => Check an integral by taking the derivative of your answer.
:::

## On your own

::: own
Q: A model has the error $E(w)=\frac{1}{2}(3w-6)^2+\frac{1}{2}(w-4)^2$. For which $w$ is the error smallest? Give a decimal number.
A: 2.2 := 22/10 !decimal
S: Chain rule: $E'(w)=3(3w-6)+(w-4)=10w-22$.
S: $10w-22=0$ gives $w=2.2$.
S: $E''(w)=10$ is positive, so this is a bottom. The best $w$ lies between 2 and 4, the best values of the two parts alone.
:::

## Explain it yourself

::: tell
Q: Explain to somebody who has never heard of calculus what a derivative and an integral are, and how they belong together. Use a car.
S: The derivative says how fast something changes: from the distance you get the speed.
S: The integral adds up many small pieces: from the speed you get the distance.
S: Each one undoes the other. Only the starting point is lost, and this is the $+C$.
:::
