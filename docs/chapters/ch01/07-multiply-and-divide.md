---
title: Multiplying and Dividing
idea: Multiplying is counting in equal groups, and dividing goes backwards.
needs: ["1.6"]
terms:
  long division: "A way to divide large numbers, one digit at a time from the left."
  product: "The answer when you multiply."
  factor: "A number that you multiply. In 3 × 5 the factors are 3 and 5."
  quotient: "The answer when you divide."
  remainder: "What is left over when a division does not come out even."
---
Four boxes hold 12 eggs each. You could count every egg. You could add 12 four times. Or you can say "4 times 12" and be done. Multiplying is a fast way to count things in equal groups.

## Equal groups

Four groups of 12:

$$12+12+12+12=4\times 12=48$$

The numbers you multiply are the **factors**. The answer is the **product**.

::: sim array
Rows of dots
Choose the rows and the dots in a row. Then press "Turn it". The picture turns, but does the number of dots change?
:::

Turning the picture shows why the order does not matter: $3\times 4=4\times 3$. So you need to learn only half of the times table.

## Split it to make it easy

You can split a factor into easy pieces:

$$7\times 12=7\times(10+2)=70+14=84$$

This trick works for every multiplication. For $23\times 14$, split both numbers. The pieces are $20\times 10=200$, $20\times 4=80$, $3\times 10=30$ and $3\times 4=12$. Together: $200+80+30+12=322$.

Multiplying by 10 moves every digit one place to the left: $37\times 10=370$.

## Dividing

Dividing asks the question backwards. "12 cookies for 3 children, how many for each?" Since $3\times 4=12$, the answer is $12\div 3=4$. The answer of a division is the **quotient**.

Sometimes something is left over. $14\div 4$ gives 3 full groups, and 2 are left. We say "3, **remainder** 2". Check: $4\times 3+2=14$.

What you do with the remainder depends on the question. If 50 students travel in buses for 12, then 4 buses are full and 2 students still need a seat. You need 5 buses.

::: ask
Q: 45 students sit at tables for 7. How many tables do you need so that everybody has a seat?
A: 7 := ceiling(45/7) !utables
H: Six tables have $6\times 7=42$ seats.
S: $45-42=3$ students still need a seat.
S: So you need one more table: $6+1=7$.
W: 6 :: Six tables are full, but 3 students are still standing.
:::

## Divide larger numbers

For larger numbers, go from left to right, one digit at a time. This is **long division**. Take $952\div 4$.

1. **Hundreds.** How many times does 4 fit into 9? Two times. Write 2. You have used $2\times 4=8$, and $9-8=1$ hundred is left.
2. **Tens.** 1 hundred is 10 tens. With the 5 tens of the number, you have 15 tens. 4 fits into 15 three times. Write 3. $15-3\times 4=3$ tens are left.
3. **Ones.** 3 tens are 30 ones. With the 2 ones, you have 32. 4 fits into 32 exactly 8 times. Write 8. Nothing is left.

The digits are 2, 3, 8, so $952\div 4=238$. Check: $238\times 4=952$.

::: rule Long division
Take the next digit. How many times does it fit? Write this number down. Multiply, and take the result away. Then do the same with what is left and the next digit.
:::

If it does not fit at all, write a 0 and take the next digit too. In $612\div 6$, the 6 fits into 6 once, then into 1 zero times, then into 12 twice: 102.

## Signs

What is $-3\times(-2)$? Look at the pattern. Each line is 3 larger than the line before:

| | |
|---|---|
| $-3\times 2$ | $-6$ |
| $-3\times 1$ | $-3$ |
| $-3\times 0$ | $0$ |
| $-3\times(-1)$ | $3$ |
| $-3\times(-2)$ | $6$ |

::: rule Signs when you multiply or divide
Same signs give a positive answer: $-3\times(-2)=6$.

Different signs give a negative answer: $-3\times 2=-6$.
:::

And two special numbers: any number times 0 is 0, and you can never divide by 0.

::: why minus times minus
The table shows a pattern. Here is the reason behind it. Splitting a factor must always work, also with negative numbers. Look at $-3\times(2+(-2))$. The bracket is 0, so the answer is 0. Now split it:

$$-3\times 2+(-3)\times(-2)=0$$

The first part is $-6$. Which number brings $-6$ back to 0? Only 6. So $-3\times(-2)$ has to be 6.
:::

## Worked examples

::: example Divide in steps
Q: Work out $156\div 12$.
S: Ask "12 times what is 156?" Start with an easy one: $12\times 10=120$.
S: What is left? $156-120=36$, and $12\times 3=36$.
S: So the answer is $10+3=13$. Check: $12\times 13=156$.
A: 13.
:::

