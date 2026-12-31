---
title: Tensors and Broadcasting
idea: A tensor is a table with any number of directions. If you can read shapes, you can read machine learning code.
needs: ["5.21", "5.4"]
terms:
  tensor: "In machine learning: numbers arranged along any number of axes. Vectors and matrices are tensors with one and two axes."
  axis: "One direction of a tensor. A matrix has two: down the rows and across the columns."
  batch: "Several examples in one tensor, so that the computer works on all of them at once."
  broadcasting: "The rule that stretches an axis of size 1 so that two shapes fit together."
---

One gray photo is a matrix. A color photo is three matrices, one each for red, green and blue. A model often looks at 32 color photos at once. How do you call a stack of stacks of matrices? You call it a tensor, and you describe it with one short line: its shape.

## More than two directions

A **tensor** is a block of numbers with any number of directions. Each direction is called an **axis**.

| Object | Axes | Example of a shape |
|---|---|---|
| Scalar | 0 | $()$ |
| Vector | 1 | $(3)$ |
| Matrix | 2 | $(2,3)$ |
| Color photo | 3 | $(3,224,224)$ |
| 32 color photos | 4 | $(32,3,224,224)$ |

The number of entries is the product of the shape. For the 32 photos it is $32\times 3\times 224\times 224=4{,}816{,}896$. A first axis that counts examples is called the **batch** axis.

(In physics and in pure mathematics, "tensor" has a stricter meaning. In machine learning it is simply such a block of numbers.)

One more habit: programs count from 0. The first axis is axis 0, and the first entry has the number 0.

## Add along an axis

If you add along an axis, this axis disappears. Take the matrix with the rows $(1,2,3)$ and $(4,5,6)$. Its shape is $(2,3)$.

- Along axis 0, down the rows: $(5,7,9)$, with the shape $(3)$.
- Along axis 1, across the columns: $(6,15)$, with the shape $(2)$.

## When the shapes are different

You can add tensors of the same shape, entry by entry. But code is full of sums like "a table plus one row". The rule that allows it is **broadcasting**.

::: rule Do two shapes fit?
1. Write the shapes under each other, and line them up on the **right**.
2. Look at each axis. The two numbers must be equal, or one of them must be 1, or one of them must be missing.
3. An axis with 1, or a missing one, is stretched to the size of the other one.

In any other case you get an error.
:::

::: why why the shapes are lined up on the right
The last axis usually holds the smallest pieces: the columns of a table, or the color of one point. If you add a row of 3 numbers to a $(200,3)$ table, you want each number to go to its own column. So the 3 of the row must stand under the last 3 of the table.

An axis with the size 1 has only one entry. So there is no doubt which one to use: always this one. That is why it can be stretched to any size. An axis with the size 2 can't be stretched to 3, because nobody could say which of the two entries should come a second time.
:::

$$\begin{array}{rrrr}8&1&6\\&7&1\\\hline 8&7&6\end{array}$$

So the shapes $(8,1,6)$ and $(7,1)$ give $(8,7,6)$. Nothing is really copied. The computer only reads the same numbers again.

::: sim broadcast
Do they fit?
Set the sizes of both tensors. Yellow axes are stretched. When do you get an error?
:::

::: ask
Q: What is the shape of a $(5,3)$ matrix plus a vector of the shape $(3)$?
A: 5, 3 := [5,3] !list
H: Line them up on the right. Which axis is missing?
S: The 3 stands under the 3. The missing axis is stretched to 5. The result is $(5,3)$: the vector is added to every row.
:::

## See the stretching

::: sim addgrid
Stretch and add
Choose two shapes. The pale numbers are stretched copies. Which choice makes a whole table out of a column and a row?
:::

This is how you center a data table in one line. $X$ has the shape $(200,5)$, and the five means have the shape $(5)$. So `X - X.mean(axis=0)` takes the right mean away from each column.

## The silent trap

Your model gives predictions with the shape $(100,1)$, and the right answers have the shape $(100)$. You write "prediction minus answer" and expect 100 errors. Look at the rule: $(100)$ stands under the 1, and the 1 is stretched. The result has the shape $(100,100)$: every prediction minus every answer. There is no error message. The model just learns nonsense.

::: rule Print the shapes
Whenever a result looks strange, print the shape of everything first.
:::

## Many matrix products at once

If tensors have more than two axes, a matrix product works on the **last two**. The axes before them count the matrices. Often these are the examples of a batch, but they can also stand for other groups. So $(32,5,4)$ times $(32,4,7)$ gives $(32,5,7)$: 32 products, each $(5\times 4)$ times $(4\times 7)$.

## Worked examples

::: example Count and add
Q: A tensor has the shape $(4,3,2)$. How many entries does it have? Which shape is left if you add along axis 1?
S: $4\times 3\times 2=24$ entries.
S: Axis 0 has 4, axis 1 has 3, axis 2 has 2. Axis 1 disappears.
A: 24 entries, and the shape $(4,2)$.
:::

