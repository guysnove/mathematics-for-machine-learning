---
title: At Most and At Least
idea: Either the fence stops you, or it plays no role. One rule covers both cases.
needs: ["6.10", "6.5"]
terms:
  inequality constraint: "A condition with ≤ or ≥, such as: spend at most 100 dollars."
  active: "A constraint is active if the point lies exactly on its border."
  KKT conditions: "Four tests for the best point under conditions with ≤. They are named after Karush, Kuhn and Tucker."
  complementary slackness: "The rule λ · g = 0: either you stand at the fence, or the fence has no force."
---
"Spend exactly 100 dollars" is a strange rule. Real rules say **at most** 100 dollars, at least 8 hours of sleep, not more than 2 kilograms. Such a rule is like a fence around a meadow. If you want to go where the fence is, it stops you. If your favorite place is in the middle of the meadow, you never notice the fence.

## The ball and the fence

A ball rolls downhill in a meadow with a fence. Where does it stop? There are only two cases:

- **The lowest point lies inside.** The ball stops there. The slope is zero, and the fence does nothing.
- **The lowest point lies outside.** The ball rolls to the fence and rests against it. The slope is not zero there. The ball pushes outward, and the fence pushes back.

A condition with $\le$ or $\ge$ is an **inequality constraint**. We always write it as $g\le 0$. For example, $x+y\le 6$ becomes $g=x+y-6\le 0$, and $x\ge 2$ becomes $g=2-x\le 0$. If the point lies exactly on the border, $g=0$, the constraint is **active**.

So $g$ tells you how much room is left. Take $g=x+y-6$. At $(2,3)$ it is $-1$: you have used 5 of 6, and 1 is left. At $(4,3)$ it is $+1$: you are 1 over the limit. (This is not always the distance in the picture. The point $(0,0)$ has $g=-6$, but the way to the line $x+y=6$ is $\frac{6}{\sqrt{2}}\approx 4.24$ long.)

::: sim fence
Move the wish, move the fence
The yellow point is where you would like to be. The shaded area behind the pink fence is forbidden. The green point is the best allowed place. When does the fence push? When does it play no role?
:::

::: rule The KKT conditions
You want to make $f$ as small as possible, under the condition $g\le 0$. Both functions are convex and have gradients. If a point passes all four tests with some number $\lambda$, it is the best allowed point:

1. **Allowed:** $g\le 0$
2. **The fence only pushes:** $\lambda\ge 0$
3. **Balance:** $\nabla f+\lambda\nabla g=\mathbf{0}$
4. **Force only at the fence:** $\lambda\cdot g=0$

With several conditions, each one gets its own $g$ and its own $\lambda$, and test 3 has one term for each.
:::

These are the **KKT conditions**, named after Karush, Kuhn and Tucker. The fourth one is called **complementary slackness**. A product is 0 only if one factor is 0. So either $\lambda=0$ and the fence has no force, or $g=0$ and you stand at the fence.

(Does the best point always pass the tests? For convex functions yes, if some point lies strictly inside the fence, with $g<0$. It is also true for all straight fences. In every example of this lesson it is.)

::: why why these four tests are enough
Let $\mathbf{x}$ be a point that passes all four tests, and let $\mathbf{y}$ be any other allowed point. We want to see that $f(\mathbf{y})$ is not smaller than $f(\mathbf{x})$.

$f$ is convex, so its graph lies above its tangent at $\mathbf{x}$ ([[6.5]]):

$$f(\mathbf{y})\ge f(\mathbf{x})+\nabla f(\mathbf{x})\cdot(\mathbf{y}-\mathbf{x})$$

Test 3 says that $\nabla f=-\lambda\nabla g$. So the last part is $-\lambda\,\nabla g(\mathbf{x})\cdot(\mathbf{y}-\mathbf{x})$.

$g$ is convex too: $\nabla g(\mathbf{x})\cdot(\mathbf{y}-\mathbf{x})\le g(\mathbf{y})-g(\mathbf{x})$. Multiply by $-\lambda$. This number is negative or 0, so the sign turns around:

