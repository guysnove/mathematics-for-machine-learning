---
title: A First Look at Statistics
idea: Two numbers tell you a lot about a set of data, one about its center and one about its spread.
needs: ["1.17", "1.18", "1.20"]
terms:
  mean: "The sum of all values divided by how many there are."
  median: "The middle value when the data are in order."
  mode: "The value that appears most often."
  range: "The largest value minus the smallest."
  variance: "The mean of the squared distances from the mean."
  standard deviation: "The square root of the variance. It says how far the values typically are from the mean."
---
Five students take a quiz. Their points are 4, 7, 7, 8 and 9. Can you describe the whole group with one number? With two?

## The center

The **mean** is the sum of the values divided by how many there are:

$$(4+7+7+8+9)\div 5=35\div 5=7$$

You can imagine the values as weights on a board. The mean is the point where the board is in balance.

The **median** is the middle value. First put the data in order. Here the middle one of the five values is 7. If the number of values is even, there are two in the middle. Take their mean: for 3, 5, 8, 10 the median is $(5+8)\div 2=6.5$.

The **mode** is the value that appears most often. Here it is 7 as well.

::: sim balance
Balance the data
Drag one point far to the right. Which one follows it, the mean or the median? Then pull the points apart without moving the mean.
:::

A value far away from the others pulls the mean with it. The median hardly moves. This is why incomes and house prices are often described by the median. A few very rich people would make the mean misleading.

## The spread

Another group has the points 2, 5, 9, 9 and 10. Its mean is also 7. But this group is much more mixed. So we need a second number, for the spread.

The **range** is the largest value minus the smallest: $9-4=5$ for the first group. It is easy, but it looks at only two values.

A better way uses all values. Subtract the mean of 7 from each one. A minus sign says that the value is below the mean.

| Value | Value − mean | Squared |
|---|---|---|
| 4 | $-3$ | 9 |
| 7 | 0 | 0 |
| 7 | 0 | 0 |
| 8 | 1 | 1 |
| 9 | 2 | 4 |

::: why why we square the differences
These differences always add up to 0, so their mean tells us nothing. A square is never negative, so the squares can't hide each other. The mean of the squares is the **variance**:
:::

$$(9+0+0+1+4)\div 5=14\div 5=2.8$$

The variance is in squared points, which is hard to imagine. So take the root. This is the **standard deviation**:

$$\sqrt{2.8}\approx 1.67$$

A typical student is about 1.67 points away from the mean. In the other group it is about 3.03, almost twice as much.

::: rule Standard deviation
1. Find the mean.
2. Subtract the mean from every value.
3. Square these differences.
4. Take the mean of the squares. This is the variance.
5. Take the square root.
:::

When the data are only a sample, and you want to estimate the variance of the larger group, statisticians usually divide by one less than the number of values. In this chapter we always divide by the number of values.

::: ask
Q: The variance of some waiting times is 25. What is the standard deviation?
A: 5 := sqrt(25)
H: The last step is a root.
S: $\sqrt{25}=5$
W: 12.5 :: You took a half. You need the square root.
:::

## Mean of a table

Ten customers give stars: 2 people give 1 star, 5 people give 2 stars, and 3 people give 3 stars. The mean is

$$(1\times 2+2\times 5+3\times 3)\div 10=21\div 10=2.1$$

Divide by the 10 people, not by the 3 rows of the table.

## Worked examples

::: example Mean and median
Q: Find the mean and the median of 12, 15, 11, 18, 14, 20.
S: Sum: $12+15+11+18+14+20=90$. Mean: $90\div 6=15$.
S: In order: 11, 12, 14, 15, 18, 20. The two in the middle are 14 and 15.
S: Median: $(14+15)\div 2=14.5$.
A: The mean is 15 and the median is 14.5.
:::

::: example Variance and standard deviation
Q: Find the variance and the standard deviation of 2, 4, 6.
S: Mean: $(2+4+6)\div 3=4$.
S: Differences: $-2$, 0, 2. Squares: 4, 0, 4.
S: Variance: $8\div 3\approx 2.67$.
S: Standard deviation: $\sqrt{\frac{8}{3}}\approx 1.63$.
A: The variance is about 2.67, and the standard deviation is about 1.63.
:::

