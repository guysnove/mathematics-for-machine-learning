---
title: Antiderivatives
idea: Go from the derivative back to the function, and don't forget the constant.
needs: ["4.10", "4.5"]
terms:
  indefinite integral: "All antiderivatives of a function, written with + C."
  constant of integration: "The number C. Its value can't be seen in the derivative."
  distribution function: "F(x), the probability of a value up to x. Also called the CDF."
---
Someone tells you: "I drove at exactly 60 kilometers an hour for two hours." Do you know where she is now? You know how far she drove. But you don't know where she started. A derivative keeps the change and forgets the start.

## Backwards

$x^2$ has the derivative $2x$. But so does $x^2+5$, and so does $x^2-3$. All of them are antiderivatives of $2x$.

::: sim family
A whole family
Change the constant C. At the same x, all curves have the same slope. Why can the derivative not tell them apart?
:::

So we write all of them at once:

$$\int 2x\,dx=x^2+C$$

An integral without ends is an **indefinite integral**. The letter $C$ is the **constant of integration**.

::: why why there is nothing but a constant
Could $2x$ have another antiderivative that looks completely different from $x^2+C$? Suppose $F$ and $G$ both have the derivative $2x$. Then their difference $F-G$ has the derivative $2x-2x=0$ everywhere. A function whose slope is 0 everywhere never goes up and never goes down. On an interval without gaps, it must be a constant. So $F$ and $G$ differ only by a constant.

The rules in the next box are easy to check. For example, the derivative of $\frac{x^{n+1}}{n+1}$ is $\frac{(n+1)x^n}{n+1}=x^n$.
:::

::: rule Antiderivatives
$\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$, if $n$ is not $-1$

$\displaystyle\int\frac{1}{x}\,dx=\ln|x|+C$

$\displaystyle\int e^{kx}\,dx=\frac{1}{k}e^{kx}+C$, if $k$ is not 0
:::

You can always check: take the derivative of your answer. You must get back the function you started with.

::: ask
Q: Find an antiderivative of $x^7$. Leave out the $C$.
A: x^8/8 := integrate(x^7,x) !expr
H: Raise the exponent by 1. Then divide by the new exponent.
S: $\frac{x^8}{8}$. Check: its derivative is $\frac{8x^7}{8}=x^7$.
:::

## Find the constant

If you know one point, you can find $C$. Suppose $F'(x)=2x+1$ and $F(0)=3$. Then $F(x)=x^2+x+C$. Put in 0: $C=3$.

## From density to distribution function

Take a density $f$. The **distribution function** $F(x)$ is the area up to $x$. It is the probability of a value that is at most $x$. For $f(x)=3x^2$ on 0 to 1, it is $F(x)=x^3$ there. So $P(X\le\frac{1}{2})=\frac{1}{8}$.

An important example is the **exponential distribution**. It is a **model** for waiting times. It fits when calls come independently of each other, always at the same rate of $\lambda$ calls in a minute, and when it does not matter how long you have waited already. ($\lambda$ is the Greek letter lambda, and here it is above 0.)

The average alone does not tell you which model is right. Think of two call centers, both with a gap of 2 minutes on average. In the first one, each gap is either 1 minute or 3 minutes. You never wait longer than 4 minutes. In the second one, the gaps follow the exponential distribution. There you wait longer than 4 minutes in about 14% of the cases. So first choose the model, and then calculate. In this book, "exponential waiting times" tells you the choice.

$$f(x)=\lambda e^{-\lambda x}\qquad F(x)=1-e^{-\lambda x}\qquad\text{for }x\ge 0$$

Below 0 both are 0, because you can't wait a negative time. $F$ comes from $f$ by adding up the area from 0 to $x$. An antiderivative of $\lambda e^{-\lambda t}$ is $-e^{-\lambda t}$, so

$$F(x)=-e^{-\lambda x}-(-e^{0})=1-e^{-\lambda x}$$

## Worked examples

::: example Check by going forward
Q: Find $\int(4x^3-6x+7)\,dx$.
S: Term by term: $x^4$, $-3x^2$, $7x$.
S: Check: the derivative of $x^4-3x^2+7x$ is $4x^3-6x+7$.
A: $x^4-3x^2+7x+C$.
:::

::: example A moving ball
Q: A ball has the speed $10-2t$ meters in a second. It starts at 0. Where is it after 5 seconds?
S: The place is an antiderivative of the speed: $s(t)=10t-t^2+C$.
S: $s(0)=0$ gives $C=0$.
S: $s(5)=50-25=25$
A: At 25 meters.
:::