$$f(\mathbf{y})\ge f(\mathbf{x})-\lambda g(\mathbf{y})+\lambda g(\mathbf{x})$$

The last term is 0, by test 4. And $-\lambda g(\mathbf{y})$ is not negative, because $\lambda\ge 0$ and $g(\mathbf{y})\le 0$. So $f(\mathbf{y})\ge f(\mathbf{x})$. No allowed point is better.
:::

## How to use it

For one fence and convex functions, there is a simple recipe:

1. Forget the fence. Look for a point where $\nabla f=\mathbf{0}$.
2. Is there one, and is it allowed? Then you are done, with $\lambda=0$.
3. If not, a best point, if there is one, lies on the fence. Set $g=0$ and use $\nabla f+\lambda\nabla g=\mathbf{0}$. Check that $\lambda\ge 0$.

In [[6.10]] the rule was $\nabla f=\lambda\nabla g$, and $\lambda$ could have any sign, because you had to stay **on** the line. Here the sign matters. You look for a minimum, the gradient $\nabla g$ points out of the meadow, and the fence can only push you back in.

::: ask
Q: Make $(x-5)^2$ as small as possible, with $x\le 3$.
A: $x=$ || 3 := Min(5,3)
A: $\lambda=$ || 4 := -2*(3-5)
H: 5 is not allowed. So you stand at the fence, $x=3$. Here $g=x-3$, and its derivative is 1.
S: Balance: $2(x-5)+\lambda=0$. At $x=3$ this gives $\lambda=4$.
S: $4\ge 0$, so the fence pushes. All four tests are passed.
W: 5 :: This is the best place without the fence. But 5 is not allowed.
:::

## The price of the fence

As in [[6.10]], $\lambda$ is a price. Allow a little more, $g\le t$ instead of $g\le 0$, with a small $t>0$. Then the best value of $f$ falls by about $\lambda\cdot t$. So $\lambda$ says how much a looser limit is worth. In the last question, $\lambda=4$. With $x\le 3.1$, which means $t=0.1$, the best value is $(3.1-5)^2=3.61$ instead of 4. It falls by 0.39, which is about $4\times 0.1$. If $\lambda=0$, moving the fence outward brings nothing.

## Worked examples

::: example The same fence, two wishes
Q: The condition is $x\le 4$. Make $(x-1)^2$ as small as possible. Then do it for $(x-6)^2$.
S: First: without the fence the best point is 1. It is allowed. So $x=1$ and $\lambda=0$.
S: Second: the best point 6 is not allowed. So $x=4$, at the fence.
S: Balance: $2(4-6)+\lambda=0$, so $\lambda=4$.
A: First $x=1$ with $\lambda=0$. Then $x=4$ with $\lambda=4$.
:::

::: example At least 5
Q: Find the smallest value of $x^2+y^2$ if $x+2y\ge 5$.
S: Write the condition as $g=5-x-2y\le 0$. Then $\nabla g=(-1,-2)$.
S: Without the fence the best point is $(0,0)$. But $g=5$ there, so it is not allowed. The fence is active.
S: Balance: $2x-\lambda=0$ and $2y-2\lambda=0$. So $x=\frac{\lambda}{2}$ and $y=\lambda$.
S: On the fence: $\frac{\lambda}{2}+2\lambda=5$, so $\lambda=2$. This is positive, as it must be.
A: The smallest value is 5, at $(1,2)$.
:::

