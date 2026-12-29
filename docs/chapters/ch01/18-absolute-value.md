---
title: Absolute Value
idea: The absolute value of a number is its distance from zero, without the sign.
needs: ["1.5", "1.17"]
terms:
  absolute value: "The distance of a number from 0. Both |5| and |−5| are 5."
  error: "The guess minus the real value."
  mean absolute error: "The mean of the sizes of all errors."
---
A weather forecast is 2 degrees too high on Monday and 2 degrees too low on Tuesday. On average the error is zero. Was the forecast perfect? No, it was wrong on both days. We need a way to say "how far off", and to forget the direction.

## Distance from zero

The **absolute value** of a number is its distance from 0. We write two vertical bars:

$$|5|=5\qquad|-5|=5\qquad|0|=0$$

A distance is never negative, so an absolute value is never negative.

A minus sign outside the bars stays outside: $-|-4|=-4$.

::: rule Absolute value
If the number is negative, remove the minus sign. If it is positive or 0, change nothing.
:::

## Bars work like brackets

Finish the inside first: $|3-8|=|-5|=5$. This is not the same as $|3|-|8|=-5$.

The bars also give you the distance between any two numbers, in either order:

$$|3-(-2)|=5\qquad|-2-3|=5$$

::: rule Distance between two numbers
The distance between $a$ and $b$ is $|a-b|$.
:::

## How wrong was the forecast?

An **error** is the guess minus the real value. Over four days, a forecast has the errors 2, −4, 1 and −3. Add them and divide by 4, and you get $-4\div 4=-1$. This is called the mean of the errors. That looks small, because the positive and negative errors hide each other.

Take the absolute values first: 2, 4, 1 and 3. Their mean is $10\div 4=2.5$. This is the **mean absolute error**. It says: on a typical day, the forecast was 2.5 degrees off.

::: sim errors
Errors that hide each other
Move the sliders until the mean error is 0 while the forecast is still wrong every day. What does the mean absolute error say?
:::

::: note Where this leads
You have just met your first loss function. That is the number that says how wrong a model is. The mean absolute error is a real one, used every day. Training a model means making a number like this small.
:::

::: example Work inside the bars first
Q: Work out $|-6|+|2-9|$.
S: $|-6|=6$
S: $|2-9|=|-7|=7$
S: $6+7=13$
A: 13.
:::

::: example Mean absolute error
Q: Five guesses have the errors 1, −2, 0, 3 and −2. What is the mean absolute error?
S: The sizes are 1, 2, 0, 3 and 2.
S: $1+2+0+3+2=8$
S: $8\div 5=1.6$
A: 1.6.
:::

## Practice

::: practice
Q: $|4-11|$
A: 7 := Abs(4-11)
H: Work inside the bars first.
S: $|4-11|=|-7|=7$
W: -7 :: An absolute value is never negative.

Q: $-|-3|+5$
A: 2 := -Abs(-3)+5
H: The first minus sign is outside the bars. It stays.
S: $-3+5=2$
W: 8 :: The minus sign outside the bars does not go away.

Q: What is the distance between $-8$ and 5?
A: 13 := Abs(-8-5)
H: Subtract, then take the absolute value.
S: $|-8-5|=|-13|=13$
W: 3 :: The numbers are on different sides of 0.

Q: The errors are $-5$, 3, $-1$ and 3.
A: Mean error || 0 := (-5+3-1+3)/4
A: Mean absolute error || 3 := (5+3+1+3)/4
H: For the second one, take the sizes first.
S: $-5+3-1+3=0$, so the mean error is 0.
S: $5+3+1+3=12$ and $12\div 4=3$.

Q: Let $x$ stand for any number. Can $|x|$ be negative?
A: [ ] Yes, if $x$ is negative :: For a negative number the bars remove the minus sign.
A: [x] No, never :: Yes. It is a distance, and the smallest distance is 0.
A: [ ] Yes, if $x$ is 0 :: The absolute value of 0 is 0, which is not negative.
S: $|x|$ is the distance from 0. A distance is 0 or greater than 0.

Q: Order $-6$, 4, $-1$, 7 by their distance from zero, the closest first.
A: -1, 4, -6, 7 := [-1,4,-6,7] !list
H: Compare 6, 4, 1 and 7.
S: The distances are 6, 4, 1 and 7. So the order is $-1$, 4, $-6$, 7.
:::

## Common mistakes

::: mistakes
$|3-8|=|3|-|8|$ => Work inside first: $|3-8|=|-5|=5$.
$-|-4|=4$ => The sign outside stays: $-|-4|=-4$.
"The mean error is 0, so the forecast was perfect." => Look at the mean absolute error.
:::
