---
title: Gaussian Elimination
idea: Remove one unknown after the other, until the system is a staircase that you can climb from the bottom up.
needs: ["5.4", "2.6"]
terms:
  Gaussian elimination: "A recipe for systems of any size: use row operations to make a staircase, then solve from the bottom up."
  augmented matrix: "The numbers of a system in one table, with the right sides in the last column."
  row operation: "Swap two rows, multiply a row by a number that is not 0, or add a multiple of one row to another."
  pivot: "The first number in a row that is not 0. You use it to clear the numbers below it."
  back substitution: "Solving a staircase system from the last row up to the first."
---

In [[2.6]] you solved two equations by looking for a trick: add them, or replace a letter. With three equations this gets messy. With a thousand, nobody finds a trick. You need a recipe that always works, and that a computer can follow without thinking.

## Leave out the letters

Here are three equations with three unknowns:

$$x+y+z=6\qquad 2x+3y+z=11\qquad x+2y+3z=14$$

The letters only keep the places. So write down just the numbers, with the right sides in the last column. This is the **augmented matrix**:

$$\left(\begin{array}{ccc|c}1&1&1&6\\2&3&1&11\\1&2&3&14\end{array}\right)$$

Each row is one equation. What you may do with an equation, you may do with its row.

There are three safe moves. Each one is a **row operation**.

::: rule Three allowed row operations
1. Swap two rows.
2. Multiply a row by a number that is not 0.
3. Add a multiple of one row to **another** row.

None of them changes the solutions.
:::

::: why why the solutions don't change
Suppose some numbers $x,y,z$ make all equations true.

- If you swap two equations, both are still true.
- If you multiply both sides of a true equation by 5, it stays true.
- If you add one true equation to another one, you add the same number on both sides. So the new equation is true as well.

So no solution gets lost. Can a new one appear? No, because every move can be undone: swap back, divide by 5, or take the row away again. That is why you may not multiply by 0. There is no way back.
:::

## Build a staircase

The goal is zeros below the diagonal. Start with the first number in row 1. The first number in a row that is not 0 is called the **pivot**. Use it to clear the numbers below it.

- Row 2 minus 2 times row 1: $(2,3,1,11)-2\,(1,1,1,6)=(0,1,-1,-1)$.
- Row 3 minus row 1: $(1,2,3,14)-(1,1,1,6)=(0,1,2,8)$.

The first column is done. Now use the pivot in row 2 to clear the number below it:

- Row 3 minus row 2: $(0,1,2,8)-(0,1,-1,-1)=(0,0,3,9)$.

$$\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-1&-1\\0&0&3&9\end{array}\right)$$

## Climb from the bottom up

The last row says $3z=9$, so $z=3$. Put this into row 2: $y-3=-1$, so $y=2$. Put both into row 1: $x+2+3=6$, so $x=1$. This part is called **back substitution**, and the whole recipe is **Gaussian elimination**.

Check the answer in the equations you started with: $2\times 1+3\times 2+3=11$ and $1+2\times 2+3\times 3=14$.

::: sim elim
Clear the numbers below the staircase
Choose a row to change, a row to use, and a number. Make zeros in the lower left corner. If you are stuck, let the board do one step. Then try the other systems.
:::

If the pivot place holds a 0, swap the row with one below it that has a number there. If all numbers below it are 0 too, this column gets no pivot. Go one column to the right and stay in the same row. For example, $0x+2y=6$ gives $y=3$, and $x$ may be any number.

::: ask
Q: The first row is $(1,2,5)$ and the second one is $(3,8,19)$. Take 3 times row 1 away from row 2. What is the new row 2?
A: 0, 2, 4 := [3-3*1,8-3*2,19-3*5] !list
H: Do it for each of the three numbers, also for the right side.
S: $3-3\times 1=0$, $8-3\times 2=2$ and $19-3\times 5=4$.
:::

## Three possible endings

The staircase shows you how many solutions there are.

