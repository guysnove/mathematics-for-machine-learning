---
title: Why Training Can Be Slow
idea: The steepest direction sets the limit for the step. The flattest direction has to wait.
needs: ["6.6", "5.17", "5.18"]
terms:
  contraction factor: "The number that the distance to the best point is multiplied by, at most, in each step. It must be below 1."
---
Two people train the same model with the same data. One of them measured the size of a flat in square meters, the other in square centimeters. The first training is done after a few steps. The second one still crawls after a thousand. Nothing is wrong with the computer. The valley has another shape, and one number tells you how bad it is.

## Every direction has its own factor

In [[6.6]] you had one weight and the valley $\frac{c}{2}w^2$. Each step multiplied $w$ by $1-\eta c$. Now take two weights and the bowl

$$f(x,y)=\tfrac{1}{2}\left(x^2+9y^2\right)$$

The gradient is $(x,9y)$. So one step gives

$$x_{\text{new}}=(1-\eta)\,x\qquad\text{and}\qquad y_{\text{new}}=(1-9\eta)\,y$$

There is one learning rate, but there are two factors. The direction $x$ is flat, and the direction $y$ is 9 times as steep. The size of each factor must be below 1.

- $\eta=0.05$: the factors are 0.95 and 0.55. The steep direction is nearly done after a few steps. The flat one hardly moves.
- $\eta=0.2$: the factors are 0.8 and $-0.8$. Both directions shrink equally fast.
- $\eta=0.25$: the factors are 0.75 and $-1.25$. The steep direction runs away.

So the steep direction forbids large steps, and the flat direction would need them.

::: sim valleyrate
One step size for two directions
Blue is the size of the factor in the flat direction, pink in the steep direction. The larger one decides how long you wait. Move η until the larger one is as small as possible. Then make the valley narrower.
:::

::: rule The safe step and the best step
Take a bowl with a fixed Hessian $H$ that is positive definite. Its smallest eigenvalue is $\lambda_{\min}$ and its largest is $\lambda_{\max}$. Use the same $\eta$ in every step.

- Gradient descent converges to the bottom from every start exactly when $0<\eta<\frac{2}{\lambda_{\max}}$.
- The best choice is $\eta=\frac{2}{\lambda_{\min}+\lambda_{\max}}$. Best means: best for the worst start. It makes the largest factor as small as possible.
- With this choice, every step multiplies the distance to the bottom by at most
$$\frac{\kappa-1}{\kappa+1}\qquad\text{with}\qquad\kappa=\frac{\lambda_{\max}}{\lambda_{\min}}$$
:::

This number is the **contraction factor**. The number $\kappa$ (kappa) is the condition number of $H$. You know it from [[5.18]] as the largest singular value divided by the smallest. For a symmetric positive definite matrix, the singular values are the eigenvalues.

For the bowl above: $\lambda_{\min}=1$, $\lambda_{\max}=9$ and $\kappa=9$. The step must stay below $\frac{2}{9}\approx 0.22$, the best one is $\frac{2}{10}=0.2$, and the contraction factor is $\frac{8}{10}=0.8$.

Why "for the worst start"? From a lucky start, another step can be faster. If you stand at $(0,1)$, the step $\eta=\frac{1}{9}$ takes you to the bottom at once, because $1-9\times\frac{1}{9}=0$. But from $(1,0)$ the same step has the factor $\frac{8}{9}$, and that is slower than 0.8. You don't know where you stand, so you choose the step that is safe for every start. In this lesson, "best" always means this.

::: why where the best step comes from
**The factors.** Let $\mathbf{e}$ be the arrow from the bottom to your point. For a bowl with the Hessian $H$, the gradient is $H\mathbf{e}$. So one step gives $\mathbf{e}_{\text{new}}=\mathbf{e}-\eta H\mathbf{e}$. Now write $\mathbf{e}$ as a mix of eigenvectors of $H$. The part with the eigenvalue $\lambda$ gets the factor $1-\eta\lambda$. So every bowl works like the simple one above, also if it lies at an angle. (Because $H$ is symmetric, you can choose eigenvectors that stand at right angles. So if every part shrinks at least by some factor, the whole length does too.)