::: example Fit or error?
Q: Can you add $(5,2,4,1)$ and $(3,1,1)$? And $(5,3,4,1)$ and $(3,1,1)$?
S: Line up on the right. First pair: 1 and 1 fit, 4 and 1 fit, 2 and 3 do not. Error.
S: Second pair: 1 and 1, 4 and 1, 3 and 3 fit. The 5 has no partner, and that is allowed.
A: The first pair gives an error. The second one gives $(5,3,4,1)$.
:::

::: example Center the rows, not the columns
Q: $X$ has the shape $(4,3)$. You want to take the mean of each **row** away from this row. The row means have the shape $(4)$. Why does `X - means` fail, and how do you repair it?
S: Line up on the right: $(4,3)$ and $(4)$. The 3 stands over the 4. They are not equal, and neither is 1. Error.
S: Each mean belongs to one row. So the means must stand in a column: shape $(4,1)$.
S: Line up again: 3 and 1 fit, 4 and 4 fit. The 1 is stretched to 3.
S: The result has the shape $(4,3)$: each row minus its own mean.
A: Give the means the shape $(4,1)$. In NumPy, `X.mean(axis=1, keepdims=True)` does it.
:::

%% 32*3*224*224 == 4816896
%% M([1,2,3],[4,5,6]).T*V(1,1) == V(5,7,9)
%% M([1,2,3],[4,5,6])*V(1,1,1) == V(6,15)

## In machine learning

::: note
In a language model, a batch of texts is a tensor with the shape (batch, words, features), for example $(8,512,768)$. Many lines of its code change one shape into another. People who write such code put the shape next to each line as a comment. Do it too.
:::

## Practice

::: practice
Q: How many entries does a tensor of the shape $(2,3,4)$ have?
A: 24 := 2*3*4
H: Multiply the sizes.
S: $2\times 3\times 4=24$
W: 9 :: You added the sizes. They must be multiplied.

Q: A matrix has the rows $(2,0,1)$ and $(3,5,4)$. Add along axis 1.
A: 3, 12 := [2+0+1,3+5+4] !list
H: Axis 1 goes across the columns. It disappears, so you get one number for each row.
S: $2+0+1=3$ and $3+5+4=12$.

Q: What is the shape of $(8,1,6)$ plus $(8,7,1)$?
A: 8, 7, 6 := [8,Max(1,7),Max(6,1)] !list
H: Each 1 is stretched.
S: 6 and 1 give 6. 1 and 7 give 7. 8 and 8 give 8.

Q: You want to add one number to each **row** of a $(4,3)$ matrix. You have a vector of the shape $(4)$. What happens?
A: [ ] It works. :: Line them up on the right: the 4 stands under the 3.
A: [x] You get an error. The vector needs the shape $(4,1)$. :: Yes. Then 3 and 1 fit, and 4 and 4 fit.
A: [ ] You get a $(4,4)$ matrix. :: 3 and 4 are different, and none of them is 1.
S: On the right, 3 meets 4, and that does not fit. With $(4,1)$ the 1 is stretched to 3.

Q: What is the shape of the matrix product of $(16,10,64)$ and $(16,64,3)$?
A: 16, 10, 3 := [16,10,3] !list
H: Only the last two axes take part in the product.
S: $(10\times 64)$ times $(64\times 3)$ gives $10\times 3$, and this happens 16 times.

Q: Predictions have the shape $(50,1)$ and answers have the shape $(50)$. How many numbers does "prediction minus answer" have?
A: 2500 := 50*50
H: Line up the shapes on the right.
S: The shapes give $(50,50)$, and $50\times 50=2{,}500$. This is the silent trap.
W: 50 :: This is what you want. But the 1 is stretched to 50.
:::

## Common mistakes

::: mistakes
Lining the shapes up on the left. => Always start on the right.
Adding along axis 0 of a $(2,3)$ matrix gives 2 numbers. => Axis 0 has the size 2, and it disappears. You get 3 numbers.
No error message means that the shapes were right. => Broadcasting can hide a mistake. Print the shapes.
:::

## On your own

::: own
Q: You have 50 points in the plane as a tensor $P$ with the shape $(50,2)$. You reshape it into $(50,1,2)$ and into $(1,50,2)$, and take one minus the other. How many numbers does the result have? Then you square everything and add along the last axis. How many numbers are left?
A: difference || 5000 := 50*50*2
A: after adding || 2500 := 50*50
S: Line up: 2 and 2 fit, 1 is stretched to 50, and the other 1 is stretched to 50. The shape is $(50,50,2)$: $50\times 50\times 2=5000$ numbers.
S: Adding along the last axis removes it: $(50,50)$, so 2,500 numbers.
S: What is it? The squared distance from every point to every other point. The whole table in one line, without a loop.
:::

## Explain it yourself

::: tell
Q: Your model learns nothing, but there is no error message. The predictions have the shape $(100,1)$ and the answers $(100)$. Explain to a colleague what happens.
S: The shapes are lined up on the right. So the 100 answers stand under the 1.
S: The 1 is stretched, and the result is a $(100,100)$ table: every prediction minus every answer.
S: The error is then calculated from wrong pairs. Give both the same shape, and print the shapes to check.
:::
