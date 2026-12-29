---
title: Counting Numbers and Place Value
idea: Ten digits are enough to write every whole number, because the place of a digit changes its value.
needs: ["1.1"]
terms:
  natural numbers: "The counting numbers 1, 2, 3, and so on. In this book they start at 1."
  whole numbers: "The natural numbers together with 0."
  digit: "One of the ten marks 0 to 9 that we use to write numbers."
  place value: "The value a digit gets from its place: in 347 the 3 means 300."
---
A shepherd has no written numbers. Every morning she puts one small stone in a bag for each sheep that leaves. Every evening she takes one stone out for each sheep that returns. If a stone stays in the bag, a sheep is missing. She counts perfectly, without a single number word.

## The natural numbers

The numbers we count with are the **natural numbers**: 1, 2, 3, 4, 5, and so on. We write them like this:

$$\{1, 2, 3, \dots\}$$

The curly brackets hold the list together. The three dots mean "continue in the same way, forever".

Is there a largest one? No. Take any natural number and add 1. You get a larger one. So the list never ends.

## Zero

When you sell the last apple, how many are on the shelf? Zero. Zero answers the question "how many?" when there are none.

The natural numbers together with 0 are the **whole numbers**:

$$\{0, 1, 2, 3, \dots\}$$

Some books let the natural numbers start at 0. This book starts them at 1. When you read another book, check what it does.

## Ten digits for every number

A **digit** is one of the ten marks 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Ten marks are enough for every number, because the place of a digit changes its value. This is called **place value**.

::: sim place
Build a number
Set the hundreds, the tens and the ones. One large square is 100, one bar is 10, one small square is 1. What happens when the tens are 0?
:::

In 347, the 3 means 3 hundreds, the 4 means 4 tens, and the 7 means 7 ones:

$$347=300+40+7$$

Zero does real work here. In 407, the 0 says "no tens". Without it you would write 47, which is a different number.

::: rule Place value
Each place is worth ten times the place to its right.
:::

## Which one is larger?

We use two signs to compare. $5<9$ says "5 is less than 9". $9>5$ says "9 is greater than 5". The open side always looks at the larger number.

To compare two whole numbers:

1. The number with more digits is larger: $809>98$. (Zeros in front don't count: 007 is just 7.)
2. With the same number of digits, start at the left. The first place where the digits differ decides: $350>305$, because 5 tens are more than 0 tens.

::: why more digits win
The smallest number with three digits is 100. The largest number with two digits is 99. So even the smallest one with three digits is larger than every number with two digits. The same is true for four digits and three: 1,000 comes after 999.

Now take two numbers with the same number of digits, such as 350 and 305. The hundreds are equal. The tens differ, and one ten more is worth 10. All that the ones can add is 9. So the ones can never make up for a missing ten, and you can stop at the first place that differs.
:::

## Worked examples

::: example Put them in order
Q: Order 305, 53, 350 and 35, from small to large.
S: Numbers with two digits come first: 35 and 53. Since 3 tens are less than 5 tens, $35<53$.
S: Then 305 and 350. The hundreds are equal. 0 tens are less than 5 tens, so $305<350$.
A: 35, 53, 305, 350.
:::

::: example How many answers are possible?
Q: A small parking lot has 5 spaces. How many different answers are there to "how many spaces are free?"
S: The lot can be full, so 0 is possible. It can be empty, so 5 is possible.
S: The list is 0, 1, 2, 3, 4, 5.
A: 6 different answers, not 5. Zero counts too.
:::

::: example A number puzzle
Q: You have the four digit cards 4, 0, 7 and 2. Each card is used once. What is the largest number with four digits, and what is the smallest one?
S: The first place is worth most. For the largest number, put the largest digit there, then the next one: 7,420.
S: For the smallest number, you want the smallest digit in front. But 0 can't stand there. Then it would be a number with only three digits.
S: So put the 2 in front. Now the 0 may come, then 4 and 7: 2,047.
A: The largest is 7,420 and the smallest is 2,047.
:::

## In machine learning

::: note
A computer counts too: words in a message, clicks on a page, pictures with a cat. Every count is a whole number, and 0 is a possible count. Forgetting that 0 can happen is a common mistake in data work.
:::

## Practice

::: practice
Q: In 4,062, how much is the digit 6 worth?
A: 60 := 4062-4002
H: Count the places from the right: ones, tens, hundreds, thousands.
S: The 6 is in the tens place: $6\times 10=60$.
W: 6 :: 6 is the digit. Its place makes it worth more.
W: 600 :: The hundreds digit is 0. Look one place further to the right.

Q: Write the number that has 7 hundreds, 0 tens and 3 ones.
A: 703 := 7*100+0*10+3
H: The empty place needs a digit too.
S: $700+0+3=703$
W: 73 :: The tens place is missing. Zero has to hold it open.

Q: Order these numbers from small to large: 890, 98, 809, 89.
A: 89, 98, 809, 890 := sorted([890,98,809,89]) !list
H: First look at the number of digits.
S: Two digits: $89<98$. Three digits: $809<890$.

Q: What is the next natural number after 999?
A: 1000 := 999+1
H: Add 1.
S: $999+1=1{,}000$. All three places are full, so we need a new place.

Q: A question asks how many pets a person has, from 0 up to 5. How many different answers are possible?
A: 6 := 5-0+1
H: Write the list and count it.
S: 0, 1, 2, 3, 4, 5. There are 6 numbers in the list.
W: 5 :: Zero pets is an answer too.

Q: Which statement is true in this book?
A: [ ] 0 is a natural number. :: In this book the natural numbers start at 1.
A: [x] 0 is a whole number but not a natural number. :: Yes. The whole numbers are the natural numbers and 0.
A: [ ] 2.5 is a whole number. :: 2.5 lies between 2 and 3. The whole numbers jump from 2 to 3.
A: [ ] There is a largest whole number. :: Add 1 to any number and you have a larger one.
S: The whole numbers are 0, 1, 2, 3 and so on. The natural numbers are the same list without 0.
:::

## Common mistakes

::: mistakes
Leaving 0 out of a list of possible counts. => Ask "can there be none?" If yes, start the list at 0.
Reading 305 and 350 as equal because they have the same digits. => $305<350$. The same digit in another place has another value.
:::

## On your own

::: own
Q: A number has three digits. The hundreds digit is 3 more than the ones digit. The tens digit is 0. All three digits together make 11. Which number is it?
A: 704 := 100*7+10*0+4
S: The tens digit gives nothing, so the hundreds digit and the ones digit together make 11.
S: Try pairs that make 11 and are 3 apart: 9 and 2 are 7 apart, 8 and 3 are 5 apart, 7 and 4 are 3 apart.
S: The hundreds digit is the larger one: 704.
:::

## Explain it yourself

::: tell
Q: Why does 407 need the zero? What does the zero do there?
S: The place of a digit decides what it is worth.
S: The zero says that there are no tens.
S: Without it, the 4 would move to the tens place, and the number would be 47.
:::
