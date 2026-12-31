---
title: The Dot Product
idea: Multiply in pairs and add. The result tells you how much two vectors agree.
needs: ["5.5", "5.2", "4.6"]
terms:
  dot product: "The sum of the products of matching components: x · y = x₁y₁ + x₂y₂ + …"
  orthogonal: "At a right angle. The dot product is 0."
  cosine similarity: "The cosine of the angle between two vectors, from −1 to 1."
  correlation: "The cosine similarity of two centered data vectors. It measures how well a line fits."
---
Two people rate the same films from $-5$ to 5. Do they have the same taste? Multiply their ratings film by film and add. If both love it or both hate it, the product is positive. If one loves what the other hates, it is negative. The sum tells you how much they agree.

## Multiply and add

The **dot product** of two vectors is

$$\mathbf{x}\cdot\mathbf{y}=x_1y_1+x_2y_2+\dots+x_ny_n$$

For $(2,3)$ and $(4,-1)$: $2\times 4+3\times(-1)=5$. The result is one number. You met it in [[5.5]] as $\mathbf{x}^T\mathbf{y}$.

A vector with itself gives its squared length: $\mathbf{x}\cdot\mathbf{x}=\|\mathbf{x}\|^2$.

## The angle

You know the cosine from [[4.6]]. It belongs to every angle: it is 1 for 0°, 0 for 90°, and $-1$ for 180°, and it falls all the way from 0° to 180°. Your calculator has a key for it, cos. The dot product gives you the cosine. To get the angle $\theta$ from it, use the key $\cos^{-1}$. It goes backwards: $\cos^{-1}(0.5)=60°$.

::: sim dot
Agree or disagree?
Drag the two arrows. When is the dot product 0? When is the cosine 1? What happens to the angle if you make one arrow longer, without turning it?
:::

::: rule Dot product and angle
$$\cos\theta=\frac{\mathbf{x}\cdot\mathbf{y}}{\|\mathbf{x}\|\,\|\mathbf{y}\|}$$

Positive: less than 90°. Zero: exactly 90°. Negative: more than 90°.
:::

::: why where the angle comes from
In the plane, let $\mathbf{x}$ have the length $r$ and the turn $\alpha$, and let $\mathbf{y}$ have the length $s$ and the turn $\beta$. From [[4.6]] you know the components: $\mathbf{x}=(r\cos\alpha,\ r\sin\alpha)$ and $\mathbf{y}=(s\cos\beta,\ s\sin\beta)$. So

