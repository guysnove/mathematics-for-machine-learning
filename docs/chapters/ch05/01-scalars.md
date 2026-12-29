---
title: Scalars
idea: A single number can stretch, shrink or flip a whole list of data.
needs: ["1.23", "2.3"]
terms:
  scalar: "A single number, in contrast to a list or a table."
  shape: "How many rows and columns something has, such as 3 × 5."
---
A recipe for 2 people becomes a recipe for 6 when you multiply everything by 3. One number changes the whole list, and the list keeps its character. In linear algebra this one number has a name.

## Number, list, table

- A **scalar** is a single number, such as 7 or $-0.5$.
- A **vector** is a list of numbers.
- A **matrix** is a table of numbers.

The **shape** says how many rows and columns there are, always rows first. A table with 3 rows and 5 columns has the shape $3\times 5$. A list of 4 numbers, written as a column, has the shape $4\times 1$.

We write scalars as normal letters ($c$), vectors as bold small letters ($\mathbf{v}$), and matrices as large letters ($A$).

## Scale and shift a data set

Take the values 2, 4, 6, 8. Their mean is 5. Multiply all of them by 3: 6, 12, 18, 24. The mean is now 15.

::: sim scaledata
Stretch and move the data
Multiply and add. Which of the two changes the spread? What does a negative number do?
:::

::: rule What happens to mean and spread
Multiply every value by $c$: the mean is multiplied by $c$, the standard deviation by $|c|$, the variance by $c^2$.

Add $d$ to every value: the mean grows by $d$. The standard deviation and the variance stay the same.
:::

::: why why the variance grows with the square
Let the values be $x_1,\dots,x_n$ with the mean $\bar{x}$. Multiply each one by $c$ and add $d$. The new mean is $c\,\bar{x}+d$. Now look at the difference between one value and the mean. It has a sign: plus above the mean, minus below.

$$(c\,x_i+d)-(c\,\bar{x}+d)=c\,(x_i-\bar{x})$$

The $d$ cancels, so moving the data changes no difference. Every difference is multiplied by $c$. With $c=-3$, a difference of 2 becomes $-6$, and the distance grows from 2 to 6. So distances are multiplied by $|c|$. The variance is the mean of the squared differences, so it is multiplied by $c^2$. The standard deviation is the root of the variance, and $\sqrt{c^2}=|c|$.
:::

Why $|c|$? A spread is a kind of distance, and a distance is never negative.

::: ask
Q: The mean of some data is 12 and the standard deviation is 3. Every value is multiplied by 5. What is the new variance?
A: 225 := (3*5)^2
H: First find the new standard deviation.
S: New standard deviation: $5\times 3=15$.
S: Variance: $15^2=225$.
W: 45 :: The old variance is 9. It grows by the factor $5^2$, not by 5.
:::

## One step to z-scores

In [[4.15]] you met the z-score $z=\frac{x-\mu}{\sigma}$. Here $\mu$ is the mean and $\sigma$ is the standard deviation. Now you can see what it does. First it shifts the data, so that the mean is 0. Then it scales them, so that the standard deviation is 1. The units disappear, because you divide centimeters by centimeters. (This needs $\sigma>0$. If all values are the same, there is no spread and no z-score.)

## Worked examples

::: example From meters to centimeters
Q: Heights have the mean 1.7 meters and the standard deviation 0.1 meters. What are they in centimeters?
S: Every value is multiplied by 100.
S: Mean: $100\times 1.7=170$. Standard deviation: $100\times 0.1=10$.
A: 170 centimeters and 10 centimeters.
:::

::: example Celsius to Fahrenheit
Q: The mean temperature is 25 °C with a standard deviation of 4 °C. What is it in Fahrenheit, with $F=1.8C+32$?
S: Mean: $1.8\times 25+32=77$.
S: Standard deviation: only the factor counts. $1.8\times 4=7.2$.
A: Mean 77 °F, standard deviation 7.2 °F.
:::

::: example Give a test a new scale
Q: A test has the mean 54 and the standard deviation 6. A teacher wants to change the points with the rule $y=cx+d$, so that the new mean is 70 and the new standard deviation is 9. Find $c$ and $d$, with a positive $c$. What does a student with 60 points get?
S: Only $c$ changes the spread: $6c=9$, so $c=1.5$.
S: The mean: $1.5\times 54+d=70$, so $81+d=70$ and $d=-11$.
S: 60 points become $1.5\times 60-11=79$.
S: Check with z-scores: $\frac{60-54}{6}=1$ and $\frac{79-70}{9}=1$. The student is still 1 standard deviation above the mean.
A: $c=1.5$, $d=-11$, and the student gets 79 points.
:::

%% 1.8*25+32 == 77
%% (-3)**2*16 == 144
%% (42-50)/4 == -2

## In machine learning

::: note
In machine learning code, shapes are everything. "Shapes do not match" is probably the most common error message. Get used to asking of every object: is this a number, a list or a table, and how large is it?
:::

## Practice

::: practice
Q: What is the shape of a table with 200 people as rows and 5 facts about each as columns?
A: [ ] $5\times 200$ :: Rows come first, and the rows are the people.
A: [x] $200\times 5$ :: Yes. 200 rows and 5 columns.
A: [ ] 1,000 :: This is how many numbers there are, not the shape.
S: Rows first, then columns: $200\times 5$.

Q: Mean 20, standard deviation 4. You subtract 7 from every value.
A: New mean || 13 := 20-7
A: New standard deviation || 4 := 4
H: Does a shift change the distances between the values?
S: The mean moves to 13. The spread stays 4.

Q: The variance is 16. Every value is multiplied by $-3$. What is the new variance?
A: 144 := 16*(-3)^2
H: The variance grows by the square of the factor.
S: $16\times(-3)^2=16\times 9=144$
W: -48 :: A variance is never negative.

Q: A value is 42, the mean is 50, and the standard deviation is 4. What is the z-score?
A: -2 := (42-50)/4
H: How many standard deviations away is it, and on which side?
S: $\frac{42-50}{4}=-2$

Q: Why have z-scores no unit?
A: [ ] Because they are rounded :: Rounding does not remove a unit.
A: [x] Because you divide two quantities with the same unit :: Yes. The same unit is on top and below, so it cancels.
A: [ ] Because the mean is 0 :: A mean of 0 centimeters still has a unit.
S: The top and the bottom have the same unit. In a fraction it cancels.
:::

## Common mistakes

::: mistakes
Adding 10 to all values makes the standard deviation larger. => It stays the same. All distances stay the same.
The variance grows by the factor $c$. => It grows by $c^2$.
:::

## On your own

::: own
Q: The values of a data set are $x_1,\dots,x_n$ with the mean 10 and the variance 4. What is the mean of the squares, $\frac{1}{n}\sum x_i^2$?
A: 104 := 4+10^2
S: The variance is the mean of $(x_i-10)^2=x_i^2-20x_i+100$.
S: Take the mean of each part, and call the mean of the squares $m$: $m-20\times 10+100=4$.
S: So the mean of the squares is $4+200-100=104$. In general it is the variance plus the square of the mean.
:::

## Explain it yourself

::: tell
Q: A company raises every salary by 100 dollars. Another one raises every salary by 5%. What happens to the mean and to the standard deviation in each company?
S: 100 dollars for everybody moves all values. The mean grows by 100, and the spread stays the same.
S: 5% for everybody multiplies all values by 1.05. The mean and the standard deviation are both multiplied by 1.05.
S: So with percent, the distance between low and high salaries grows.
:::