::: example Find the missing value
Q: Five numbers have the mean 12. Four of them are 8, 10, 13 and 14. What is the fifth number? How large is the standard deviation of all five?
S: The mean is 12, so the sum is $5\times 12=60$.
S: The four known numbers: $8+10+13+14=45$. The fifth one is $60-45=15$.
S: Differences from 12: $-4$, $-2$, 1, 2 and 3. Squares: 16, 4, 1, 4 and 9.
S: Variance: $(16+4+1+4+9)\div 5=34\div 5=6.8$. Standard deviation: $\sqrt{6.8}\approx 2.61$.
A: The fifth number is 15, and the standard deviation is about 2.61.
:::

## In machine learning

::: note
Before a model is trained, people often change every column of the data so that its mean is 0 and its standard deviation is 1. This is called standardizing. (A column with the same value everywhere has the standard deviation 0. It can't be standardized, because you can't divide by 0.) It stops a column with large numbers, such as income, from drowning a column with small numbers, such as age.
:::

## Practice

::: practice
Q: Find the mean of 6, 9, 10, 15.
A: 10 := (6+9+10+15)/4
H: Add, then divide by 4.
S: $6+9+10+15=40$ and $40\div 4=10$.

Q: Find the median of 3, 8, 1, 9, 5.
A: 5 := sorted([3,8,1,9,5])[2]
H: Put the values in order first.
S: 1, 3, 5, 8, 9. The one in the middle is 5.
W: 1 :: This is the middle of the list as it is written. Put it in order first.

Q: Look at 4, 6, 6, 2, 9, 6, 3.
A: Mode || 6 := 6
A: Range || 7 := 9-2
H: Which value appears most often? What are the largest and the smallest?
S: 6 appears three times. The range is $9-2=7$.

Q: Find the variance and the standard deviation of 3, 5, 7, 9.
A: Variance || 5 := ((3-6)^2+(5-6)^2+(7-6)^2+(9-6)^2)/4
A: Standard deviation, two digits after the point || 2.24 := sqrt(5) !~0.005 !decimal
H: The mean is 6.
S: Differences: $-3$, $-1$, 1, 3. Squares: 9, 1, 1, 9.
S: $(9+1+1+9)\div 4=20\div 4=5$, and $\sqrt{5}\approx 2.24$.

Q: 4 students have 5 points each, and 6 students have 8 points each. What is the mean?
A: 6.8 := (4*5+6*8)/10
H: How many points do all ten students have together?
S: $4\times 5+6\times 8=20+48=68$ and $68\div 10=6.8$.
W: 6.5 :: This is the middle of 5 and 8. But more students have 8 points.

Q: In a street, nine families earn about the same. Then a billionaire moves in. Which number changes only a little?
A: [ ] The mean income :: One huge value pulls the mean up very far.
A: [x] The median income :: Yes. The median depends only on the middle of the ordered list.
A: [ ] The range of the incomes :: The range uses the largest value, so it becomes enormous.
S: The mean adds all values, and the range uses the largest one. The median looks only at the middle.
:::

## Common mistakes

::: mistakes
The median of 9, 1, 5 is 1, because it is in the middle. => Put them in order first: 1, 5, 9. The median is 5.
Giving the variance as the standard deviation. => Take the square root at the end.
"Two groups have the same mean, so they are the same." => Look at the spread too.
:::

## On your own

::: own
Q: The numbers 3, 5, 7 and 9 have the mean 6 and the variance 5. Now add 100 to every number. Then multiply every new number by 2. What are the mean and the variance at the end?
A: mean || 212 := 2*(6+100)
A: variance || 20 := 4*5
S: Adding 100 moves all values and the mean together. The mean is 106. The differences from the mean stay the same, so the variance is still 5.
S: Multiplying by 2 doubles the mean: $2\times 106=212$.
S: It also doubles every difference. The squares become 4 times as large, so the variance is $4\times 5=20$.
:::

%% ((9*75+25)/10) == 70
%% (9*(75-70)**2+(25-70)**2)/10 == 15**2

## Explain it yourself

::: tell
Q: Two classes have the same mean in a test, 70 points. Class A has the standard deviation 3, and class B has 15. What does this tell you about the two classes?
S: The center is the same. On average the classes are equally good.
S: The points in class B are spread out much more. A typical distance from the mean is about 15 points, and only about 3 in class A.
S: The two numbers do not tell you the shape. Nine students with 75 points and one with 25 also have the mean 70 and the standard deviation 15, and nobody is far above 70. To know more, you must look at the data.
:::