- A row such as $(0,0,0,5)$ says that 0 equals 5. That is never true. There is **no solution**.
- There is no such row, and every unknown has its own pivot. There is **exactly one solution**.
- There is no such row, but some unknown has no pivot. You may choose it freely. There are **endlessly many solutions**.

The number of pivots tells you how many equations really say something new. In [[5.10]] this number gets a name: the rank.

## Worked examples

::: example A zero in the pivot place
Q: Solve $2y=6$ and $3x+y=9$ with row operations.
S: The rows are $(0,2,6)$ and $(3,1,9)$. The first number in row 1 is 0, so it can't clear anything.
S: Swap the rows: $(3,1,9)$ and $(0,2,6)$. Now it is a staircase.
S: Last row: $2y=6$, so $y=3$. First row: $3x+3=9$, so $x=2$.
A: $x=2$ and $y=3$.
:::

::: example No solution, or endlessly many?
Q: Look at $x+y+z=3$, $x+2y+3z=6$ and $2x+3y+4z=c$. What happens for $c=10$? And for $c=9$?
S: Row 2 minus row 1: $(0,1,2,3)$. Row 3 minus 2 times row 1: $(0,1,2,c-6)$.
S: Row 3 minus row 2: $(0,0,0,c-9)$.
S: For $c=10$ the last row says that 0 equals 1. For $c=9$ it says $0=0$, and $z$ has no pivot.
A: No solution for $c=10$. Endlessly many for $c=9$: choose any $z$, then $y=3-2z$ and $x=z$.
:::

::: example Find the parabola
Q: A parabola $y=ax^2+bx+c$ goes through the points $(1,6)$, $(2,11)$ and $(3,20)$. Find $a$, $b$ and $c$.
S: Put in each point: $a+b+c=6$, then $4a+2b+c=11$ and $9a+3b+c=20$.
S: Row 2 minus 4 times row 1: $(0,-2,-3,-13)$. Row 3 minus 9 times row 1: $(0,-6,-8,-34)$.
S: Row 3 minus 3 times row 2: $(0,0,1,5)$. So $c=5$.
S: Row 2: $-2b-15=-13$, so $b=-1$. Row 1: $a-1+5=6$, so $a=2$.
S: Check with $x=3$: $2\times 9-3+5=20$.
A: $y=2x^2-x+5$.
:::

%% solve([x+y+z-6,2*x+3*y+z-11,x+2*y+3*z-14],[x,y,z]) == {x:1,y:2,z:3}
%% solve([x+y+z-3,x+2*y+3*z-6,2*x+3*y+4*z-10],[x,y,z]) == []
%% solve([x+y+z-3,x+2*y+3*z-6,2*x+3*y+4*z-9],[x,y,z]) == {x:z,y:3-2*z}
%% solve([2*y-6,3*x+y-9],[x,y]) == {x:2,y:3}
%% round(1000**3/3/10**7)*10 == 330
%% M([1,1,1,6],[2,3,1,11],[1,2,3,14]).rank() == 3

## In machine learning

::: note
When you call `solve(A, b)` in Python, a careful form of this recipe runs inside. For 1,000 equations it needs about 330 million multiplications, and a computer does them in a moment. One detail makes it reliable: it swaps the largest number of the column (by size) into the pivot place, so that rounding errors usually stay small. (Some systems are so sensitive that even this is not enough.)
:::

## Practice

::: practice
Q: Solve $x+2y=5$ and $3x+8y=19$. (You did the first step above.)
A: $x=$ || 1 := solve([x+2*y-5,3*x+8*y-19],[x,y])[x]
A: $y=$ || 2 := solve([x+2*y-5,3*x+8*y-19],[x,y])[y]
H: The new second row says $2y=4$.
S: $y=2$. Put it into row 1: $x+4=5$, so $x=1$.

