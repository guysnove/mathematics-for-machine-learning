---
title: Integration by Substitution
idea: Give the inside a new name, and the chain rule runs backwards.
needs: ["4.11"]
terms:
  substitution: "Replacing an inner function by a new variable u, together with dx."
---
Some integrals look terrible, such as $\int 2x(x^2+1)^5\,dx$. You could multiply out the fifth power and get a very long polynomial. Or you notice something: $2x$ is exactly the derivative of $x^2+1$. Then it takes two lines.

## The chain rule, backwards

::: why undo the chain rule
The chain rule says: the derivative of $F(g(x))$ is $F'(g(x))\cdot g'(x)$. So when you see a function of an inside **times the derivative of that inside**, you can go back.
:::

Give the inside a new name:

$$u=x^2+1\qquad\frac{du}{dx}=2x\qquad du=2x\,dx$$

Now replace everything:

$$\int(x^2+1)^5\cdot 2x\,dx=\int u^5\,du=\frac{u^6}{6}+C=\frac{(x^2+1)^6}{6}+C$$

This is **substitution**.

::: rule Substitution
1. Choose $u$, an inside part whose derivative is also there (up to a constant factor).
2. Write $du=g'(x)\,dx$.
3. Replace every $x$. No $x$ may be left.
4. Integrate, and put the inside back.
:::

::: ask
Q: Find an antiderivative of $3x^2(x^3+1)^4$, without the $C$.
A: (x^3+1)^5/5 := (x^3+1)^5/5 !expr
H: $u=x^3+1$. What is $du$?
S: $du=3x^2\,dx$, so the integral is $\int u^4\,du=\frac{u^5}{5}$.
S: Put it back: $\frac{(x^3+1)^5}{5}$.
:::

If only a constant factor is missing, repair it. For $\int x\,e^{x^2}\,dx$, take $u=x^2$ and $du=2x\,dx$. So $x\,dx=\frac{1}{2}du$, and the result is $\frac{1}{2}e^{x^2}+C$.

## Change the ends too

With ends, you don't have to go back to $x$. Change the ends instead.

$$\int_0^1 2x(x^2+1)^3\,dx=\int_1^2 u^3\,du=\frac{2^4-1^4}{4}=\frac{15}{4}$$

When $x$ goes from 0 to 1, $u=x^2+1$ goes from 1 to 2.

::: sim usub
Two shapes, one area
Move the right end. The two pictures look different. Compare their areas. Why must the right picture start at 1 and not at 0?
:::

## A logarithm hides here

If the top is the derivative of the bottom, the answer is $\ln|\text{bottom}|+C$, as long as the bottom does not become 0:

$$\int\frac{2x}{x^2+1}\,dx=\ln(x^2+1)+C$$

## Worked examples

::: example With ends
Q: Work out $\int_0^2 x\,e^{x^2}\,dx$.
S: $u=x^2$, $du=2x\,dx$. The ends 0 and 2 become 0 and 4.
S: $\frac{1}{2}\int_0^4 e^u\,du=\frac{1}{2}(e^4-1)$
S: $\frac{1}{2}(54.598-1)\approx 26.80$
A: $\frac{1}{2}(e^4-1)\approx 26.80$.
:::

::: example A long wait
Q: Waiting times are exponential with the rate $\lambda=0.5$ in a minute. What is the probability of waiting longer than 4 minutes?
S: $\int_4^{\infty}0.5\,e^{-0.5x}\,dx$. Take $u=0.5x$, so $du=0.5\,dx$. The start becomes 2.
S: The end $\infty$ means: stop at some large $b$, and let $b$ grow. $\int_2^b e^{-u}\,du=e^{-2}-e^{-b}$, and $e^{-b}$ goes to 0. So $e^{-2}$ is left. (More about this in [[4.13]].)
A: $e^{-2}\approx 0.135$, about 14%.
:::

