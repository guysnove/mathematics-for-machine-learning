---
title: Order of Operations
idea: Everyone agrees which operation comes first, so one calculation has only one answer.
needs: ["1.6", "1.7"]
terms:
  order of operations: "The agreement about what to calculate first: brackets, powers, × and ÷, then + and −."
---
Ask two friends to work out $2+3\times 4$. One says 20, the other says 14. Who is right? Without a rule, both could be. So people agreed on a rule, and with this rule only 14 is right.

## The agreement

::: why why times comes first
$3\times 4$ means three groups of four. It is one amount, 12. You must finish that amount before you can add the 2: $2+12=14$.
:::

::: rule Order of operations
1. Brackets, from the inside out.
2. Powers, such as $3^2=3\times 3$.
3. Multiply and divide, from left to right.
4. Add and subtract, from left to right.
:::

This is the **order of operations**. Note steps 3 and 4: multiplying does not come before dividing. The two are equal, so you simply go from left to right. The same is true for adding and subtracting.

::: sim order
Which one comes first?
Tap the sign of the operation that you must do first. If you choose the wrong one, the board tells you why. Try all six calculations.
:::

Two examples of "left to right":

$$12\div 3\times 2=4\times 2=8$$

$$10-4+3=6+3=9$$

## Brackets change the order

If you really want to add first, use brackets: $(2+3)\times 4=5\times 4=20$.

A number next to a bracket means times: $3(4+2)=3\times 6=18$.

A minus sign before a bracket turns the sign of every part that is added or taken away inside: $20-(5-2)=20-5+2=17$. Check it the other way: $20-3=17$.

A long fraction line works like brackets. First finish the top, then the bottom, then divide:

$$\frac{6+4}{7-2}=\frac{10}{5}=2$$

::: ask
Q: You want the number halfway between 5 and 7. You type $5+7\div 2$ and get 8.5. What should you type?
A: [ ] $5\div 2+7$ :: Now only the 5 is divided by 2.
A: [x] $(5+7)\div 2$ :: Yes. The brackets make the computer add first. The result is 6.
A: [ ] $5+(7\div 2)$ :: These brackets change nothing. The division already came first.
S: Without brackets, the division comes first: $5+7\div 2=5+3.5=8.5$.
S: With brackets: $(5+7)\div 2=12\div 2=6$.
:::

## Worked examples

::: example One step on each line
Q: Work out $20-3\times(4-1)^2\div 9$.
S: Brackets: $20-3\times 3^2\div 9$.
S: Power: $20-3\times 9\div 9$.
S: Multiply and divide, left to right: $20-27\div 9=20-3$.
S: Subtract: $20-3=17$.
A: 17.
:::

::: example Brackets and a power
Q: Work out $5\times(6-2)^2$.
S: Brackets: $5\times 4^2$.
S: Power: $5\times 16$.
S: $5\times 16=80$
A: 80.
:::

::: example Put in the brackets
Q: Put brackets into $8-2\times 3+1$ so that the result is 24.
S: Without brackets: $8-6+1=3$.
S: Try $(8-2)$ first: $(8-2)\times 3+1=18+1=19$. Not yet.
S: Put the end into brackets too: $(8-2)\times(3+1)=6\times 4=24$.
A: $(8-2)\times(3+1)$.
:::

## In machine learning

::: note
Python, spreadsheets and most calculators follow this order. (Not all of them do in every case, so brackets are always the safe way.) A missing pair of brackets gives no error message. It just gives a wrong number. This is one of the most common bugs in data work.
:::

## Practice

::: practice
Q: $9+6\times 2$
A: 21 := 9+6*2
H: Multiply first.
S: $9+12=21$
W: 30 :: You went from left to right. Multiplying comes before adding.

Q: $40\div 8\times 5$
A: 25 := 40/8*5
H: The two operations are equal in rank.
S: From left to right: $40\div 8=5$ and $5\times 5=25$.
W: 1 :: You multiplied first. Go from left to right.

Q: $15-(4+3)+2$
A: 10 := 15-(4+3)+2
H: Brackets first, then left to right.
S: $15-7+2=8+2=10$
W: 6 :: You added 7 and 2 first. Go from left to right.

Q: $3\times 4^2-10$
A: 38 := 3*4^2-10
H: The power belongs only to the 4.
S: $3\times 16-10=48-10=38$
W: 134 :: You multiplied 3 by 4 first. The power comes before multiplying.

Q: $2\times[10-(2+5)]$
A: 6 := 2*(10-(2+5))
H: Start with the inner brackets.
S: $2\times[10-7]=2\times 3=6$

Q: $\frac{12+8}{6-1}$
A: 4 := (12+8)/(6-1)
H: Finish the top and the bottom first.
S: $\frac{20}{5}=4$
:::

## Common mistakes

::: mistakes
$2+3\times 4=20$ => Multiply first: $2+12=14$.
$12\div 3\times 2=2$ => From left to right: $4\times 2=8$.
$2\times 3^2=36$ => Power first: $2\times 9=18$.
:::

## On your own

::: own
Q: Use each of the numbers 2, 3 and 4 once, with the signs you like and with brackets. What is the largest number that you can make with one + and one ×?
A: 20 := (2+3)*4
S: Without brackets, multiply the two largest: $3\times 4+2=14$.
S: With brackets, the sum is multiplied. $(2+3)\times 4=20$, $(2+4)\times 3=18$ and $(3+4)\times 2=14$.
S: The largest is 20.
:::

## Explain it yourself

::: tell
Q: Your friend says: "Multiply comes before divide, so $24\div 4\times 2$ is $24\div 8$, and that is 3." What is right, and why?
S: Multiplying and dividing have the same rank. You go from left to right.
S: So $24\div 4\times 2=6\times 2=12$.
S: If you want 3, you need brackets: $24\div(4\times 2)=3$.
:::
