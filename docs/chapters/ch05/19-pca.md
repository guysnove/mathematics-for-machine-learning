---
title: Principal Component Analysis
idea: Find the direction in which your data vary most. Keep it, and drop the directions in which almost nothing happens.
needs: ["5.18", "5.17", "5.13"]
terms:
  principal component analysis: "PCA: describe data with a few new directions that keep as much of the variance as possible."
  principal component: "One of the new directions: an eigenvector of the covariance matrix. The first one has the largest variance."
  score: "The place of a data point along a principal component."
---

Hold your hand in front of a lamp and look at the shadow on the wall. Turn the hand. In one position the shadow shows five fingers. In another one it is only a thin line. Both are flat pictures of the same hand, but one of them keeps much more. **Principal component analysis**, or PCA, finds the best position for the shadow of your data.

## Four students, two tests

| | Math | Physics |
|---|---|---|
| Student 1 | 9 | 6 |
| Student 2 | 1 | 2 |
| Student 3 | 4 | 6 |
| Student 4 | 6 | 2 |

Is there one number for each student that says almost as much as these two?

**Step 1: center.** The means are 5 and 4. Take them away: $(4,2)$, $(-4,-2)$, $(-1,2)$, $(1,-2)$.

**Step 2: covariance matrix** ([[5.17]]). The variances are $\frac{16+16+1+1}{4}=8.5$ and $\frac{4+4+4+4}{4}=4$. The covariance is $\frac{8+8-2-2}{4}=3$.

$$\Sigma=\begin{pmatrix}8.5&3\\3&4\end{pmatrix}$$

**Step 3: eigenvectors.** The trace is 12.5 and the determinant is $34-9=25$. So $\lambda^2-12.5\lambda+25=0$, and the eigenvalues are 10 and 2.5. The eigenvector for 10 is $(2,1)$, and the one for 2.5 is $(-1,2)$.

These directions are the **principal components**. They always stand at a right angle to each other.

**Step 4: decide what to keep.** The variance along a component is its eigenvalue. All together there is $10+2.5=12.5$. The first component keeps $\frac{10}{12.5}=80\%$ of it.

::: rule PCA step by step
1. Take the mean away from every column.
2. Work out the covariance matrix.
3. Find its eigenvectors and eigenvalues. Sort them, the largest eigenvalue first.
4. Keep the first few directions.
5. Replace each point by its **scores**: the dot products with these directions (made to length 1).
:::

::: sim pca
Find the best shadow
Turn the line. The points fall onto it at a right angle. Look for the angle with the most spread along the line. What happens to the lost part at the same time?
:::

## Two goals, one answer

::: why the shadow and the lost part share one budget
You can ask for two things. The shadow should be **spread out** as much as possible. Or the points should be **moved** as little as possible when they fall onto the line. Both give the same line. Why? Look at one centered point. Its distance from the middle, its shadow and the lost part make a triangle with a right angle:

$$\text{distance}^2=\text{shadow}^2+\text{lost}^2$$

The distance does not change when you turn the line. So when the shadow grows, the lost part must shrink.
:::

And why is the best direction an eigenvector? For a direction $\mathbf{u}$ of length 1, the variance of the shadow is $\mathbf{u}^T\Sigma\,\mathbf{u}$. The largest value it can have is the largest eigenvalue, in the direction of its eigenvector. You will find the proof in [[6.10]].

## Scores, and the way back

A **score** says where a point lies along the new direction. The direction $(2,1)$ has the length $\sqrt{5}$. For student 1:

$$(4,2)\cdot\frac{(2,1)}{\sqrt{5}}=\frac{10}{\sqrt{5}}\approx 4.47$$

Student 2 has $-4.47$, and students 3 and 4 have 0. That is one number for each student instead of two. To go back, multiply the direction by the score and add the mean. Student 1 comes back exactly, at $(9,6)$. Students 3 and 4 both come back as $(5,4)$. What made them different is lost.

::: ask
Q: A covariance matrix has the eigenvalues 6, 3 and 1. What percentage of the variance do the first two components keep?
A: 90 := (6+3)/(6+3+1)*100 !u%
H: Divide the part you keep by the whole.
S: $\frac{6+3}{6+3+1}=\frac{9}{10}=90\%$
:::

