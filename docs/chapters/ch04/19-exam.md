---
title: Chapter Exam
idea: 20 questions, 84 points. The most important exam before machine learning.
needs: ["4.18"]
exam: true
---
Take paper, a pencil and a calculator with $e$ and $\ln$. Plan about 60 minutes. Type powers as x^2 and exponentials as e^(2x), with brackets. For antiderivatives, leave out the $C$.

## Part A: short questions

::: exam
Q: Find $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}$.
A: 6 := limit((x^2-9)/(x-3),x,3)
S: Cancel $x-3$. What is left is $x+3$, which goes to 6. See [[4.1]].
P: 2

Q: Find the derivative of $5x^4-3x+2$.
A: 20x^3-3 := diff(5*x^4-3*x+2,x) !expr
S: Term by term: $20x^3-3$. See [[4.4]].
P: 2

Q: Find the derivative of $e^{3x}$.
A: 3e^(3x) := diff(exp(3*x),x) !expr
S: Chain rule: $3e^{3x}$. See [[4.5]].
P: 2

Q: Find $\frac{\partial f}{\partial y}$ for $f(x,y)=xy^2$.
A: 2xy := diff(x*y^2,y) !expr
S: $x$ stands still: $2xy$. See [[4.7]].
P: 2

Q: Work out $\displaystyle\int_0^3 2x\,dx$.
A: 9 := integrate(2*x,(x,0,3))
S: $3^2-0^2=9$. See [[4.10]].
P: 2

Q: Find an antiderivative of $6x^2$.
A: 2x^3 := integrate(6*x^2,x) !expr
S: $\frac{6x^3}{3}=2x^3$. See [[4.11]].
P: 2

Q: What is $1+\frac{1}{2}+\frac{1}{4}+\dots$?
A: 2 := 1/(1-1/2)
S: $\frac{1}{1-\frac{1}{2}}=2$. See [[4.16]].
P: 2

Q: At which $x$ is $x^2-8x+3$ lowest?
A: $x=$ || 4 := 8/2
S: $2x-8=0$ gives $x=4$. See [[4.9]].
P: 2

Q: What is true for $|x|$ at 0?
A: [ ] It is not continuous. :: You can draw it without lifting the pencil.
A: [x] It is continuous, but it has no derivative. :: Yes. There is a corner.
A: [ ] It has the derivative 0. :: The slopes are $-1$ on the left and 1 on the right.
S: There is no hole or jump, but there is a corner. See [[4.3]].
P: 2

Q: Find the derivative of $\sin(5x)$.
A: 5cos(5x) := diff(sin(5*x),x) !expr
S: The sine becomes a cosine, and the inside has the derivative 5. See [[4.6]].
P: 2

Q: The gradient is $(4,-1)$. What is the slope in the direction $(0.6,0.8)$?
A: 1.6 := 4*0.6-1*0.8
S: $4\times 0.6-1\times 0.8=2.4-0.8=1.6$. See [[4.8]].
P: 2

Q: The mean is 50 and the standard deviation is 4. Find the z-score of 56.
A: 1.5 := (56-50)/4
S: $\frac{56-50}{4}=1.5$. See [[4.15]].
P: 2
:::

## Part B: several steps

::: exam
Q: Find the slope of $(x^2+1)e^{2x}$ at $x=0$.
A: 2 := diff((x^2+1)*exp(2*x),x).subs(x,0)
S: Product rule: $2x\,e^{2x}+(x^2+1)\cdot 2e^{2x}$. At 0: $0+1\times 2=2$. See [[4.4]].
P: 5

Q: Look at $x^3-3x^2$ for $-1\le x\le 4$.
A: Highest value || 16 := 64-48
A: Lowest value || -4 := 8-12
S: The derivative $3x(x-2)$ is 0 at 0 and 2. Values: $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(4)=16$. See [[4.9]].
P: 5

Q: Work out $\displaystyle\int_0^1 2x(x^2+1)^4\,dx$. Give a fraction.
A: 31/5 := integrate(2*x*(x^2+1)^4,(x,0,1)) !fraction
S: $u=x^2+1$ goes from 1 to 2: $\frac{2^5-1}{5}=\frac{31}{5}$. See [[4.12]].
P: 5

Q: $f(x)=c(1-x^2)$ is a density for $-1\le x\le 1$.
A: $c=$ || 3/4 := 1/integrate(1-x^2,(x,-1,1))
A: $P(0\le X\le 1)$ || 1/2 := integrate(3*(1-x^2)/4,(x,0,1))
S: $\int_{-1}^1(1-x^2)\,dx=2-\frac{2}{3}=\frac{4}{3}$, so $c=\frac{3}{4}$.
S: The density is the same on both sides of 0, so half of it lies on the right. See [[4.10]].
P: 5

Q: Each try succeeds with probability $\frac{1}{4}$, independently.
A: Probability of the first success in try 2, as a fraction || 3/16 := (3/4)*(1/4) !fraction
A: Mean number of tries || 4 := 4
S: $\frac{3}{4}\times\frac{1}{4}=\frac{3}{16}$, and the mean is $\frac{1}{p}=4$. See [[4.16]].
P: 5
:::

## Part C: longer problems

::: exam
Q: Waiting times have the density $\frac{1}{3}e^{-x/3}$ for $x\ge 0$ (in minutes). Give decimals with three digits after the point.
A: Probability of waiting longer than 6 minutes || 0.135 := exp(-2) !~0.0005 !decimal
A: Probability of at most 3 minutes || 0.632 := 1-exp(-1) !~0.0005 !decimal
A: Mean waiting time || 3 := integrate(x*exp(-x/3)/3,(x,0,oo)) !uminutes
A: Half of all waits are shorter than this time || 2.079 := 3*log(2) !~0.0005 !uminutes !decimal
S: $e^{-6/3}=e^{-2}\approx 0.135$ and $1-e^{-1}\approx 0.632$.
S: The mean is $\frac{1}{\lambda}=3$.
S: $1-e^{-t/3}=\frac{1}{2}$ gives $t=3\ln 2\approx 2.079$. See [[4.18]].
P: 12

Q: You see 6 heads in 15 throws. The log-likelihood is $\ell(p)=6\ln p+9\ln(1-p)$.
A: Its derivative at $p=0.5$ || -6 := 6/0.5-9/0.5
A: The best guess for $p$ || 0.4 := 6/15
S: $\ell'(p)=\frac{6}{p}-\frac{9}{1-p}$. At 0.5: $12-18=-6$, so a smaller $p$ is better.
S: $\frac{6}{p}=\frac{9}{1-p}$ gives $6-6p=9p$, so $p=0.4$. See [[4.5]].
P: 11

Q: Use Taylor polynomials.
A: Estimate $\ln 1.2$ with $x-\frac{x^2}{2}+\frac{x^3}{3}$, four digits after the point || 0.1827 := 0.2-0.02+0.008/3 !~0.00005 !decimal
A: Estimate $\sqrt{9.6}$ with the tangent at 9 || 3.1 := 3+0.6/6
A: $X$ has the mean 9 and the standard deviation 0.6. Rough standard deviation of $\sqrt{X}$ || 0.1 := 0.6/6
S: $0.2-0.02+0.00267\approx 0.1827$. The true value is about 0.1823.
S: The slope of $\sqrt{x}$ at 9 is $\frac{1}{6}$. So $3+0.1=3.1$, and the spread is $\frac{0.6}{6}=0.1$. See [[4.17]].
P: 12
:::

%% integrate(1-x**2,(x,-1,1)) == 4/3
%% log(1.2) ~ 0.1823
