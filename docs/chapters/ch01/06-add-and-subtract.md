---
title: Adding and Subtracting
idea: Adding moves right, subtracting moves left, and a negative number turns the direction around.
needs: ["1.3", "1.5"]
terms:
  sum: "The answer when you add."
  difference: "The answer when you subtract."
---
You have 7 dollars and you owe a friend 5 dollars. How much do you really have? Now your friend says "forget the 5 dollars". What changed? Both questions are about adding and subtracting with negative numbers, and both have a simple picture.

## Adding

Adding puts amounts together. The answer is the **sum**: $3+4=7$.

You may change the order, and you may group the numbers as you like. This often makes a sum easier:

$$17+9+3=17+3+9=20+9=29$$

For larger numbers, write them under each other and add the ones first. In $47+38$ the ones give $7+8=15$. That is 1 ten and 5 ones. Write the 5 and carry the 1 to the tens: $4+3+1=8$ tens. The sum is 85.

## Subtracting

Subtracting takes away. The answer is the **difference**: $9-4=5$. Here the order matters: $4-9=-5$.

In $52-27$ you can't take 7 ones from 2 ones. So break one ten into 10 ones. Now 52 is 4 tens and 12 ones. Then $12-7=5$ ones and $4-2=2$ tens: the answer is 25. Check it by adding: $25+27=52$.

## With negative numbers

On the number line, adding a positive number moves right. Adding a negative number moves left.

::: sim jump {"a":-7,"b":12,"range":12}
Jump along the line
Try −7 and 12. Then try two negative numbers. When does the answer land on the other side of 0?
:::

What about subtracting a negative number, as in $2-(-3)$? Think of money. Taking away a debt of 3 dollars makes you 3 dollars richer:

$$2-(-3)=2+3=5$$

::: rule Subtract by adding the opposite
To subtract a number, add its opposite.

$$5-9=5+(-9)=-4$$

$$2-(-3)=2+3=5$$
:::

::: why taking away a debt
You can also see it in a pattern. Each time you take away 1 less, the answer grows by 1:

$$2-2=0\qquad 2-1=1\qquad 2-0=2$$

Go on in the same way. The next number to take away is $-1$, then $-2$, then $-3$. The answers must go on as well: 3, 4, 5. So $2-(-3)=5$.

There is also a check. An answer to a subtraction is right if you can add your way back: $5+(-3)=2$.
:::

::: ask
Q: What is $-4-(-6)$?
A: 2 := -4-(-6)
H: Subtracting $-6$ is the same as adding 6.
S: $-4-(-6)=-4+6=2$
W: -10 :: You added the two sizes. Taking away a negative number moves you to the right.
:::

## Is the answer possible?

Before you trust an answer, make a rough guess with easy numbers. For $398+205$, think $400+200=600$. The exact sum is 603, which is close. If you had found 503 or 6,030, the guess would warn you.

## Worked examples

::: example Carry two times
Q: Work out $368+457$.
S: Ones: $8+7=15$. Write 5, carry 1.
S: Tens: $6+5+1=12$. Write 2, carry 1.
S: Hundreds: $3+4+1=8$.
S: Rough guess: $400+500=900$. The answer 825 is close enough.
A: 825.
:::

::: example An account below zero
Q: You have \$120. You get \$45. Then you pay a bill of \$200. What does the account show?
S: $120+45=165$
S: $165-200=-35$
A: −\$35. You owe the bank 35 dollars.
:::

::: example Find the missing number
Q: Which number belongs in the empty place: $-6-?=4$
S: Ask: what must I take away from $-6$ to reach 4? The answer is larger than the start, so I must take away a negative number.
S: From $-6$ to 4 are 10 steps to the right. Taking away $-10$ moves 10 steps to the right.
S: Check: $-6-(-10)=-6+10=4$.
A: $-10$.
:::

## In machine learning

::: note
Making a rough guess first is one of the best habits in data work. A computer will happily give you an answer that is 100 times too large. Only you know that a person can't be 17 meters tall.
:::

## Practice

::: practice
Q: $256+389$
A: 645 := 256+389
H: Add the ones first. Carry two times.
S: Ones: $6+9=15$. Write 5, carry 1.
S: Tens: $5+8+1=14$. Write 4, carry 1.
S: Hundreds: $2+3+1=6$. So the sum is 645.
W: 535 :: You forgot to carry.

Q: $700-463$
A: 237 := 700-463
H: You can also count up from 463 to 700.
S: From 463 to 500 is 37. From 500 to 700 is 200.
S: $37+200=237$
W: 363 :: In some places you took the smaller digit from the larger one. Check: $363+463$ is not 700.

Q: $-8+3$
A: -5 := -8+3
H: Start at $-8$ and go 3 to the right.
S: $-8+3=-5$. You do not reach 0.
W: -11 :: You went to the left. Adding 3 goes to the right.
W: 5 :: The size is right. But you stay to the left of 0.

Q: $-6-7$
A: -13 := -6-7
H: Start at $-6$ and go 7 to the left.
S: $-6-7=-13$
W: 1 :: You moved to the right. Taking away 7 moves to the left.

Q: $4-(-9)$
A: 13 := 4-(-9)
H: Taking away a debt makes you richer.
S: $4-(-9)=4+9=13$
W: -5 :: This is $4-9$. Look at the second minus sign.

Q: The day starts at $-7$ degrees. It gets 12 degrees warmer, then 4 degrees colder. What is the temperature?
A: 1 := -7+12-4 !udegrees
H: Take one step at a time.
S: $-7+12=5$, and then $5-4=1$.

Q: A bus starts empty. At the first stop 14 people get on. At the second stop 6 get off and 9 get on. At the third stop some people get off, nobody gets on, and 11 people are on the bus. How many got off at the third stop?
A: 6 := 14-6+9-11 !upeople
H: First find out how many people were on the bus before the third stop.
S: After the second stop: $14-6+9=17$ people.
S: At the end there are 11, so $17-11=6$ people got off.
:::

## Common mistakes

::: mistakes
$5-(-2)=3$ => $5-(-2)=5+2=7$. Two minus signs next to each other mean plus.
$-4-3=-1$ => $-4-3=-7$. Subtracting 3 goes further to the left.
$4-9=5$, because the order doesn't matter. => The order matters when you subtract: $4-9=-5$.
:::

## On your own

::: own
Q: In a game you have −15 points. In the next three rounds you get 8 points, lose 5 points, and then a penalty of 12 points from an earlier round is taken away. How many points do you have now?
A: 0 := -15+8-5+12
S: After two rounds: $-15+8-5=-12$.
S: A penalty of 12 points is $-12$. Taking it away means: $-12-(-12)=-12+12=0$.
:::

## Explain it yourself

::: tell
Q: Why does "minus a negative number" make the answer larger? Explain it without the rule "two minus signs make a plus".
S: A negative number can stand for a debt. When a debt is taken away, you have more.
S: Or: subtracting moves left. Subtracting a negative number turns this around, so you move right.
S: You can check by adding back: $2-(-3)=5$ is right because $5+(-3)=2$.
:::
