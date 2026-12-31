---
title: Taylor Series
idea: Near a point, a smooth function usually looks like a simple polynomial.
needs: ["4.16", "4.6", "4.9"]
terms:
  Taylor polynomial: "A polynomial that has the same value and the same first derivatives as a function at one point."
  Taylor series: "The Taylor polynomial with endlessly many terms."
  delta method: "A quick way to estimate the spread of g(X) with the help of the derivative of g."
---
How does a calculator know $e^{0.1}$? It can add and multiply, but there is no wire inside for $e$. The secret is that a polynomial, which is only adding and multiplying, can copy $e^x$ so well that you don't see the difference.

## Copy the function near one point

You already know the first copy: the tangent line. It has the same height and the same slope. Now add a term with $x^2$, so that the bend fits too. Then a term with $x^3$, and so on.

::: sim taylor
A better and better copy
Raise the highest power. The yellow polynomial follows the white curve further and further. Then try ln(1 + x) and look at the right side.
:::

A **Taylor polynomial** with the highest power $n$ has the same value as the function at one point, and also the same first derivative, second derivative and so on, up to derivative $n$.

::: rule Taylor polynomial near 0
$$f(x)\approx f(0)+f'(0)\,x+\frac{f''(0)}{2!}x^2+\frac{f'''(0)}{3!}x^3+\dots+\frac{f^{(n)}(0)}{n!}x^n$$

The last term belongs to the highest power $n$.