**The limit.** Each factor must lie between $-1$ and 1. So $\eta\lambda<2$ for every eigenvalue. The largest one is the strictest.

**The best step.** Only the two extreme eigenvalues matter. The factor of the flat direction, $1-\eta\lambda_{\min}$, gets smaller when $\eta$ grows. For the steep direction, look at $\eta\lambda_{\max}-1$. It gets larger when $\eta$ grows. The size of the worst factor is always the larger one of these two numbers. It is smallest where they are equal:

$$1-\eta\lambda_{\min}=\eta\lambda_{\max}-1\qquad\text{so}\qquad\eta=\frac{2}{\lambda_{\min}+\lambda_{\max}}$$

Put this into $1-\eta\lambda_{\min}$, and you get $\frac{\lambda_{\max}-\lambda_{\min}}{\lambda_{\max}+\lambda_{\min}}$. Divide the top and the bottom by $\lambda_{\min}$, and it is $\frac{\kappa-1}{\kappa+1}$.
:::

::: ask
Q: A bowl has the eigenvalues 2 and 6. What is the best fixed learning rate?
A: 0.25 := 2/(2+6)
H: $\frac{2}{\lambda_{\min}+\lambda_{\max}}$
S: $\frac{2}{2+6}=0.25$
W: 1/3 :: This is the limit $\frac{2}{6}$. There the steep direction jumps back and forth forever.
:::

## What the condition number costs

How many steps do you need until the distance is only a thousandth of what it was? Use the best step, and solve $q^k=\frac{1}{1000}$ for $k$, where $q$ is the contraction factor. With logarithms, $k=\frac{\ln 1000}{-\ln q}$.

| $\kappa$ | contraction factor | steps for a thousandth |
|---|---|---|
| 1 | 0 | 1 |
| 3 | 0.5 | 10 |
| 9 | 0.8 | 31 |
| 99 | 0.98 | 342 |
| 999 | 0.998 | 3,451 |

A round bowl needs one step. For a large $\kappa$, ten times the condition number means about ten times the steps.

## Make the valley rounder

**Scale the features.** Take four flats and a model with two weights, one for the size and one for the age. Both columns have the mean 0:

$$X=\begin{pmatrix}1&10\\-1&10\\1&-10\\-1&-10\end{pmatrix}$$

With the loss $\frac{1}{2}\|X\mathbf{w}-\mathbf{y}\|^2$, the Hessian is $X^TX=\begin{pmatrix}4&0\\0&400\end{pmatrix}$. So $\kappa=100$. Now divide each column by its standard deviation, 1 and 10. The new Hessian is $\begin{pmatrix}4&0\\0&4\end{pmatrix}$, and $\kappa=1$. The learning rate $\frac{2}{8}=0.25$ now needs a single step. These are the z-scores from [[5.1]].

It does not always work so well. If two features say nearly the same thing, the valley stays narrow after scaling. With a correlation of 0.9, the eigenvalues are in the ratio of 1.9 to 0.1, and $\kappa$ is still 19.

**Use momentum.** On a bowl, with the best settings, momentum puts $\sqrt{\kappa}$ in the place of $\kappa$. In the long run, the factor for each step is then about $\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}$. For $\kappa=100$ this is 0.82 instead of 0.98. That is the difference between dozens of steps and hundreds.

## Worked examples

::: example Read off the eigenvalues
Q: Let $f(x,y)=x^2+3y^2$. Find the limit for $\eta$, the best $\eta$, and the contraction factor.
S: The Hessian is $\begin{pmatrix}2&0\\0&6\end{pmatrix}$. So $\lambda_{\min}=2$ and $\lambda_{\max}=6$.
S: Limit: $\frac{2}{6}=\frac{1}{3}$. Best: $\frac{2}{2+6}=0.25$.
S: $\kappa=\frac{6}{2}=3$, and $\frac{3-1}{3+1}=0.5$.
A: Below $\frac{1}{3}$, best at 0.25. Then each step cuts the distance at least in half.
:::

