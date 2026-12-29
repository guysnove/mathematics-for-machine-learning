---
title: Decimal Numbers
idea: The places continue to the right of the point, and each one is ten times smaller.
needs: ["1.2", "1.4"]
terms:
  decimal number: "A number with a decimal point. The digits after the point are tenths, hundredths, and so on."
  rounding: "Replacing a number by a close one with fewer digits."
---
Which is larger, 0.5 or 0.45? Many people choose 0.45, because 45 is larger than 5. But 0.5 is larger. To see why, we go back to place value.

## Places after the point

In a whole number, each place is ten times the place to its right. Go on past the ones. The next place is ten times smaller than 1: a tenth. Then comes a hundredth, then a thousandth. The point shows where the ones end.

A **decimal number** such as 3.47 is therefore 3 ones, 4 tenths and 7 hundredths:

$$3.47=3+\frac{4}{10}+\frac{7}{100}$$

Say "three point four seven", digit by digit. "Three point forty-seven" is where the trouble with 0.45 begins.

::: sim hundred
Tenths and hundredths
Each large square is 1. A full column is a tenth. A small square is a hundredth. Compare 0.5 with 0.45. Then find a number between 0.4 and 0.41. Can this picture show it?
:::

## Compare

Write zeros at the end until both numbers have the same number of digits after the point. This changes nothing, because $0.5=0.50$. Now compare: 50 hundredths are more than 45 hundredths. So $0.5>0.45$.

## Calculate

**Add and subtract** with the points under each other. Then tenths meet tenths: $2.50+1.75=4.25$.

**Times 10** moves every digit one place to the left: $3.47\times 10=34.7$. **Divided by 10** moves them to the right: $3.47\div 10=0.347$.

**Multiply** as if both numbers were whole. Then count the digits after the point in both numbers together. Place the point in the answer so that it has the same number of digits after it. In $0.3\times 0.2$ we have $3\times 2=6$. Each number has one digit after the point, together two. So the answer is $0.06$.

Does this make sense? Yes: $\frac{3}{10}\times\frac{2}{10}=\frac{6}{100}$.

::: rule Multiply decimals
Multiply the digits. Then give the answer as many digits after the point as both numbers have together.
:::

**Divide by a whole number** as usual. When you pass the point, write the point in the answer too: $7.2\div 3=2.4$.

::: why the same question in tenths
**Divide by a decimal number** with a trick. How many times do 0.3 dollars fit into 12 dollars? Count in tenths of a dollar instead. Then the question is: how many times do 3 tenths fit into 120 tenths? So

$$12\div 0.3=120\div 3=40$$
:::

::: rule Divide by a decimal number
Multiply **both** numbers by 10, 100 or 1,000, until the second one is a whole number. Then divide. The answer stays the same.
:::

This is the same idea as for fractions: you multiply the top and the bottom by the same number. And don't be surprised that 40 is larger than 12. Dividing by a number between 0 and 1 makes a positive number larger.

## Round

**Rounding** makes a number shorter. Look at the first digit that you drop. If it is 5 or more, round up. If it is 4 or less, keep the digit before it. (This is the usual rule for positive numbers.)

- 3.476 with one digit after the point: the next digit is 7, so 3.5.
- 3.476 with two digits after the point: the next digit is 6, so 3.48.
- 9.96 with one digit after the point: the next digit is 6, so the last 9 goes up. It becomes 10, and you carry the 1. The result is 10.0.

We write $3.476\approx 3.48$. The wavy sign means "is about".

Round only at the end of a calculation. If you round in the middle, small errors add up.

## Worked examples

::: example Three notebooks
Q: One notebook costs \$2.40. How much do three cost?
S: Leave out the point: $3\times 24=72$ (we can drop the last 0 of 2.40).
S: 2.4 has one digit after the point, so the answer has one: 7.2.
A: \$7.20.
:::

::: example Order three heights
Q: Order 1.62, 1.7 and 1.65 from small to large.
S: Give all of them two digits: 1.62, 1.70, 1.65.
S: The ones are equal. Compare the hundredths: $62<65<70$.
A: 1.62, 1.65, 1.7.
:::

::: example How many glasses?
Q: A bottle holds 1.5 liters. A glass holds 0.25 liters. How many glasses can you fill?
S: The question is $1.5\div 0.25$. Two digits after the point, so multiply both numbers by 100.
S: $150\div 25=6$
A: 6 glasses.
:::

