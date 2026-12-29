---
title: Systems of Equations
idea: Two unknowns need two facts. The solution is the point where both are true.
needs: ["2.4"]
terms:
  system of equations: "Several equations that must be true at the same time."
  substitution method: "Write one unknown with the help of the other and put it into the other equation."
  elimination method: "Add or subtract the equations so that one unknown disappears."
---
Two coffees and one muffin cost 11 dollars. One coffee and one muffin cost 7 dollars. What does a coffee cost? Compare the two bills. The first one has one more coffee and costs 4 dollars more. So a coffee costs 4 dollars, and a muffin costs 3.

## Two facts, two unknowns

The two bills are two equations:

$$2c+m=11$$

$$c+m=7$$

Together they are a **system of equations**. A solution must make both of them true.

One equation alone is not enough. $x+y=10$ is true for 1 and 9, for 4 and 6, and for endlessly many other pairs. If you draw all these pairs, you get a line. The second equation gives a second line. The solution is the point where they cross.

::: sim lines2
Where two lines meet
The slope says how steep a line is (more about it in [[2.10]]). Look at the pink point. Then give both lines the same slope. What happens to the point? Can the lines ever have two points in common, but not all?
:::

## Two ways to solve

With the **substitution method** you use one equation to replace a letter. If $y=x+2$ and $x+y=10$, then put $x+2$ in the place of $y$:

$$x+(x+2)=10$$

So $2x=8$, $x=4$, and $y=4+2=6$.

With the **elimination method** you add or subtract the equations. For $x+y=10$ and $x-y=2$, add the left sides and the right sides. The $y$ disappears: $2x=12$, so $x=6$. Then $y=4$.

::: rule Finish the job
Find both unknowns. Then put them into both equations to check.
:::

Sometimes you must multiply first. With $3x+2y=12$ and $2x+y=7$, multiply the second equation by 2. Every term must be multiplied: $4x+2y=14$. Now subtract the first equation: $x=2$. Then $y=7-2\times 2=3$.

::: ask
Q: Solve $x+y=9$ and $x-y=3$.
A: $x=$ || 6 := (9+3)/2
A: $y=$ || 3 := (9-3)/2
H: Add the two equations.
S: $2x=12$, so $x=6$. Then $y=9-6=3$.
:::

## When it does not work

- $x+y=3$ and $x+y=5$ can't both be true. The lines are parallel. There is **no solution**.
- $x+y=3$ and $2x+2y=6$ say the same thing twice. It is one line. There are **endlessly many solutions**.

::: note Where this leads
With 3 unknowns you need 3 facts, and with 1,000 unknowns you need 1,000. Each fact must say something new, and all of them must fit together. For example, $x=1$, $y=1$ and $x+y=3$ can't all be true at once. Chapter 5 shows a way to write such large systems in one short line, and a computer solves them in a moment.
:::

::: example Tickets
Q: 20 people go to the theater. Adults pay 12 dollars and children pay 8. Together they pay 200 dollars. How many adults are there?
S: People: $a+c=20$. Money: $12a+8c=200$.
S: From the first one: $c=20-a$. Put it in: $12a+8(20-a)=200$.
S: $12a+160-8a=200$, so $4a=40$ and $a=10$.
S: Then $c=10$. Check: $12\times 10+8\times 10=200$.
A: 10 adults and 10 children.
:::

::: example Add to remove y
Q: Solve $4x+y=13$ and $2x-y=5$.
S: Add the equations: $6x=18$, so $x=3$.
S: Put it into the first one: $12+y=13$, so $y=1$.
S: Check the second one: $2\times 3-1=5$.
A: $x=3$ and $y=1$.
:::

%% solve([2*c+m-11,c+m-7],[c,m]) == {c:4,m:3}
%% solve([a+c-20,12*a+8*c-200],[a,c]) == {a:10,c:10}
%% solve([4*x+y-13,2*x-y-5],[x,y]) == {x:3,y:1}
%% solve([3*x+2*y-12,2*x+y-7],[x,y]) == {x:2,y:3}
%% solve([x+y-3,x+y-5],[x,y]) == []

## Practice

::: practice
Q: Solve $y=x+3$ and $x+y=11$.
A: $x=$ || 4 := solve([y-x-3,x+y-11],[x,y])[x]
A: $y=$ || 7 := solve([y-x-3,x+y-11],[x,y])[y]
H: Put $x+3$ in the place of $y$.
S: $x+x+3=11$, so $2x=8$ and $x=4$. Then $y=7$.

Q: Solve $2x+y=10$ and $x-y=2$.
A: $x=$ || 4 := solve([2*x+y-10,x-y-2],[x,y])[x]
A: $y=$ || 2 := solve([2*x+y-10,x-y-2],[x,y])[y]
H: Add the equations. One letter disappears.
S: $3x=12$, so $x=4$. Then $y=4-2=2$.

Q: Solve $3x+y=11$ and $x+2y=7$.
A: $x=$ || 3 := solve([3*x+y-11,x+2*y-7],[x,y])[x]
A: $y=$ || 2 := solve([3*x+y-11,x+2*y-7],[x,y])[y]
H: From the first one: $y=11-3x$.
S: $x+2(11-3x)=7$ becomes $22-5x=7$, so $5x=15$ and $x=3$.
S: $y=11-9=2$

Q: 3 pens and 2 notebooks cost 13 dollars. 1 pen and 2 notebooks cost 9 dollars. What does each cost?
A: Pen || 2 := (13-9)/2 !udollars
A: Notebook || 3.5 := (9-2)/2 !udollars
H: How do the two bills differ?
S: The first bill has 2 more pens and costs 4 dollars more. So a pen costs 2 dollars.
S: Two notebooks cost $9-2=7$, so one costs 3.50.

Q: What is true for $x+y=4$ and $2x+2y=9$?
A: [ ] $x=2$ and $y=2$ :: The first equation is true, but the second one gives 8, not 9.
A: [x] There is no solution. :: Yes. Double the first one: the left side is the same, but 8 is not 9.
A: [ ] There are endlessly many solutions. :: That would need the right side to be 8.
S: The first equation times 2 is $2x+2y=8$. It can't be 8 and 9 at the same time.
:::

## Common mistakes

::: mistakes
Two times $x+y=5$ is $2x+y=10$. => Multiply every term: $2x+2y=10$.
Stopping when you know $x$. => You also need $y$.
Checking only one equation. => Both must be true.
:::