::: example A bowl that lies at an angle
Q: Let $f(x,y)=\frac{1}{2}(5x^2+8xy+5y^2)$. Which learning rates are safe? Which one is best? Take one step from $(1,1)$ with the best one.
S: The Hessian is $\begin{pmatrix}5&4\\4&5\end{pmatrix}$, with the trace 10 and the determinant 9. The eigenvalues are 1 and 9.
S: Safe: $0<\eta<\frac{2}{9}$. Best: $\frac{2}{10}=0.2$.
S: The gradient at $(1,1)$ is $(5+4,\ 4+5)=(9,9)$.
S: $(1,1)-0.2(9,9)=(-0.8,-0.8)$
A: Safe below $\frac{2}{9}$, best at 0.2. The step goes to $(-0.8,-0.8)$. The factor is $-0.8$, because $(1,1)$ is the steepest direction.
:::

::: example What scaling saves
Q: The Hessian of a loss is $\begin{pmatrix}4&0\\0&400\end{pmatrix}$. How many steps do you need with the best learning rate until the distance is surely at most a thousandth? What changes if scaling makes it $\begin{pmatrix}4&0\\0&4\end{pmatrix}$?
S: $\kappa=\frac{400}{4}=100$. The contraction factor is $\frac{99}{101}\approx 0.980$.
S: $k=\frac{\ln 1000}{-\ln\frac{99}{101}}\approx 345.4$. Round up to 346.
S: After scaling, $\kappa=1$ and the factor is $\frac{1-1}{1+1}=0$.
A: 346 steps before scaling, and one step after it.
:::

%% M([5,4],[4,5]).eigenvals() == {1:1,9:1}
%% V(1,1)-M([5,4],[4,5])*V(1,1)/5 == V(-4/5,-4/5)
%% log(1000)/-log(1/2) ~ 9.97
%% log(1000)/-log(4/5) ~ 30.96
%% log(1000)/-log(98/100) ~ 341.92
%% log(1000)/-log(998/1000) ~ 3450.42
%% log(1000)/-log(99/101) ~ 345.4
%% M([1,10],[-1,10],[1,-10],[-1,-10]).T*M([1,10],[-1,10],[1,-10],[-1,-10]) == M([4,0],[0,400])
%% M([1,9/10],[9/10,1]).eigenvals() == {19/10:1,1/10:1}
%% simplify(1-2*a/(a+b)-(b/a-1)/(b/a+1)) == 0
%% (sqrt(100)-1)/(sqrt(100)+1) ~ 0.82

## In machine learning

::: note
The loss of a neural network is not a perfect bowl, and its Hessian changes from place to place. But near a minimum with a positive definite Hessian it looks like one ([[6.2]]), so the same story holds there. That is why people scale the inputs, use momentum, and put layers into a network that rescale the numbers on the way (batch norm, layer norm). Adam ([[6.9]]) has a similar aim: it gives every weight its own step size.
:::

## Practice

::: practice
Q: Let $f(x,y)=\frac{1}{2}(x^2+4y^2)$, and $\eta=0.4$.
A: Factor for $x$ || 0.6 := 1-0.4*1
A: Factor for $y$ || -0.6 := 1-0.4*4
H: $1-\eta\lambda$ with $\lambda=1$ and $\lambda=4$.
S: $1-0.4\times 1=0.6$ and $1-0.4\times 4=-0.6$. Both have the same size, so this is the best step: $\frac{2}{1+4}=0.4$.

Q: The Hessian has the eigenvalues 1, 5 and 20. Below which learning rate does gradient descent reach the bottom from every start?
A: 0.1 := 2/20
H: Only the largest eigenvalue counts here.
S: $\frac{2}{20}=0.1$
W: 2 :: This uses the smallest eigenvalue. The steepest direction would explode.