::: example Brake in time
Q: A car drives at 20 meters in a second. Then it brakes, and every second it gets 5 meters a second slower. How many seconds does it need to stop? How far does it still go?
S: Speed after $t$ seconds: $v(t)=20-5t$.
S: It stops when $20-5t=0$, so at $t=4$.
S: The place is an antiderivative of the speed: $s(t)=20t-\frac{5t^2}{2}+C$. With $s(0)=0$ we get $C=0$.
S: $s(4)=80-40=40$
A: 4 seconds and 40 meters. At double the speed it would be 8 seconds and 160 meters, four times as far.
:::

%% integrate(4*x**3-6*x+7,x) == x**4-3*x**2+7*x
%% diff(exp(-2*x)*(-1/2),x) == exp(-2*x)
%% integrate(2*t+3,(t,0,4)) == 28
%% integrate(c*(2-x),(x,0,2)) == 2*c
%% diff(1-exp(-lam*x),x) == lam*exp(-lam*x)

## In machine learning

::: note
You will often see a formula with a strange number in front, such as $\frac{1}{\sqrt{2\pi}}$. Its only job is to make the whole area 1. It is called a normalizing constant.
:::

## Practice

::: practice
Q: Find an antiderivative of $5x^4-8x^3+2$, without the $C$.
A: x^5-2x^4+2x := integrate(5*x^4-8*x^3+2,x) !expr
H: Work term by term.
S: $x^5-2x^4+2x$

Q: Find an antiderivative of $e^{4x}$, without the $C$.
A: e^(4x)/4 := integrate(exp(4*x),x) !expr
H: What must you divide by to undo the chain rule?
S: $\frac{1}{4}e^{4x}$. Check: its derivative is $\frac{4}{4}e^{4x}$.

Q: $F'(x)=4x-3$ and $F(2)=1$. Find $F(x)$.
A: $F(x)=$ || 2x^2-3x-1 := 2*x^2-3*x-1 !expr
H: First find $F$ with a $C$. Then put in 2.
S: $F(x)=2x^2-3x+C$, and $F(2)=8-6+C=1$ gives $C=-1$.

Q: Water flows in at $2t+3$ liters a minute. How much comes in during the first 4 minutes?
A: 28 := integrate(2*t+3,(t,0,4)) !uliters
H: Integrate from 0 to 4.
S: $t^2+3t$ at 4 is $16+12=28$.

Q: For which $c$ is $c(2-x)$ on 0 to 2 a density?
A: $c=$ || 0.5 := 1/integrate(2-x,(x,0,2))
H: The whole area must be 1.
S: The area under $2-x$ is a triangle with the area 2. So $c=0.5$.

Q: Why does the power rule for integrals not work for $\frac{1}{x}$?
A: [ ] $\frac{1}{x}$ has no antiderivative. :: It has one: the natural logarithm.
A: [x] $n=-1$ would make the bottom $n+1$ zero. :: Yes. You can't divide by 0, so another function is needed.
A: [ ] $\frac{1}{x}$ is not a power. :: It is $x^{-1}$.
S: $\frac{1}{x}=x^{-1}$, and $-1+1=0$. The antiderivative is $\ln|x|$.
:::

## Common mistakes

::: mistakes
Forgetting $+C$. => Without it, you name only one of endlessly many answers.
An antiderivative of $e^{2x}$ is $2e^{2x}$. => That is the derivative. The antiderivative is $\frac{1}{2}e^{2x}$.
:::

## On your own

::: own
Q: A curve goes through the point $(1,5)$. At every place its slope is $6x^2-4$. At which height does it cross the $y$-axis?
A: 7 := 5-(2-4)
S: Antiderivative of the slope: $F(x)=2x^3-4x+C$.
S: At $x=1$ the height is 5: $2-4+C=5$, so $C=7$.
S: The $y$-axis is at $x=0$: $F(0)=7$.
:::

## Explain it yourself

::: tell
Q: Why do you write $+C$ when you look for an antiderivative? And why can you leave it out when you work out $\int_1^3 2x\,dx$?
S: The derivative of a constant is 0. So $x^2$, $x^2+5$ and $x^2-3$ all have the derivative $2x$.
S: If you go backwards, you can't know which constant was there.
S: With ends you subtract two values of the same function: $(9+C)-(1+C)=8$. The $C$ cancels.
:::