::: example Something is left over
Q: Find $\int x\sqrt{x+1}\,dx$.
S: Take $u=x+1$, so $du=dx$. The root becomes $\sqrt{u}$. But an $x$ is left over.
S: No $x$ may be left. Go back: $x=u-1$.
S: $\int(u-1)\sqrt{u}\,du=\int\left(u^{3/2}-u^{1/2}\right)du$
S: Power rule: $\frac{2}{5}u^{5/2}-\frac{2}{3}u^{3/2}+C$. Put $x+1$ back in.
A: $\frac{2}{5}(x+1)^{5/2}-\frac{2}{3}(x+1)^{3/2}+C$.
:::

%% integrate(2*x*(x**2+1)**3,(x,0,1)) == 15/4
%% integrate(x*exp(x**2),(x,0,2)) == (exp(4)-1)/2
%% (exp(4)-1)/2 ~ 26.80
%% exp(-2) ~ 0.135
%% diff((x**2+1)**6/6,x) == 2*x*(x**2+1)**5

## In machine learning

::: note
In the next lessons you will change variables in probabilities. Some models that create pictures work by stretching and bending a simple cloud of random points until it has the right shape. Substitution tells them how the density changes. They are called normalizing flows.
:::

## Practice

::: practice
Q: Find an antiderivative of $2x(x^2-5)^3$, without the $C$.
A: (x^2-5)^4/4 := (x^2-5)^4/4 !expr
H: $u=x^2-5$
S: $\int u^3\,du=\frac{u^4}{4}$, so $\frac{(x^2-5)^4}{4}$.

Q: Find an antiderivative of $x^2(x^3+2)^6$, without the $C$.
A: (x^3+2)^7/21 := (x^3+2)^7/21 !expr
H: $du=3x^2\,dx$. You have only $x^2\,dx$, so a factor $\frac{1}{3}$ appears.
S: $\frac{1}{3}\cdot\frac{u^7}{7}=\frac{(x^3+2)^7}{21}$

Q: Find an antiderivative of $\frac{4x}{x^2+9}$, without the $C$.
A: 2ln(x^2+9) := 2*log(x^2+9) !expr
H: The derivative of the bottom is $2x$. The top is two times that.
S: $2\ln(x^2+9)$

Q: Work out $\displaystyle\int_0^2 x(x^2+1)^2\,dx$. Give a fraction.
A: 62/3 := integrate(x*(x^2+1)^2,(x,0,2)) !simplest
H: The new ends are 1 and 5.
S: $\frac{1}{2}\int_1^5 u^2\,du=\frac{1}{2}\cdot\frac{125-1}{3}=\frac{62}{3}$

Q: You choose $u=x^2+1$ for an integral from $x=1$ to $x=3$. What are the new ends?
A: 2, 10 := [1+1,9+1] !list
H: Put both old ends into $x^2+1$.
S: $1^2+1=2$ and $3^2+1=10$.

Q: For which integral does $u=x^2$ work well?
A: [ ] $\int e^{x^2}\,dx$ :: The derivative $2x$ is missing, and it is not a constant factor.
A: [x] $\int x\,e^{x^2}\,dx$ :: Yes. The factor $x$ is there, and only the constant 2 is missing.
A: [ ] $\int x^2 e^x\,dx$ :: Here $x^2$ is not inside another function.
S: You need the derivative of the inside as a factor. For $x^2$ that is $2x$, up to a constant.
:::

## Common mistakes

::: mistakes
Leaving an $x$ next to a $u$. => Replace everything, or choose another $u$.
Keeping the old ends after the change. => The ends must be values of $u$.
:::

## On your own

::: own
Q: You know that $\int_0^4 f(x)\,dx=10$. What is $\int_0^2 f(2x)\,dx$?
A: 5 := 10/2
S: Take $u=2x$. Then $du=2\,dx$, so $dx=\frac{1}{2}du$.
S: The ends 0 and 2 become 0 and 4.
S: $\frac{1}{2}\int_0^4 f(u)\,du=\frac{1}{2}\times 10=5$.
S: As a picture: $f(2x)$ is the same curve, pressed together to half of the width. So the area is half as large.
:::

## Explain it yourself

::: tell
Q: How do you see that substitution will help with an integral? And why must you change the ends as well?
S: You look for an inside part whose derivative also stands there, up to a constant factor.
S: Then the integral is a chain rule read backwards.
S: The old ends are values of $x$. After the change you integrate over $u$, so you need the values of $u$ that belong to them.
:::