::: example Two fences
Q: Make $f=(x-4)^2+(y-3)^2$ as small as possible. Two conditions hold: $x\le 2$ and $x+y\le 6$.
S: The wish $(4,3)$ breaks both rules. So at least one fence is active. But which one?
S: Try only the second fence, $x+y=6$. Balance gives $2(x-4)=2(y-3)$, so $x=y+1$, and the point is $(3.5,2.5)$. But $x\le 2$ is broken. Wrong guess.
S: Try only the first fence, $x=2$. In the direction $y$ nothing holds you, so $y=3$. The point is $(2,3)$.
S: Check the second fence: $2+3=5\le 6$. It is allowed, and there is still room. So $\lambda_2=0$.
S: Balance for $x$: $2(2-4)+\lambda_1=0$, so $\lambda_1=4\ge 0$.
A: The best point is $(2,3)$, with $\lambda_1=4$ and $\lambda_2=0$. The wish broke both rules, but only one fence pushes.
:::

%% solve([2*x-lam,2*y-2*lam,x+2*y-5],[x,y,lam]) == {x:1,y:2,lam:2}
%% solve([2*(x-4)+lam,2*(y-3)+lam,x+y-6],[x,y,lam]) == {x:7/2,y:5/2,lam:1}
%% solve([2*(x-4)+lam,2*(y-3),x-2],[x,y,lam]) == {x:2,y:3,lam:4}
%% (3.1-5)**2 == 3.61
%% solve([2*x-12+lam,2*y-8+lam,x+y-6],[x,y,lam]) == {x:4,y:2,lam:4}

## In machine learning

::: note
You already know one answer to such a problem. Which number that is not negative lies closest to $z$? If $z$ is positive, it is $z$ itself. If not, the fence at 0 stops you, and the answer is 0. So the answer is $\max(0,z)$: this is ReLU from [[6.3]]. Conditions with "at most" also stand behind regularization ([[6.12]]): "the weights may have at most this size". And there is a famous method, the support vector machine, that draws the widest possible straight street between two groups of points. If the groups can be separated, every point is a fence there, and only points at the edge of the street can push.
:::

## Practice

::: practice
Q: Make $(x-2)^2$ as small as possible, with $x\ge 6$.
A: $x=$ || 6 := Max(2,6)
A: $\lambda=$ || 8 := 2*(6-2)
H: Here $g=6-x$, and its derivative is $-1$.
S: 2 is not allowed, so $x=6$.
S: Balance: $2(6-2)-\lambda=0$, so $\lambda=8$.

Q: Make $(x-2)^2$ as small as possible, with $x\ge 1$.
A: $x=$ || 2 := Max(2,1)
A: $\lambda=$ || 0 := 0
H: Is the best point without the fence allowed?
S: 2 is allowed. So $x=2$, and the fence has no force: $\lambda=0$.
W: 1 :: You went to the fence. But nobody pushes you there: $x=2$ is allowed and better.

Q: Write $x+y\ge 10$ in the form $g\le 0$. What is $g$?
A: 10-x-y := 10-x-y !expr !scale
H: Bring everything to the side where it becomes "at most 0".
S: $x+y\ge 10$ means $0\ge 10-x-y$. So $g=10-x-y$. (With $x+y-10$ the test $g\le 0$ would mean $x+y\le 10$, the wrong side.)
S: A positive multiple, such as $20-2x-2y$, describes the same side of the same fence. It is right too. (Only $\lambda$ would change with it.)

Q: Find the point with the smallest $(x-3)^2+(y-3)^2$, if $x+y\le 4$.
A: Point || 2, 2 := list(solve([2*(x-3)+lam,2*(y-3)+lam,x+y-4],[x,y,lam]).values())[0:2] !list
A: $\lambda=$ || 2 := -2*(2-3)
H: $(3,3)$ is not allowed. Both balance equations have the same $\lambda$.
S: $2(x-3)+\lambda=0$ and $2(y-3)+\lambda=0$, so $x=y$. With $x+y=4$ this is $(2,2)$.
S: $\lambda=-2(2-3)=2$

Q: At the best point $\lambda=0$ for the condition "at most 40 hours". What do you know?
A: [ ] You must work exactly 40 hours. :: Then the fence would usually push.
A: [x] More than 40 hours allowed would not make the result better. :: Yes. The fence has no force, so moving it outward brings nothing.
A: [ ] The condition is broken. :: The best point always keeps the rules.
S: $\lambda$ is the price of the fence. A price of 0 means that nobody would pay for a wider fence.

