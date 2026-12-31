---
title: Vectors
idea: A vector is a list of numbers, and also an arrow. You can add arrows and stretch them.
needs: ["5.1", "2.10", "1.20"]
terms:
  vector: "An ordered list of numbers. You can draw it as an arrow."
  component: "One of the numbers in a vector."
  norm: "The length of a vector, written ‖v‖."
  unit vector: "A vector with the length 1."
  linear combination: "Stretched vectors added together, such as 2v + 3w."
---
"Go 3 blocks east and 4 blocks north." This is a list of two numbers, $(3,4)$. It is also an arrow. Both ideas are the same thing seen from two sides: the list is good for computers, the arrow is good for your eyes.

## Lists and arrows

A **vector** is an ordered list of numbers. The numbers are its **components**. Order matters: $(3,4)$ is not $(4,3)$. We write vectors in a row to save space, or as a column:

$$\mathbf{v}=\begin{pmatrix}3\\4\end{pmatrix}$$

An arrow has a length and a direction, but no fixed place. If you move it without turning it, it is still the same vector.

A vector with $n$ components belongs to $\mathbb{R}^n$. You can't draw $\mathbb{R}^{50}$, but you can calculate in it with the same rules.

## Add and stretch

You add component by component: $(3,1)+(-1,3)=(2,4)$. For the arrows, put the second one at the tip of the first.

You multiply by a scalar component by component: $2(3,1)=(6,2)$. The arrow becomes twice as long. A negative number turns it around.

::: sim vectors
Add two arrows
Drag the yellow and the blue tip. The green arrow is the sum. Can you make the sum zero?
:::

Stretched vectors added together are a **linear combination**, for example $3(1,-2)+2(4,1)=(11,-4)$. This is the most important word in the chapter.

::: ask
Q: Find $4(1,-2)-3(2,1)$.
A: -2, -11 := [4*1-3*2, 4*(-2)-3*1] !list
H: First stretch both. Then subtract.
S: $(4,-8)-(6,3)=(-2,-11)$
:::

## Length

The theorem of Pythagoras says: in a triangle with a right angle, square the two short sides and add them, and you get the square of the long side. The arrow is the long side. So the length of $(3,4)$ is $\sqrt{3^2+4^2}=\sqrt{25}=5$. The length is called the **norm**, or more exactly the Euclidean norm:

::: rule Length of a vector
$$\|\mathbf{v}\|=\sqrt{v_1^2+v_2^2+\dots+v_n^2}$$
:::

::: why why this is the length, also in space
In the plane it is the theorem of Pythagoras. For three components, use it two times. Take $(2,3,6)$. On the floor you go 2 and 3, so you are $\sqrt{2^2+3^2}=\sqrt{13}$ away. Then you go 6 up. This is again at a right angle to the floor:

$$\sqrt{(\sqrt{13})^2+6^2}=\sqrt{4+9+36}=7$$

Each new component stands at a right angle to all the others, so it adds its square. For more than three components, we use the same formula to say what "length" means.
:::