Here $f''$ is the second derivative from [[4.9]], and $f'''$ is the third one: take the derivative three times. Near another point $a$, write $a$ instead of 0 and $x-a$ instead of $x$.
:::

::: why the factorials
Why the factorials? If you differentiate $x^3$ three times, you get $3\times 2\times 1=6=3!$. Dividing by $3!$ removes this factor.
:::

If you go on without an end, you get the **Taylor series**. All derivatives of $e^x$ at 0 are 1, so

$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\dots$$

::: ask
Q: Estimate $e^{0.1}$ with $1+x+\frac{x^2}{2}$.
A: 1.105 := 1+0.1+0.1^2/2
H: $0.1^2=0.01$
S: $1+0.1+0.005=1.105$. The true value is about 1.10517.
:::

Four more that you will meet:

- $\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\dots$, for $x$ above $-1$ and up to 1
- $\frac{1}{1-x}=1+x+x^2+\dots$, for $x$ between $-1$ and 1. This is the geometric series.
- $\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots$, for every $x$ in radians
- $\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots$, for every $x$ in radians

Why does the sine have only odd powers? Its derivatives are $\cos x$, $-\sin x$, $-\cos x$, $\sin x$, and then it starts again ([[4.6]]). At 0 they are 1, 0, $-1$, 0. So every second term is missing, and the signs change.

The copy is good near the point. Further away it usually gets worse. Outside the allowed values it can fail completely. For $x=2$, the terms of the series for $\ln(1+x)$ are $2,-2,\frac{8}{3},-4,\dots$ They grow, so the sum never settles down, although $\ln 3$ is a perfectly good number.

## How far can you trust it?

With a small step $h$, the error of the tangent line usually shrinks like $h^2$. If you make the step 10 times smaller, the error becomes about 100 times smaller. (If the second derivative is 0 at the point, it shrinks even faster.)

## Spread of a function

$X$ has the mean 4 and a small standard deviation of 0.2. What is the standard deviation of $\sqrt{X}$? Near 4, the root behaves like its tangent, with the slope $\frac{1}{2\sqrt{4}}=\frac{1}{4}$. So the spread is about $\frac{1}{4}\times 0.2=0.05$. This is the **delta method**: multiply the spread by the size of the slope.

## Worked examples

::: example Around another point
Q: Estimate $\sqrt{4.1}$ with a tangent line.
S: $f(x)=\sqrt{x}$ at $a=4$: $f(4)=2$ and $f'(4)=\frac{1}{4}$.
S: $2+\frac{1}{4}\times 0.1=2.025$
A: 2.025. The true value is about 2.02485.
:::

::: example Put something in
Q: Find the first terms of $e^{-x}$.
S: Take the series of $e^x$ and put $-x$ in the place of $x$.
S: $1+(-x)+\frac{(-x)^2}{2}+\frac{(-x)^3}{6}$
A: $1-x+\frac{x^2}{2}-\frac{x^3}{6}+\dots$
:::

::: example A limit with a series
Q: Find $\displaystyle\lim_{x\to 0}\frac{1-\cos x}{x^2}$.
S: Putting in 0 gives $\frac{0}{0}$. No factor can be canceled here. Use the series.
S: $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}-\dots$, so $1-\cos x=\frac{x^2}{2}-\frac{x^4}{24}+\dots$
S: Divide by $x^2$: $\frac{1}{2}-\frac{x^2}{24}+\dots$
S: When $x$ goes to 0, all terms with $x$ go to 0.
A: $\frac{1}{2}$.
:::

%% series(sin(x),x,0,6).removeO() == x-x**3/6+x**5/120
%% series(cos(x),x,0,5).removeO() == 1-x**2/2+x**4/24
%% sin(0.3) ~ 0.29552
%% exp(0.1) ~ 1.10517
%% sqrt(4.1) ~ 2.02485
%% series(exp(-x),x,0,4).removeO() == 1-x+x**2/2-x**3/6
%% series(log(1+x),x,0,4).removeO() == x-x**2/2+x**3/3
%% exp(-0.2) ~ 0.8187
%% log(1.05) ~ 0.04879

## In machine learning

::: note
Gradient descent uses the first Taylor term: it treats the landscape as a tilted plane and takes a small step down. That is why the step must be small: the copy is good only nearby. Faster methods use the second term as well. You will meet both in Chapter 6.
:::

## Practice

::: practice
Q: Estimate $e^{-0.2}$ with $1+x+\frac{x^2}{2}$.
A: 0.82 := 1-0.2+0.04/2
H: Put $-0.2$ in the place of $x$.
S: $1-0.2+0.02=0.82$. The true value is about 0.8187.
W: 1.22 :: This is the estimate for $e^{0.2}$.

Q: Estimate $\ln 1.05$ with the first two terms.
A: 0.04875 := 0.05-0.05^2/2
H: $x=0.05$ in $x-\frac{x^2}{2}$
S: $0.05-0.00125=0.04875$

Q: What is the term with $x^3$ in the series of $e^{2x}$? Give the number in front of $x^3$ as a fraction.
A: 4/3 := 2^3/factorial(3) !fraction
H: $\frac{(2x)^3}{6}$
S: $\frac{8x^3}{6}=\frac{4}{3}x^3$

Q: Estimate $\sqrt{9.3}$ with the tangent at 9.
A: 3.05 := 3+0.3/6
H: The slope of $\sqrt{x}$ at 9 is $\frac{1}{6}$.
S: $3+\frac{0.3}{6}=3.05$. The true value is about 3.0496.

Q: $X$ has the mean 5 and the standard deviation 0.3. What is roughly the standard deviation of $X^2$?
A: 3 := 2*5*0.3
H: The slope of $x^2$ at 5 is 10.
S: $10\times 0.3=3$

Q: Where is a Taylor polynomial at 0 most accurate?
A: [x] Close to 0 :: Yes. There it copies the value and the derivatives.
A: [ ] Far away from 0 :: There the copy usually drifts away from the function.
A: [ ] Everywhere equally :: Look at the experiment: the curves separate further out.
S: It is built from information at 0, so it is best close to 0.

Q: Estimate $\sin 0.3$ with $x-\frac{x^3}{6}$. Give four digits after the point.
A: 0.2955 := 0.3-0.3^3/6 !~0.00005 !decimal
H: $0.3^3=0.027$
S: $0.3-0.027\div 6=0.3-0.0045=0.2955$. The true value is about 0.29552.
:::

## Common mistakes

::: mistakes
Forgetting the factorials. => The term is $\frac{f'''(0)}{3!}x^3$, not $f'''(0)x^3$.
Using a copy at 0 for a value far away. => Choose a point close to the value you need.
:::

## On your own

::: own
Q: Estimate $\int_0^1 e^{-x^2}\,dx$. No formula with ordinary functions gives this area. Use the first four terms of the series: $e^u\approx 1+u+\frac{u^2}{2}+\frac{u^3}{6}$ with $u=-x^2$. Give three digits after the point.
A: 0.743 := 1-1/3+1/10-1/42 !~0.0006 !decimal
S: Put in $u=-x^2$: $1-x^2+\frac{x^4}{2}-\frac{x^6}{6}$.
S: Integrate each term from 0 to 1: $1-\frac{1}{3}+\frac{1}{10}-\frac{1}{42}\approx 0.743$.
S: The true value is about 0.747. Only four terms, and the error is less than 0.005.
:::

## Explain it yourself

::: tell
Q: Explain to a friend how a calculator can work out $e^{0.1}$ with only adding and multiplying. Why does it work so well for 0.1 and worse for 5?
S: Near 0 a polynomial can copy $e^x$. It has the same height, the same slope, the same bend, and so on.
S: The calculator puts 0.1 into the polynomial $1+x+\frac{x^2}{2}+\dots$
S: For 0.1 the terms get small very fast. For 5 they are large at first, so you need many more terms.
:::