$$\mathbf{x}\cdot\mathbf{y}=rs\,(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$$

Now turn the whole picture so that $\mathbf{x}$ lies on the axis to the right. Turning changes no length and no angle, and also not the dot product, as you will see in the next lesson. Then $\mathbf{x}=(r,0)$ and $\mathbf{y}=(s\cos\theta,\ s\sin\theta)$, where $\theta$ is the angle between them. (If $\mathbf{y}$ points below the axis, its second component is $-s\sin\theta$. That changes nothing, because it is multiplied by 0.) The dot product is $rs\cos\theta$. Divide by the lengths $r$ and $s$, and you have the rule.
:::

For two vectors that are not zero: if the dot product is 0, they are **orthogonal**: they stand at a right angle.

The cosine alone, without the lengths, is the **cosine similarity**. It lies between $-1$ and 1. (The zero vector has no direction, so it has no cosine similarity.) It asks only for the direction. If a long text uses the same words in the same proportions as a short one, both vectors point in the same direction. $(1,2)$ and $(2,4)$ have the similarity 1. For $(1,2)$ and $(2,3)$ it is a little smaller, about 0.99.

::: ask
Q: For which $k$ are $(k,3)$ and $(2,-4)$ orthogonal?
A: $k=$ || 6 := solve(2*k-12,k)[0]
H: The dot product must be 0.
S: $2k-12=0$, so $k=6$.
:::

## Weighted sums everywhere

Many formulas are dot products. A bill: amounts · prices. An expected value: values · probabilities. A prediction: features · weights.

## Correlation is a cosine

Take two columns of data. In each one, the values must not all be the same. Subtract the mean from each column. Now take the cosine of the angle between them. This is the **correlation** $r$. It is 1 if the points lie exactly on a rising line, $-1$ on a falling line, and near 0 if there is no linear trend.

## Worked examples

::: example How similar are two texts?
Q: Three words are counted. Text A has $(1,2,0)$ and text B has $(2,1,2)$. Find the cosine similarity.
S: Dot product: $2+2+0=4$.
S: Lengths: $\sqrt{5}\approx 2.236$ and $\sqrt{9}=3$.
S: $\frac{4}{3\sqrt{5}}\approx 0.60$
A: About 0.60.
:::

::: example Correlation by hand
Q: Find the correlation of $\mathbf{x}=(1,2,3)$ and $\mathbf{y}=(1,3,2)$.
S: Both have the mean 2. Centered: $(-1,0,1)$ and $(-1,1,0)$.
S: Dot product: $1+0+0=1$. Both lengths are $\sqrt{2}$.
S: $r=\frac{1}{\sqrt{2}\times\sqrt{2}}=\frac{1}{2}$
A: $r=0.5$.
:::

::: example The third side of a triangle
Q: Two vectors have the lengths 5 and 8, and the angle between them is 60°. How long is their difference $\mathbf{x}-\mathbf{y}$?
S: The squared length is a dot product: $(\mathbf{x}-\mathbf{y})\cdot(\mathbf{x}-\mathbf{y})$.
S: Multiply out as with brackets: $\|\mathbf{x}\|^2-2\,\mathbf{x}\cdot\mathbf{y}+\|\mathbf{y}\|^2$.
S: The dot product: $\mathbf{x}\cdot\mathbf{y}=5\times 8\times 0.5=20$, because the cosine of 60° is 0.5.
S: $25-2\times 20+64=49$
A: 7.
:::

%% V(2,3).dot(V(4,-1)) == 5
%% V(1,2,0).dot(V(2,1,2))/(norm(V(1,2,0))*norm(V(2,1,2))) ~ 0.60
%% V(-1,0,1).dot(V(-1,1,0))/(norm(V(-1,0,1))*norm(V(-1,1,0))) == 1/2
%% V(-3,-1,1,3).dot(V(-1,-3,3,1))/20 == 3/5

## In machine learning

::: note
This is how search by meaning often works: turn the question into a vector, turn every document into a vector, and show the documents with the largest cosine similarity. And inside a language model, the "attention" mechanism decides with dot products which words should look at each other.
:::

## Practice

::: practice
Q: Find $(-3,2)\cdot(4,5)$.
A: -2 := -12+10
H: Multiply in pairs, then add.
S: $-12+10=-2$

Q: The values are 1, 2, 3, 4 with the probabilities 0.1, 0.2, 0.3, 0.4. What is the expected value?
A: 3 := 0.1+0.4+0.9+1.6
H: It is a dot product.
S: $0.1+0.4+0.9+1.6=3$

Q: Find the angle between $(2,0)$ and $(1,1)$ in degrees.
A: 45 := acos(2/(2*sqrt(2)))*180/pi
H: Draw the two arrows.
S: $\cos\theta=\frac{2}{2\sqrt{2}}\approx 0.707$, and that is 45°. (On a calculator, use the key $\cos^{-1}$ in degree mode.)

Q: The dot product of two vectors is negative. What do you know?
A: [ ] One of them has negative length. :: A length is never negative.
A: [ ] They are orthogonal. :: Then the dot product would be 0.
A: [x] The angle between them is more than 90°. :: Yes. They point in more or less opposite directions.
S: The sign of the dot product is the sign of the cosine.

Q: You double all word counts of a text. What happens to its cosine similarity with another text?
A: [ ] It doubles :: The length doubles too, and you divide by it.
A: [x] It stays the same :: Yes. The direction did not change.
A: [ ] It becomes 1 :: Only if both texts have the same direction.
S: Doubling makes the arrow longer but does not turn it. The angle stays.

Q: Find the correlation of $\mathbf{x}=(2,4,6)$ and $\mathbf{y}=(5,3,1)$.
A: -1 := V(-2,0,2).dot(V(2,0,-2))/8
H: Centered: $(-2,0,2)$ and $(2,0,-2)$.
S: Dot product: $-4+0-4=-8$. Both lengths are $\sqrt{8}$, so $r=\frac{-8}{8}=-1$.
S: The points lie exactly on a falling line.
:::

## Common mistakes

::: mistakes
The dot product is a vector. => It is one single number.
A correlation of 0 means that there is no connection at all. => There is no **linear** trend. The points may still lie on a curve.
:::

## On your own

::: own
Q: Three documents are the vectors $A=(3,0,4)$, $B=(1,2,2)$ and $C=(0,5,0)$. Which one is most similar to the question $(1,1,2)$? Give its cosine similarity with two digits after the point.
A: 0.95 := (1+2+4)/(3*sqrt(6)) !~0.0051 !decimal
S: The question has the length $\sqrt{1+1+4}=\sqrt{6}\approx 2.449$.
S: $A$: $\frac{3+0+8}{5\sqrt{6}}\approx 0.90$.
S: $B$: $\frac{1+2+4}{3\sqrt{6}}\approx 0.95$.
S: $C$: $\frac{5}{5\sqrt{6}}\approx 0.41$.
S: Document $B$ is the most similar one, although the dot product of $A$ is larger (11 against 7). $A$ is only longer.
:::

## Explain it yourself

::: tell
Q: Two people rate films. Explain what it means if the dot product of their ratings is large and positive, near 0, or negative.
S: Positive: all in all they agree more than they disagree. The angle is less than 90°.
S: Near 0: agreement and disagreement cancel in the sum. The angle is close to 90°, if the vectors are not very short. This does not prove that there is no pattern at all. For $(-2,-1,1,2)$ and $(4,1,1,4)$ the dot product is 0, but each second number is the square of the first one.
S: Negative: all in all they disagree more. The angle is more than 90°.
S: The size alone can mislead, because long vectors give large numbers. $(5,5,5,5)$ and $(5,0,0,0)$ have the dot product 25, but the cosine is only 0.5. To compare directions, use the cosine.
:::