Q: The staircase is $x+2y-z=2$, $y+3z=10$, $2z=6$. Climb from the bottom up.
A: $x=$ || 3 := 2-2*1+3
A: $y=$ || 1 := 10-3*3
A: $z=$ || 3 := 6/2
H: Start with the last equation.
S: $z=3$. Then $y=10-9=1$.
S: $x+2-3=2$, so $x=3$.

Q: Solve $x+y+z=4$, $x+2y+2z=7$, $2x+3y+4z=12$. Type $x$, $y$, $z$.
A: 1, 2, 1 := list(M([1,1,1],[1,2,2],[2,3,4]).inv()*V(4,7,12)) !list
H: First take row 1 away from row 2, and 2 times row 1 away from row 3.
S: Row 2 becomes $(0,1,1,3)$ and row 3 becomes $(0,1,2,4)$.
S: Row 3 minus row 2: $(0,0,1,1)$. So $z=1$.
S: $y=3-1=2$ and $x=4-2-1=1$.

Q: At the end, one row is $(0,0,0,7)$. What does this mean?
A: [ ] The last unknown is 7. :: All numbers in front of the unknowns are 0. The row says that 0 equals 7.
A: [x] There is no solution. :: Yes. Zero is never equal to 7.
A: [ ] There are endlessly many solutions. :: That can happen with the row $(0,0,0,0)$.
S: The row says $0x+0y+0z=7$. No numbers can make this true.

Q: Which step is **not** allowed?
A: [ ] Swapping row 1 and row 3 :: The order of the equations does not matter.
A: [ ] Adding $-5$ times row 1 to row 2 :: This is the most useful step of all.
A: [x] Multiplying a row by 0 :: Right. You would throw an equation away, and new false solutions could appear.
S: You can undo the other two steps. Multiplying by 0 can't be undone.

Q: A system has 4 unknowns and only 3 pivots, and no row says something false. How many solutions are there?
A: [ ] None :: No row is false, so there is a solution.
A: [ ] Exactly one :: For this, every unknown needs its own pivot.
A: [x] Endlessly many :: Yes. No row says something false, and one unknown has no pivot. So you may choose it freely.
S: Each choice of the free unknown gives you another solution.
:::

## Common mistakes

::: mistakes
Changing only the left side of a row. => The right side is a part of the equation. Change it too.
A row of zeros, $(0,0,0,0)$, means that there is no solution. => It says $0=0$, which is always true. It only tells you nothing new.
Using row 1 to clear the second column after the first column is done. => Then the zeros in the first column are lost. Use row 2.
:::

## On your own

::: own
Q: A shop sells three kinds of gift boxes. Box A has 1 pen, 1 book and 1 cup and costs 20 dollars. Box B has 2 pens, 1 book and 3 cups and costs 36 dollars. Box C has 1 pen, 2 books and 1 cup and costs 31 dollars. What does each thing cost?
A: pen || 2 := 9-7
A: book || 11 := 31-20
A: cup || 7 := 25-2*9
S: The rows are $(1,1,1,20)$, $(2,1,3,36)$ and $(1,2,1,31)$.
S: Row 2 minus 2 times row 1: $(0,-1,1,-4)$. Row 3 minus row 1: $(0,1,0,11)$.
S: Row 3 already says that a book costs 11. Row 2: $-11+c=-4$, so a cup costs 7.
S: Row 1: $p+11+7=20$, so a pen costs 2. Check box B: $4+11+21=36$.
:::

## Explain it yourself

::: tell
Q: At the end of the elimination you see the row $(0,0,0,0)$. Does that mean that there is no solution? Explain what it tells you.
S: No. The row says that 0 equals 0. That is always true.
S: It tells you that one equation said nothing new. It was a mix of the others.
S: Now check the other rows. If one of them says something false, such as 0 equals 5, there is no solution at all.
S: If no row says something false, look for an unknown without a pivot. If there is one, you may choose it freely, and there are endlessly many solutions. If every unknown has a pivot, there is exactly one solution, in spite of the row of zeros.
:::