Q: The Hessian has the eigenvalues 3 and 12.
A: Condition number || 4 := 12/3
A: Contraction factor with the best step || 0.6 := (4-1)/(4+1)
H: First divide the largest by the smallest.
S: $\kappa=\frac{12}{3}=4$ and $\frac{4-1}{4+1}=0.6$.

Q: A Hessian is $\begin{pmatrix}3&1\\1&3\end{pmatrix}$. Find the best fixed learning rate, as a fraction.
A: 1/3 := 2/6 !fraction
H: The trace is 6. Do you need the eigenvalues one by one?
S: The eigenvalues are 2 and 4. Their sum is 6, and for two weights this is simply the trace.
S: $\frac{2}{2+4}=\frac{1}{3}$

Q: You use $\eta$ far below the limit. Which part of the error disappears last?
A: [ ] The part in the steepest direction :: Its factor $1-\eta\lambda_{\max}$ is the smallest here.
A: [x] The part in the flattest direction :: Yes. Its factor $1-\eta\lambda_{\min}$ is closest to 1.
A: [ ] All parts disappear equally fast :: That would need equal eigenvalues.
S: A small eigenvalue gives a factor near 1. So this part shrinks slowly.

Q: You multiply the whole loss by 10. What happens to $\kappa$ and to the best learning rate?
A: [ ] Both become 10 times as large. :: $\kappa$ is a ratio. Try it with the eigenvalues 1 and 9.
A: [x] $\kappa$ stays the same, and the best learning rate becomes 10 times smaller. :: Yes. All eigenvalues grow by the same factor.
A: [ ] Nothing changes. :: The slopes are 10 times as steep now.
S: The eigenvalues become 10 times as large. In the ratio the 10 cancels. In $\frac{2}{\lambda_{\min}+\lambda_{\max}}$ it stays below the line.

Q: The best contraction factor is 0.9. How many steps do you need at least, so that the distance is surely at most a tenth?
A: 22 := ceiling(log(10)/-log(0.9))
H: Solve $0.9^k=0.1$. Then round up.
S: $k=\frac{\ln 0.1}{\ln 0.9}\approx 21.9$, so 22 steps.
W: 21 :: After 21 steps, about 0.109 is left. That is still a bit too much.
:::

## Common mistakes

::: mistakes
Choosing $\eta$ for the average direction. => The steepest direction sets the limit, even if only one weight is so steep.
A slow training always needs a larger learning rate. => In a narrow valley a larger one explodes. Scale the features, or use momentum.
:::

## On your own

::: own
Q: You don't know the Hessian of a bowl. But you know that the best fixed learning rate is 0.2, and that with it the contraction factor is 0.6. Find the condition number, and the smallest and the largest eigenvalue.
A: condition number || 4 := (1+0.6)/(1-0.6)
A: smallest eigenvalue || 2 := (1-0.6)/0.2
A: largest eigenvalue || 8 := (1+0.6)/0.2
S: At the best step, the flat direction has the factor $1-0.2\lambda_{\min}=0.6$. So $\lambda_{\min}=\frac{0.4}{0.2}=2$.
S: The steep direction has the factor $-0.6$: $1-0.2\lambda_{\max}=-0.6$. So $\lambda_{\max}=\frac{1.6}{0.2}=8$.
S: The condition number is $\frac{8}{2}=4$. Check: $\frac{4-1}{4+1}=0.6$, and $\frac{2}{2+8}=0.2$.
:::

## Explain it yourself

::: tell
Q: Why can one feature with very large numbers make the whole training slow? Explain it with a valley.
S: The large numbers make the valley very steep in the direction of that weight. So the step must be small, or it jumps out of the valley.
S: The same small step is used for all other weights. In their directions the valley is flat, so they hardly move.
S: Scaling the features makes the valley rounder. Then one step size suits all directions.
:::
