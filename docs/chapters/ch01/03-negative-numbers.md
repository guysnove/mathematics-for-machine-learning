---
title: Negative Numbers
idea: Numbers continue below zero, and further left on the line always means smaller.
needs: ["1.2"]
terms:
  negative number: "A number less than 0, written with a minus sign, such as −3."
  positive number: "A number greater than 0."
  opposites: "Two numbers equally far from 0 on different sides, such as 3 and −3. Zero is its own opposite."
  integers: "The whole numbers and their opposites: …, −2, −1, 0, 1, 2, …"
---
It is 5 degrees outside. In the night it gets 8 degrees colder. How cold is it now? Count down: 5, 4, 3, 2, 1, 0. You have used only 5 of the 8 degrees. The numbers must continue below zero.

## Below zero

After zero, three more degrees go down. The answer is 3 degrees below zero. We write $-3$ and say "negative three".

A **negative number** is less than zero. A **positive number** is greater than zero. Zero itself is neither.

You meet negative numbers often:

- $-3$ degrees: it is colder than zero.
- $-40$ dollars in an account: you owe the bank 40 dollars.
- Floor $-1$: one floor below the ground floor.
- A profit of $-120$ dollars: the shop lost money.

::: sim jump {"a":5,"b":-8,"la":"Temperature now","lb":"Change","unit":" degrees"}
Warmer and colder
Start at 5 and go 8 to the left. Then find a change that takes you from −4 to 4. What do you notice about its size?
:::

## A mirror at zero

Look at 3 and $-3$. Both are three steps from zero, on different sides. They are **opposites**. The opposite of 5 is $-5$. The opposite of $-5$ is 5. The opposite of 0 is 0.

The whole numbers and all their opposites are the **integers**:

$$\{\dots, -3, -2, -1, 0, 1, 2, 3, \dots\}$$

## Which one is smaller?

This part surprises many people. Which is colder, $-2$ degrees or $-5$ degrees? It is $-5$. It lies further below zero. So

$$-5<-2$$

even though $5>2$.

::: why the mirror turns the order around
Think of money. Having 5 dollars is more than having 2 dollars. But owing 5 dollars is worse than owing 2 dollars. On the line you see the same thing. 5 is further from zero than 2, on the right side. Its mirror image $-5$ is just as far from zero, on the left side. So "further from zero" means larger on the right, and smaller on the left.
:::

::: rule Left is less
On a number line, the number further to the left is always smaller. This works for all numbers, positive and negative.
:::

::: ask
Q: Which number is the smallest?
A: [ ] $-1$ :: This one is only one step below zero.
A: [x] $-9$ :: Yes. It is nine steps below zero, further left than all the others.
A: [ ] 0 :: Zero is greater than every negative number.
A: [ ] 3 :: A positive number is greater than every negative number.
S: Put them on a line from left to right: $-9<-1<0<3$.
:::

## One sign, two jobs

The small line has two jobs. Between two numbers it means "take away": $8-3=5$. In front of a single number it means "negative": $-3$. In $2-(-3)$ you see both. The brackets show that the second sign belongs to the 3.

Negative numbers also describe change. If the shop had 15 customers on Tuesday and 9 on Wednesday, the change is $9-15=-6$. The minus sign says "fewer".

## Worked examples

::: example Cold night
Q: At midnight it is 4 degrees. By 6 in the morning it is 9 degrees colder. What is the temperature?
S: Go left from 4. Four steps bring you to 0.
S: There are $9-4=5$ steps left. They bring you to $-5$.
S: As one calculation: $4-9=-5$.
A: $-5$ degrees.
:::

::: example Good and bad weeks
Q: A shop made these profits in four weeks: \$200, −\$50, \$120, −\$30. Which week was the worst?
S: Two weeks are negative, so the shop lost money in weeks 2 and 4.
S: $-50<-30$, because $-50$ is further below zero.
A: Week 2, with a loss of \$50.
:::

::: example Elevator
Q: An elevator starts at floor 3. It goes 5 floors down, then 1 floor up, then 4 floors down. On which floor is it now? What was the lowest floor on the way?
S: 5 down from 3: three floors bring you to 0, and two more to $-2$.
S: 1 up: $-2+1=-1$.
S: 4 down: $-1-4=-5$.
S: The stops were $-2$, $-1$ and $-5$. The one furthest left on the number line is $-5$.
A: It is on floor $-5$, and that is also the lowest floor.
:::

## In machine learning

::: note
When a model learns, it keeps asking: "should I make this number larger or smaller, and by how much?" The answer is one number with a sign. The sign gives the direction.
:::

## Practice

::: practice
Q: Write each one as an integer.
A: 12 meters below the sea || -12 := 0-12
A: 40 dollars come in || 40 := 0+40
H: Below zero, or money going out, is negative.
S: Below the sea is below zero: $-12$. Money that comes in is positive: 40.

Q: What is the opposite of $-4$?
A: 4 := 0-(-4)
H: Go to the other side of zero, equally far away.
S: $-4$ is four steps to the left of 0. Its opposite is four steps to the right: 4.

Q: Order these from small to large: $-4$, 7, $-10$, 0, 2.
A: -10, -4, 0, 2, 7 := sorted([-4,7,-10,0,2]) !list
H: Which one is furthest to the left?
S: $-10<-4<0<2<7$

Q: It is $-2$ degrees. Then it gets 7 degrees warmer. What is the temperature?
A: 5 := -2+7 !udegrees
H: Go right. How many steps bring you to 0?
S: Two steps bring you to 0. Five more bring you to 5: $-2+7=5$.
W: -9 :: You went to the left. Warmer means to the right.
W: 9 :: You started at 2. Look at the sign again.

Q: Which sign belongs between $-6$ and $-2$?
A: [x] $<$ :: Yes. $-6$ is further to the left, so it is smaller.
A: [ ] $>$ :: 6 is greater than 2, but $-6$ is further below zero than $-2$.
A: [ ] $=$ :: They are different places on the line.
S: $-6$ is six steps below zero and $-2$ only two. So $-6<-2$.

Q: Monday had 18 customers and Tuesday had 14. Write the change from Monday to Tuesday as an integer.
A: -4 := 14-18
H: New number minus old number.
S: $14-18=-4$. There were 4 fewer customers.
W: 4 :: The size is right, but the number of customers went down.
:::

## Common mistakes

::: mistakes
$-8>-3$, because 8 is greater than 3. => $-8<-3$. It is further to the left.
Calling 0 a positive number. => Zero is neither positive nor negative.
Writing a loss of 50 dollars as a profit of 50. => Keep the sign: the profit is $-50$ dollars.
:::

## On your own

::: own
Q: Four cities have the temperatures $-7$, $-12$, 3 and $-1$ degrees. By how many degrees is the warmest city warmer than the coldest one?
A: 15 := 3+12
S: The warmest is 3 degrees. The coldest is the one furthest left: $-12$.
S: From $-12$ up to 0 are 12 degrees, and from 0 to 3 are 3 more: $12+3=15$.
:::

## Explain it yourself

::: tell
Q: A friend says: "$-10$ is larger than $-2$, because 10 is larger than 2." Explain what is wrong.
S: On the number line, the number further left is smaller.
S: $-10$ lies further left than $-2$, so $-10<-2$.
S: An example, such as: 10 degrees below zero is colder than 2 degrees below zero.
:::