## How many components?

::: sim scree
How many do you keep?
A data table has eight columns. Each bar is the variance of one component. Keep more and more of them. When is it no longer worth it?
:::

Common choices are: enough to keep 90% or 95% of the variance, or exactly two, because you can draw two on paper.

## Two warnings

**Units matter.** PCA looks for spread. Write a column of heights in millimeters instead of meters, and its variance becomes a million times larger. Then this column can dominate the first component, only because of its unit. (Large numbers alone don't matter, because you center first. A column with 999 and 1001 has less spread than one with 0 and 10.) So people usually turn every column into z-scores first ([[5.1]]). A column with the same value everywhere has no spread. Leave it out.

**The sign is free.** $(2,1)$ and $(-2,-1)$ lie on the same line. Two programs may give you opposite signs, and both are right.

## Worked examples

::: example From the covariance matrix to the share
Q: $\Sigma=\begin{pmatrix}5&2\\2&2\end{pmatrix}$. Find the first principal component and the share of the variance it keeps.
S: Trace 7, determinant $10-4=6$: $\lambda^2-7\lambda+6=0$ gives 6 and 1.
S: For $\lambda=6$: $-x+2y=0$, so $(2,1)$.
S: Share: $\frac{6}{7}\approx 0.86$.
A: The direction $(2,1)$, and it keeps about 86%.
:::

::: example Replace two numbers by one
Q: A centered point is $(4,3)$. The first principal component is $(0.6,0.8)$. Find the score, and the point you get back from it.
S: Score: $4\times 0.6+3\times 0.8=2.4+2.4=4.8$.
S: Back: $4.8\times 0.6=2.88$ and $4.8\times 0.8=3.84$.
S: Lost: $(4,3)-(2.88,3.84)=(1.12,-0.84)$, with the length $\sqrt{1.2544+0.7056}=1.4$.
A: The score is 4.8. You get back $(2.88,3.84)$, which is 1.4 away from the real point.
:::

::: example PCA from the raw data
Q: Three points are $(1,2)$, $(3,3)$ and $(5,7)$. Find the covariance matrix, the first principal component and the share of the variance that it keeps.
S: Means: 3 and 4. Centered: $(-2,-2)$, $(0,-1)$, $(2,3)$.
S: Variances: $\frac{4+0+4}{3}=\frac{8}{3}$ and $\frac{4+1+9}{3}=\frac{14}{3}$. Covariance: $\frac{4+0+6}{3}=\frac{10}{3}$.
S: Leave out the factor $\frac{1}{3}$ for a moment, and use $\begin{pmatrix}8&10\\10&14\end{pmatrix}$. This changes no direction and no share.
S: Trace 22, determinant $112-100=12$: $\lambda=11\pm\sqrt{109}$, so about 21.44 and 0.56.
S: Eigenvector: $(8-21.44)x+10y=0$, so $y\approx 1.344x$. Direction $(1,1.344)$, with length 1 about $(0.60,0.80)$.
S: Share: $\frac{21.44}{22}\approx 0.975$.
A: The direction is about $(0.60,0.80)$, and it keeps about 97% of the variance.
:::

%% M([17/2,3],[3,4]).eigenvals() == {10:1,5/2:1}
%% M([17/2,3],[3,4])*V(2,1) == 10*V(2,1)
%% M([17/2,3],[3,4])*V(-1,2) == 5/2*V(-1,2)
%% M([4,2],[-4,-2],[-1,2],[1,-2]).T*M([4,2],[-4,-2],[-1,2],[1,-2])/4 == M([17/2,3],[3,4])
%% 10/sqrt(5) ~ 4.47
%% M([5,2],[2,2])*V(2,1) == 6*V(2,1)
%% 4.8**2+1.4**2 == 25

## In machine learning

::: note
Many programs do not build the covariance matrix. They use the SVD of the centered table $X$ ([[5.18]]). (With many rows and only a few columns, the covariance matrix is small, and then it is a good way too.) The columns of $V$ are the principal components, and each eigenvalue is $\frac{\sigma^2}{n}$. Many programs divide by $n-1$ instead of $n$. This changes the eigenvalues a little, but not the directions and not the percentages.
:::

## Practice

::: practice
Q: The points are $(1,5)$, $(3,9)$ and $(8,4)$. Center them. What does the first point become?
A: -3, -1 := [1-(1+3+8)/3,5-(5+9+4)/3] !list
H: The mean of the first numbers is 4. What is the mean of the second numbers?
S: The means are $12\div 3=4$ and $18\div 3=6$.
S: $(1,5)-(4,6)=(-3,-1)$

Q: $\Sigma=\begin{pmatrix}3&1\\1&3\end{pmatrix}$.
A: Variance along the first component || 4 := solve(x^2-6*x+8,x)[1]
A: Share of the variance it keeps, as a fraction || 2/3 := 4/(4+2) !fraction
H: The variance along a component is its eigenvalue.
S: The trace is 6 and the determinant is 8: the eigenvalues are 4 and 2.
S: $\frac{4}{4+2}=\frac{2}{3}$

Q: The first principal component is $(0.8,0.6)$. What is the score of the centered point $(5,-5)$?
A: 1 := 5*0.8-5*0.6
H: It is a dot product.
S: $5\times 0.8-5\times 0.6=4-3=1$

Q: The eigenvalues are 5, 3, 1.5 and 0.5. How many components do you need to keep at least 90% of the variance?
A: 3 := 3
H: Add them up from the largest: 5, then 8, and so on. The whole is 10.
S: One keeps 50%, two keep 80%, three keep 95%. So you need three.
W: 2 :: Two keep 80%. That is not enough.

Q: One column is a height in millimeters, the other one is a number of children. What should you do before PCA?
A: [x] Turn both columns into z-scores :: Yes. Then both have the same spread, and no column wins only because of its unit.
A: [ ] Nothing, PCA finds the important column :: PCA looks for the direction with the largest variance. In millimeters, the height has a huge variance, so this direction would be almost only the height.
A: [ ] Remove the height :: You would lose information. The problem is only the unit.
S: Heights in millimeters differ by hundreds, and the number of children differs only by a few. So the variance of the height is enormous in comparison. After standardizing, both start equal.

Q: What is true for the first two principal components?
A: [ ] They are two columns of the table. :: They are new directions, usually mixed from all columns.
A: [x] They stand at a right angle to each other. :: Yes. They are eigenvectors of a symmetric matrix.
A: [ ] They always keep all of the variance. :: Only if the other eigenvalues are 0.
S: The covariance matrix is symmetric, so its eigenvectors can be chosen at right angles.
:::

## Common mistakes

::: mistakes
Forgetting to center the data. => Then the first direction may simply point from zero to the middle of the cloud.
A small variance means that a direction is useless. => Usually, but not always. Sometimes the small difference is exactly what you are looking for.
:::

## On your own

::: own
Q: A data set has 10 columns. All of them are z-scores, so each one has the variance 1. The largest eigenvalue of the covariance matrix is 4. What percentage of the variance does the first component keep? What percentage would it keep if no two columns had anything in common (all covariances 0)?
A: with eigenvalue 4 || 40 := 4/10*100 !u%
A: covariances 0 || 10 := 1/10*100 !u%
S: The whole variance is the trace: 10 columns with the variance 1 make 10.
S: $\frac{4}{10}=40\%$.
S: If all covariances are 0, the matrix is the identity. Every eigenvalue is 1: $\frac{1}{10}=10\%$.
S: All these columns have the same variance. So the first component can win only if the columns have something in common. (Without z-scores, one column with a large variance can also be enough.)
:::

## Explain it yourself

::: tell
Q: Explain PCA to somebody who knows no mathematics. Use the shadow of a hand. What is won, and what is lost?
S: The data are a cloud of points with many numbers each. PCA looks for the position of the lamp where the shadow is spread out most.
S: In the shadow each point has fewer numbers, but you can still see most of the differences.
S: What is lost is everything that points straight toward the lamp. Two different points can fall on the same place.
:::