::: example Round first, or at the end?
Q: You want $2.6\times 3.4$ and $2.4\times 3.4$, both rounded to a whole number. One friend rounds the numbers first. Another friend rounds only at the end. Who gets the right whole number?
S: First product. Exact: $26\times 34=884$. Two digits after the points together, so $2.6\times 3.4=8.84$. The right whole number is 9.
S: Rounding first gives $3\times 3=9$. Both friends say 9. That is a tie.
S: Second product. Exact: $2.4\times 3.4=8.16$. The right whole number is 8. Rounding first gives $2\times 3=6$. That is wrong.
A: For the first product both are right. For the second one, only the friend who rounds at the end is right. Rounding at the end always works. Rounding first works only sometimes.
:::

## In machine learning

::: note
The numbers inside a trained model are decimal numbers such as 0.0137 or $-1.204$. A large model has billions of them. To save memory, engineers often store them with fewer digits. This is rounding, on a huge scale.
:::

## Practice

::: practice
Q: Order from small to large: 0.3, 0.29, 0.31.
A: 0.29, 0.3, 0.31 := sorted([0.3,0.29,0.31]) !list
H: Write 0.3 as 0.30.
S: 29, 30 and 31 hundredths: $0.29<0.30<0.31$.

Q: Round 5.382 to one digit after the point.
A: 5.4 := floor(5.382*10+1/2)/10 !decimal
H: Look at the second digit after the point.
S: The next digit is 8, so round up: $5.382\approx 5.4$.
W: 5.3 :: The first digit you drop is 8. That is 5 or more, so round up.

Q: $4.6+2.78$
A: 7.38 := 4.6+2.78
H: Write 4.60 and put the points under each other.
S: $4.60+2.78=7.38$
W: 3.24 :: You put the last digits under each other. The points must line up.

Q: $10-3.45$
A: 6.55 := 10-3.45
H: Write 10 as 10.00.
S: $10.00-3.45=6.55$
W: 7.55 :: Check it by adding: this plus 3.45 gives 11.

Q: $0.6\times 0.3$
A: 0.18 := 0.6*0.3
H: $6\times 3=18$. How many digits after the points are there together?
S: Two digits after the points, so $0.6\times 0.3=0.18$.

Q: $0.05\times 100$
A: 5 := 0.05*100
H: Times 100 moves the digits two places to the left.
S: $0.05\times 100=5$

Q: $5.4\div 0.6$
A: 9 := 5.4/0.6
H: Multiply both numbers by 10.
S: $5.4\div 0.6=54\div 6=9$
W: 0.9 :: You multiplied only one of the two numbers by 10.

Q: $4.2\div 0.07$
A: 60 := 4.2/0.07
H: Multiply both numbers by 100. Then 4.2 becomes 420.
S: $4.2\div 0.07=420\div 7=60$
W: 6 :: 4.2 times 100 is 420, not 42.
:::

## Common mistakes

::: mistakes
$12\div 0.3=4$ => $12\div 0.3=120\div 3=40$. Multiply both numbers by 10.
$0.45>0.5$, because 45 is greater than 5. => $0.45<0.50$. Compare digits in the same place.
$0.3\times 0.2=0.6$ => $0.3\times 0.2=0.06$. Two digits after the points.
:::

## On your own

::: own
Q: A stack of 500 equal sheets of paper is 5.2 centimeters high. How thick is one sheet, in millimeters? (1 centimeter is 10 millimeters.)
A: 0.104 := 52/500
S: 5.2 centimeters are 52 millimeters.
S: $52\div 500=0.104$. For example: $52\div 5=10.4$, and then divide by 100.
S: Does it make sense? About a tenth of a millimeter for a sheet of paper. Yes.
:::

## Explain it yourself

::: tell
Q: A friend says: "0.125 is larger than 0.4, because 125 is larger than 4." Explain with tenths and hundredths what is wrong.
S: The first place after the point is tenths. 0.4 has 4 tenths, and 0.125 has only 1 tenth.
S: With the same number of digits you see it: $0.4=0.400$, and 400 thousandths are more than 125 thousandths.
S: More digits do not make a decimal number larger. They can only describe its place on the line in more detail. And zeros at the end change nothing: 0.50 and 0.5 are the same number.
:::
