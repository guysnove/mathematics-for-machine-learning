---
title: Inequalities
idea: An inequality usually has a whole range of solutions, and a negative factor turns its sign around.
needs: ["2.4", "1.5", "1.18"]
terms:
  inequality: "A statement with <, >, ≤ or ≥."
  interval notation: "A short way to write a range. A square bracket includes the end, a round one does not."
---
Your phone plan costs 24 dollars plus 5 cents for each message. You want to pay at most 30 dollars. How many messages can you send? There is not one answer. 10 is fine, 50 is fine, and 120 is the limit. We need a way to write "all of these".

## Four signs

| Sign | Read it | Words that mean the same |
|---|---|---|
| $<$ | less than | fewer than |
| $>$ | greater than | more than |
| $\le$ | less than or equal to | at most, no more than |
| $\ge$ | greater than or equal to | at least, no less than |

A statement with one of these signs is an **inequality**. On a number line, $x>2$ is everything to the right of 2, with an empty circle at 2. For $x\ge 2$ the circle is filled, because 2 belongs to it.

## Solve it like an equation, almost

You may add and subtract the same on both sides, and you may multiply or divide by a positive number:

$$3x\le 12\quad\text{gives}\quad x\le 4$$

::: why why the sign turns around
Now the surprise. $2<5$ is true. Multiply both sides by $-1$: $-2$ and $-5$. Now $-2>-5$. The order turned around, because $-5$ lies further left.
:::

::: rule Turn the sign around
When you multiply or divide both sides by a negative number, turn the sign around.
:::

::: sim ineq
Which numbers make it true?
The board starts with −2x + 1 < 7. Try different values for x. Then change the number in front of x from negative to positive. What happens to the yellow part?
:::

::: ask
Q: Solve $-4x>12$.
A: [ ] $x>-3$ :: Test it with $x=0$: is 0 greater than 12? No.
A: [x] $x<-3$ :: Yes. You divide by $-4$, so the sign turns around.
A: [ ] $x<3$ :: Check the division: 12 divided by $-4$ is $-3$.
S: Divide by $-4$ and turn the sign around: $x<-3$. Test: $x=-4$ gives $16>12$, which is true.
:::

## Between two numbers

$-2\le x<3$ says two things at once: $x$ is at least $-2$, and $x$ is less than 3. In **interval notation** this is $[-2,3)$. The square bracket includes the end. The round bracket does not. For "greater than 2" we write $(2,\infty)$. The sign $\infty$ stands for infinity, and it always has a round bracket, because you can never reach it.

You can also describe an interval by its middle. "At most 4 away from 10" is $|x-10|\le 4$, and that is the same as $6\le x\le 14$.

## Worked examples

::: example The phone plan
Q: $24+0.05t\le 30$. How many messages $t$ can you send?
S: Take away 24: $0.05t\le 6$.
S: Divide by 0.05, a positive number: $t\le 120$.
A: At most 120 messages, so any whole number from 0 to 120.
:::

::: example Three parts at once
Q: Solve $-3\le 2x-1\le 5$.
S: Do the same to all three parts. Add 1: $-2\le 2x\le 6$.
S: Divide by 2: $-1\le x\le 3$.
A: $-1\le x\le 3$, or $[-1,3]$.
:::

::: example When is it worth it?
Q: A swimming pool costs 6 dollars for each visit. With a card for 45 dollars, a visit costs only 3.50 dollars. From how many visits on is the card cheaper?
S: Without the card, $n$ visits cost $6n$. With the card: $45+3.5n$.
S: The card is cheaper if $45+3.5n<6n$.
S: Take away $3.5n$ on both sides: $45<2.5n$. Divide by 2.5: $18<n$.
S: At 18 visits both cost the same: $6\times 18=108$ and $45+3.5\times 18=108$.
A: From 19 visits on.
:::

%% solveset(24+x/20<=30,x,S.Reals) == Interval(-oo,120)
%% solveset(-4*x>12,x,S.Reals) == Interval.open(-oo,-3)
%% solveset(And(-3<=2*x-1,2*x-1<=5).args[0],x,S.Reals).intersect(solveset(And(-3<=2*x-1,2*x-1<=5).args[1],x,S.Reals)) == Interval(-1,3)
%% solveset(-2*x+1<7,x,S.Reals) == Interval.open(-3,oo)

## In machine learning

::: note
Every probability $p$ satisfies $0\le p\le 1$. And when a program decides "this email is spam", it often checks an inequality such as $p>0.5$. Moving that limit changes which mistakes it makes.
:::

## Practice

::: practice
Q: Solve $x-6<2$. The solution is $x<$ ?
A: 8 := 2+6
H: Add 6 on both sides.
S: $x<8$

Q: Solve $5x\ge -20$. The solution is $x\ge$ ?
A: -4 := -20/5
H: You divide by 5, a positive number.
S: $x\ge -4$. The sign stays, because 5 is positive.

Q: Which one is the solution of $6-x>2x$?
A: [x] $x<2$ :: Yes. Add $x$ on both sides, then divide by 3.
A: [ ] $x>2$ :: Test $x=3$: the left side is 3 and the right side is 6. Not true.
A: [ ] $x<6$ :: Test $x=5$: the left side is 1 and the right side is 10. Not true.
S: Add $x$: $6>3x$. Divide by 3: $2>x$, which is the same as $x<2$.

Q: Solve $1<x+3\le 5$.
A: $x$ is greater than || -2 := 1-3
A: $x$ is at most || 2 := 5-3
H: Take away 3 from all three parts.
S: $-2<x\le 2$

Q: A car costs 40 dollars plus 0.20 dollars for each kilometer. You have 100 dollars. How many kilometers can you drive at most?
A: 300 := (100-40)/0.2 !ukilometers
H: Write $40+0.2k\le 100$.
S: $0.2k\le 60$, so $k\le 300$.
W: 500 :: You forgot the 40 dollars that you pay in any case.

Q: What does $|x-70|\le 20$ mean?
A: [ ] $x\le 90$ :: This is only half of it. $x$ also can't be too small.
A: [x] $50\le x\le 90$ :: Yes. These are all numbers at most 20 away from 70.
A: [ ] $x$ is 50 or 90 :: These are only the two ends. Everything between belongs to it too.
S: At most 20 below 70 is 50, and at most 20 above is 90.
:::

## Common mistakes

::: mistakes
From $-2x<6$ follows $x<-3$. => Divide by $-2$ and turn the sign around: $x>-3$.
"At least 3" is $x\le 3$. => At least means 3 or more: $x\ge 3$.
:::

## On your own

::: own
Q: A number is multiplied by $-2$, and then 7 is added. The result must be at least 1 and less than 13. Which numbers are possible? Type the two ends, the smaller one first.
A: -3, 3 := (13-7)/(-2),(1-7)/(-2) !list
S: Write it down: $1\le -2x+7<13$.
S: Take 7 away from all three parts: $-6\le -2x<6$.
S: Divide by $-2$ and turn both signs around: $3\ge x>-3$.
S: From small to large: $-3<x\le 3$. The end 3 belongs to it, and $-3$ does not.
:::

## Explain it yourself

::: tell
Q: Why must you turn the sign around when you multiply both sides by $-1$? Explain it with a number line.
S: Multiplying by $-1$ moves every number to its mirror image on the other side of 0.
S: What was further right is now further left. So the order is turned around.
S: An example: $2<5$, but $-2>-5$.
:::