A **unit vector** has the length 1. To get one, divide a vector by its own length: $(3,4)$ becomes $\left(\frac{3}{5},\frac{4}{5}\right)$. The direction stays. (The zero vector has no direction, so it can't become a unit vector.)

## Data are vectors

The quiz points 2, 4, 9 are the vector $(2,4,9)$. Subtract the mean, 5: $(-3,-1,4)$. This is the centered vector. Its squared length is $9+1+16=26$. Divide it by 3, and you have the variance. So the standard deviation is a kind of length. Spread is distance.

## Worked examples

::: example A unit vector
Q: Find the unit vector in the direction of $(5,12)$.
S: Length: $\sqrt{25+144}=\sqrt{169}=13$.
S: Divide each component by 13.
A: $\left(\frac{5}{13},\frac{12}{13}\right)$.
:::

::: example Three components
Q: How long is $(2,-3,6)$?
S: Squares: 4, 9 and 36. Their sum is 49.
S: $\sqrt{49}=7$
A: 7.
:::

::: example Which mix do you need?
Q: Write $(7,1)$ as a linear combination of $(2,1)$ and $(1,-1)$.
S: You look for two numbers with $a(2,1)+b(1,-1)=(7,1)$.
S: Component by component: $2a+b=7$ and $a-b=1$.
S: Add the equations: $3a=8$, so $a=\frac{8}{3}$. Then $b=\frac{8}{3}-1=\frac{5}{3}$.
S: Check: $2\times\frac{8}{3}+\frac{5}{3}=\frac{21}{3}=7$ and $\frac{8}{3}-\frac{5}{3}=1$.
A: $(7,1)=\frac{8}{3}(2,1)+\frac{5}{3}(1,-1)$.
:::

%% 3*V(1,-2)+2*V(4,1) == V(11,-4)
%% norm(V(2,-3,6)) == 7
%% norm(V(5,12)) == 13
%% (-3)**2+(-1)**2+4**2 == 26

## In machine learning

::: note
A language model turns every word, or piece of a word, into a vector with hundreds or thousands of components. Words with a similar meaning usually get similar vectors. "Cat" lies near "kitten" and far from "tax".
:::

## Practice

::: practice
Q: Find $(2,-1,3)+(-5,4,0)$.
A: -3, 3, 3 := [2-5,-1+4,3+0] !list
H: Component by component.
S: $(2-5,-1+4,3+0)=(-3,3,3)$

Q: Find $-2(3,-1,0)$.
A: -6, 2, 0 := [-6,2,0] !list
H: Multiply each component by $-2$.
S: The vector becomes twice as long and turns around: $(-6,2,0)$.

Q: How long is $(-8,15)$?
A: 17 := sqrt(64+225)
H: The minus sign disappears when you square.
S: $\sqrt{64+225}=\sqrt{289}=17$

Q: Which of these is a unit vector?
A: [ ] $(1,1)$ :: Its length is $\sqrt{2}$, about 1.41.
A: [x] $(0.6,0.8)$ :: Yes. $0.36+0.64=1$, and the root of 1 is 1.
A: [ ] $(0.5,0.5)$ :: Its length is $\sqrt{0.5}$, about 0.71.
S: A unit vector has the length 1. $0.6^2+0.8^2=1$.

Q: You walk $(2,5)$ and then $(-6,1)$. How far are you from the start? Give two digits after the point.
A: 7.21 := sqrt(16+36) !~0.005 !decimal
H: First add the two walks.
S: $(2,5)+(-6,1)=(-4,6)$
S: $\sqrt{16+36}=\sqrt{52}\approx 7.21$

Q: The data are 3, 5, 7, 9. What is the squared length of the centered vector?
A: 20 := 9+1+1+9
H: The mean is 6.
S: $(-3,-1,1,3)$, and $9+1+1+9=20$.
:::

## Common mistakes

::: mistakes
The length of $(3,4)$ is $3+4$. => It is $\sqrt{3^2+4^2}=5$. You walk straight, not around the corner.
Adding $(1,2)$ and $(1,2,3)$. => You can add only vectors of the same size.
:::

## On your own

::: own
Q: A boat drives with 8 kilometers an hour straight across a river. The water pushes it sideways with 6 kilometers an hour. How fast does the boat really move? The river is 2 kilometers wide. How many kilometers sideways does the boat arrive?
A: speed || 10 := sqrt(8^2+6^2)
A: sideways || 1.5 := 2/8*6
S: The two movements are vectors, $(0,8)$ and $(6,0)$. Their sum is $(6,8)$.
S: Its length is $\sqrt{36+64}=10$ kilometers an hour.
S: Only the 8 brings the boat across: $2\div 8=0.25$ hours. In this time the water pushes it $6\times 0.25=1.5$ kilometers.
:::

## Explain it yourself

::: tell
Q: Explain why "Spread is distance": how does the length of the centered vector fit together with the standard deviation?
S: The centered vector holds the difference between every value and the mean, with its sign.
S: Its squared length is the sum of the squared differences. Divided by the number of values $n$, this is the variance. So the standard deviation is the length divided by $\sqrt{n}$.
S: If $n$ stays the same, more spread means a longer vector. But compare lengths only for the same $n$: if you write down every value twice, the vector gets longer, and the spread stays the same.
:::