Q: Somebody finds $\lambda=-3$ at a point on the fence. He looks for a minimum, with $g\le 0$. What does this mean?
A: [ ] This is the best point, and the price is 3. :: A fence can't pull. Test 2 is broken.
A: [x] The function falls when you walk away from the fence into the meadow. :: Yes. So a point inside is better.
A: [ ] The point is forbidden. :: It lies on the border, and the border is allowed.
S: With $\lambda<0$, the direction $-\nabla f=\lambda\nabla g$ points into the meadow. So the ball would roll away from the fence.

Q: The best profit has $\lambda=12$ for the condition "spend at most 1,000 dollars on data". About how much more profit do 5 more dollars bring?
A: 60 := 12*5 !udollars
H: $\lambda$ is the price of one more dollar.
S: $12\times 5=60$. This is only about right, because $\lambda$ itself changes when the fence moves.
:::

## Common mistakes

::: mistakes
Always going to the border. => First look for the best point without the fence. If it is allowed, take it.
Forgetting the sign of $\lambda$. => For a minimum with $g\le 0$, $\lambda$ must not be negative. A fence can push, but it can't pull.
:::

## On your own

::: own
Q: You have two exams. With $x$ hours for mathematics and $y$ hours for a language, you gain $12x-x^2+8y-y^2$ points in all. You have at most 6 hours. How do you share them? How many points do you gain? How much is one more hour worth, if you estimate it with $\lambda$? How many points do you really gain if you have 7 hours instead of 6? And what would you do with 12 hours?
A: x with 6 hours || 4 := solve([12-2*x-lam,8-2*y-lam,x+y-6],[x,y,lam])[x]
A: y with 6 hours || 2 := solve([12-2*x-lam,8-2*y-lam,x+y-6],[x,y,lam])[y]
A: points || 44 := 12*4-16+8*2-4
A: one more hour, estimate with lambda || 4 := 12-2*4
A: one more hour, exact gain || 3.5 := 12*9/2-(9/2)^2+8*5/2-(5/2)^2-44
A: x with 12 hours || 6 := solve(12-2*x,x)[0]
A: y with 12 hours || 4 := solve(8-2*y,y)[0]
S: To make the gain as large as possible, make its opposite $f=x^2-12x+y^2-8y$ as small as possible. The best hours are the same. The condition is $g=x+y-6\le 0$.
S: Without the fence: $2x-12=0$ and $2y-8=0$, so $(6,4)$. That needs 10 hours, too many.
S: At the fence: $2x-12+\lambda=0$ and $2y-8+\lambda=0$. Subtract: $2x-2y=4$, so $x=y+2$. With $x+y=6$ you get $x=4$ and $y=2$.
S: The gain is $48-16+16-4=44$ points, and $\lambda=12-8=4$. So the estimate for one more hour is 4 points.
S: Exactly: with 7 hours, $x=y+2$ and $x+y=7$ give $x=4.5$ and $y=2.5$. The gain is $54-20.25+20-6.25=47.5$ points, so you really win $47.5-44=3.5$. It is less than 4, because the price $\lambda$ falls on the way.
S: With 12 hours, $(6,4)$ is allowed. You use 10 hours, $\lambda=0$, and you go to sleep.
:::

%% 12*9/2-(9/2)**2+8*5/2-(5/2)**2-44 == 7/2

## Explain it yourself

::: tell
Q: Explain the rule $\lambda\cdot g=0$ with a ball and a fence. Why must one of the two numbers be 0?
S: $g$ says how much room is left. It is negative inside, and 0 exactly at the fence. $\lambda$ says how hard the fence pushes, or how much a looser limit is worth.
S: If the ball lies inside the meadow, it does not touch the fence. So the fence can't push, and $\lambda=0$.
S: If the fence pushes, the ball must touch it. So $g=0$. (Both can be 0 at once: the lowest point lies exactly on the border.)
:::