::: example Which one is cheaper?
Q: Shop A sells 6 bottles for \$18. Shop B sells 12 bottles for \$30. Where is one bottle cheaper?
S: Shop A: $18\div 6=3$ dollars for one bottle.
S: Shop B: 2 dollars for each bottle make $12\times 2=24$ dollars. $30-24=6$ dollars are left for 12 bottles. That is half a dollar more for each one.
S: So one bottle costs \$2.50 in Shop B.
A: Shop B, with \$2.50 for one bottle.
:::

::: example Pack the boxes
Q: A factory packs 1,000 light bulbs. A box holds 16 bulbs, and a crate holds 12 boxes. How many full crates are there? How many full boxes and how many single bulbs are left over?
S: How many boxes? $16\times 62=992$, and $1{,}000-992=8$. So there are 62 full boxes, and 8 bulbs are left.
S: How many crates? $12\times 5=60$, and $62-60=2$. So there are 5 full crates, and 2 boxes are left.
S: Check: $5\times 12\times 16+2\times 16+8=960+32+8=1{,}000$.
A: 5 crates, 2 boxes and 8 single bulbs.
:::

## In machine learning

::: note
A neural network does two things millions of times: it multiplies pairs of numbers, and it adds the products. That is most of the work. You already know both operations.
:::

## Practice

::: practice
Q: $34\times 12$
A: 408 := 34*12
H: Split 12 into $10+2$.
S: $34\times 10=340$ and $34\times 2=68$.
S: $340+68=408$
W: 342 :: You added 2. The 2 must be multiplied by 34 too.

Q: $84\div 7$
A: 12 := 84/7
H: $7\times 10=70$. What is left?
S: $84-70=14$, and $7\times 2=14$.
S: So $84\div 7=10+2=12$.

Q: Divide 29 by 5.
A: Quotient || 5 := 29//5
A: Remainder || 4 := 29-5*5
H: Which number in the 5 times table is just below 29?
S: $5\times 5=25$ and $29-25=4$. So 5, remainder 4.

Q: $-8\times(-3)$
A: 24 := (-8)*(-3)
H: Same signs or different signs?
S: Same signs give a positive answer: $-8\times(-3)=24$.
W: -24 :: The size is right. But two equal signs give a positive answer.

Q: $-36\div 9$
A: -4 := -36/9
H: The rule for signs is the same as for multiplying.
S: Different signs give a negative answer: $-36\div 9=-4$.

Q: A recipe for 4 people needs 3 eggs. You have 50 eggs. How many times can you make the full recipe?
A: 16 := 50//3
H: How many groups of 3 are in 50?
S: $3\times 16=48$, and 2 eggs are left. That is not enough for one more.
W: 17 :: For 17 recipes you need 51 eggs. You have only 50.

Q: $861\div 7$
A: 123 := 861/7
H: Start with the 8. How many times does 7 fit?
S: 7 fits into 8 once, and 1 is left. With the 6 that makes 16.
S: 7 fits into 16 two times, and 2 are left. With the 1 that makes 21.
S: 7 fits into 21 three times. So the answer is 123.

Q: $782\div 23$
A: 34 := 782/23
H: 23 does not fit into 7. So start with 78.
S: 23 fits into 78 three times: $3\times 23=69$, and $78-69=9$ is left.
S: With the 2 that makes 92, and $4\times 23=92$. So the answer is 34.
:::

## Common mistakes

::: mistakes
$612\div 6=12$ => $612\div 6=102$. The 6 does not fit into the 1, so write a 0 there.
$34\times 12=340+2$ => $34\times 12=340+68=408$. Multiply both parts by 34.
$-8\times(-3)=-24$ => $-8\times(-3)=24$. Same signs give a positive answer.
"50 students, 12 in a bus, so 4 buses." => Two students are left. You need 5 buses.
:::

## On your own

::: own
Q: A number is divided by 7. The quotient is 13 and the remainder is as large as it can be. What is the number?
A: 97 := 7*13+6
S: A remainder is always smaller than the number you divide by. So the largest one is 6.
S: Go backwards: $7\times 13+6=91+6=97$.
S: Check: 97 divided by 7 is 13, remainder 6. With one more, 98, you would get exactly 14.
:::

## Explain it yourself

::: tell
Q: You know $7\times 12=84$ from splitting: 70 and 14. Explain with rows of dots why splitting is allowed.
S: $7\times 12$ is a picture with 7 rows and 12 dots in each row.
S: Draw a line after 10 dots in every row. On the left are $7\times 10$ dots, on the right $7\times 2$ dots.
S: No dot was added or lost, so the two parts together are still all the dots.
:::
