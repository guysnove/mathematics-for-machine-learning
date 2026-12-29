---
title: Rules for Derivatives
idea: A few rules replace the long way, and the chain rule is the one that machine learning needs most.
needs: ["4.3", "2.9"]
terms:
  power rule: "The derivative of xⁿ is n·xⁿ⁻¹."
  product rule: "The derivative of f·g is f′·g + f·g′."
  chain rule: "The derivative of an outer function times the derivative of the inner one."
---
Nobody works out derivatives with the definition every time. People did it once, found patterns, and wrote them down as rules. Five rules are enough for almost everything in this book.

## The simple rules

::: rule Powers, sums and factors
The derivative of a constant is 0.

The derivative of $x^n$ is $n\,x^{n-1}$. This is the **power rule**.

A constant factor stays: the derivative of $c\,f$ is $c\,f'$.

A sum is done term by term: the derivative of $f+g$ is $f'+g'$.
:::

So the derivative of $3x^4-5x^2+7x-2$ is $12x^3-10x+7$.

The power rule also works for negative exponents and for roots. Write them as powers first:

- $\frac{1}{x}=x^{-1}$, so its derivative is $-x^{-2}=-\frac{1}{x^2}$.
- $\sqrt{x}=x^{1/2}$, so its derivative is $\frac{1}{2}x^{-1/2}=\frac{1}{2\sqrt{x}}$, for $x>0$.

::: ask
Q: What is the derivative of $5x^6-2x^3+x-9$?
A: 30x^5-6x^2+1 := diff(5*x^6-2*x^3+x-9,x) !expr
H: Bring the exponent down as a factor, and lower the exponent by 1.
S: $5\times 6=30$, $2\times 3=6$. The derivative of $x$ is 1, and the 9 disappears.
S: $30x^5-6x^2+1$
:::

## Products

What about $f\cdot g$? It is **not** $f'\cdot g'$. Think of a rectangle whose two sides both grow a little.

::: sim grow
A rectangle grows
Make the growth smaller and smaller. Which parts of the new area remain important? What happens to the pink corner?
:::

The new area has a strip on the right and a strip on top. The corner becomes too small to matter. This is the idea behind the **product rule**.

::: rule Product rule and quotient rule
$(f\,g)'=f'\,g+f\,g'$

$\left(\dfrac{f}{g}\right)'=\dfrac{f'\,g-f\,g'}{g^2}$, where $g$ is not 0
:::

## A function inside a function

Now the **chain rule**. Suppose $u$ grows 2 times as fast as $x$, and $y$ grows 3 times as fast as $u$. Then $y$ grows $2\times 3=6$ times as fast as $x$. Speeds in a chain multiply.

::: sim gears
Speeds multiply
Change the two speeds. Why must you multiply them and not add them?
:::

::: rule Chain rule
If $y=f(u)$ and $u=g(x)$, then

$$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$$

In words: the derivative of the outside, with the inside left alone, times the derivative of the inside.
:::

For $(3x+1)^5$, the outside is $u^5$ and the inside is $3x+1$. So the derivative is $5(3x+1)^4\cdot 3=15(3x+1)^4$.

::: note Where this leads
A deep network is a chain of functions: layer after layer. To find out how one number in the first layer changes the error at the end, you multiply the derivatives along the chain. This is called backpropagation. It is the chain rule, used millions of times. [[6.3]] is about it.
:::

::: example Product rule
Q: Find the derivative of $(2x-1)(x^2+3)$.
S: $f=2x-1$ has $f'=2$. $g=x^2+3$ has $g'=2x$.
S: $f'g+fg'=2(x^2+3)+(2x-1)2x$
S: $=2x^2+6+4x^2-2x$
A: $6x^2-2x+6$.
:::

::: example The mean makes the error smallest
Q: The data are 2, 4 and 9. For a guess $m$, the sum of the squared errors is $S(m)=(2-m)^2+(4-m)^2+(9-m)^2$. For which $m$ is the slope of $S$ zero?
S: Chain rule for each term: the derivative of $(2-m)^2$ is $2(2-m)\cdot(-1)$.
S: Together: $S'(m)=-2(2-m)-2(4-m)-2(9-m)=-30+6m$.
S: $-30+6m=0$ gives $m=5$.
S: Below 5 the slope is negative, and above 5 it is positive. So $S$ falls first and then rises, and $m=5$ is the lowest point.
A: $m=5$, and that is the mean of the data. So the mean is the guess with the smallest squared error.
:::

%% expand(diff((2*x-1)*(x**2+3),x)) == 6*x**2-2*x+6
%% solve(diff((2-m)**2+(4-m)**2+(9-m)**2,m),m) == [5]
%% diff((3*x+1)**5,x) == 15*(3*x+1)**4
%% diff(sqrt(x**2+1),x) == x/sqrt(x**2+1)
%% diff((x+2)/(x-2),x) == -4/(x-2)**2

## Practice

::: practice
Q: What is the derivative of $4x^3-7x+2$?
A: 12x^2-7 := diff(4*x^3-7*x+2,x) !expr
H: Work term by term.
S: $12x^2-7$

Q: What is the derivative of $\frac{4}{x^2}$? Write it with a power or a fraction.
A: -8/x^3 := diff(4/x^2,x) !expr
H: $\frac{4}{x^2}=4x^{-2}$
S: $4\cdot(-2)x^{-3}=-\frac{8}{x^3}$

Q: What is the derivative of $(5x-2)^4$?
A: 20(5x-2)^3 := diff((5*x-2)^4,x) !expr
H: Outside: a fourth power. Inside: $5x-2$.
S: $4(5x-2)^3\cdot 5=20(5x-2)^3$

Q: What is the slope of $\sqrt{4x+1}$ at $x=2$? Give a fraction.
A: 2/3 := diff(sqrt(4*x+1),x).subs(x,2) !simplest
H: The derivative is $\frac{1}{2\sqrt{4x+1}}\cdot 4$.
S: $\frac{2}{\sqrt{4x+1}}$, and at 2 this is $\frac{2}{\sqrt{9}}=\frac{2}{3}$.
W: 1/6 :: You forgot the derivative of the inside, which is 4.

Q: What is the slope of $\frac{x+2}{x-2}$ at $x=4$?
A: -1 := diff((x+2)/(x-2),x).subs(x,4)
H: Use the quotient rule.
S: $\frac{1\cdot(x-2)-(x+2)\cdot 1}{(x-2)^2}=\frac{-4}{(x-2)^2}$
S: At 4: $\frac{-4}{4}=-1$.

Q: $y$ grows 4 times as fast as $u$. $u$ falls 3 times as fast as $x$ grows. What is $\frac{dy}{dx}$?
A: -12 := 4*(-3)
H: $u$ falls, so its derivative is negative.
S: $4\times(-3)=-12$
W: 1 :: Speeds in a chain multiply. They don't add.
:::

## Common mistakes

::: mistakes
The derivative of $f\cdot g$ is $f'\cdot g'$. => It is $f'g+fg'$.
The derivative of $(3x+1)^5$ is $5(3x+1)^4$. => The inside has the derivative 3: $15(3x+1)^4$.
:::
