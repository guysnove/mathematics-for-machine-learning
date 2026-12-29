---
title: Sine and Cosine
idea: Walk around a circle and write down where you are. You get two waves, and each one is the slope of the other, up to a sign.
needs: ["4.5", "2.10"]
terms:
  sine: "sin t is the height of a point on a circle of radius 1, after the turn t."
  cosine: "cos t is how far across a point on a circle of radius 1 is, after the turn t."
  radian: "A way to measure a turn: the length you walk on a circle of radius 1. A full turn is 2π radians."
  period: "How long it takes until a wave repeats."
---

You sit in a big wheel at a fair, and it turns at a steady speed. You go up, you slow down near the top, you come down, and it starts again. A line can't describe your height. A parabola can't either, because it comes down only once. You need a function that repeats.

## Two numbers for one point

Take a circle with radius 1 around the point $(0,0)$. Start on the right side, at $(1,0)$, and walk upward around the circle, against the direction of a clock. After a turn $t$ you are at some point.

- Its height is the **sine** of $t$, written $\sin t$.
- Its distance across, with a minus sign on the left side, is the **cosine** of $t$, written $\cos t$.

::: sim wheel
Around the circle
Turn the wheel slowly. The yellow line is the height, and it draws the yellow wave. The blue line is the way across, and it draws the blue wave. Where is the height 0?
:::

| Turn | $\cos t$ | $\sin t$ |
|---|---|---|
| 0° | 1 | 0 |
| 90° | 0 | 1 |
| 180° | $-1$ | 0 |
| 270° | 0 | $-1$ |
| 360° | 1 | 0 |

The point, the way across and the height make a triangle with a right angle. Its long side is the radius, 1. In such a triangle, the squares of the two short sides add up to the square of the long side (this is the theorem of Pythagoras). So for every $t$:

$$(\cos t)^2+(\sin t)^2=1$$

## A better unit for a turn

Degrees are an old habit. Calculus works best with another unit. Measure how far you **walk** on the circle of radius 1. A full circle has the length $2\pi$, so a full turn is $2\pi$ **radians**.

::: rule Degrees and radians
180° is the same turn as $\pi$ radians.

From degrees to radians: multiply by $\frac{\pi}{180}$. From radians to degrees: multiply by $\frac{180}{\pi}$.
:::

So 90° is $\frac{\pi}{2}$, and 60° is $\frac{\pi}{3}$. From here on, $t$ and $x$ are in radians.

::: ask
Q: How many degrees are $\frac{\pi}{6}$ radians?
A: 30 := 180/6 !udegrees
H: $\pi$ radians are 180 degrees.
S: $180\div 6=30$
:::

## Waves of every size

After a full turn everything repeats. We say that $\sin x$ has the **period** $2\pi$. You can make the wave taller and faster:

- $A\sin x$ goes up to $A$ and down to $-A$ (for a positive $A$).
- $\sin(kx)$ runs $k$ times as fast, so its period is $\frac{2\pi}{k}$ (for a positive $k$).

## The slope of a wave

::: why the direction of your walk
You walk around the circle with speed 1. In which direction do you move? Always at a right angle to the radius. If the radius points to $(\cos t,\sin t)$, you move in the direction $(-\sin t,\cos t)$. The second number is how fast your **height** grows, and the first is how fast you move **across**.
:::

::: rule Derivatives of sine and cosine
The derivative of $\sin x$ is $\cos x$.

The derivative of $\cos x$ is $-\sin x$.

With the chain rule, the derivative of $\sin(kx)$ is $k\cos(kx)$.
:::

These rules are true only in radians. In degrees, an ugly factor $\frac{\pi}{180}$ would appear everywhere.

::: sim waveslope
Ride on the wave
The yellow wave is A sin(kx). The pink line shows its slope. Where is the slope 0, and where is it largest? Make the wave faster: what happens to the slope?
:::

## Worked examples

::: example A slope with the chain rule
Q: Find the derivative of $3\sin(2x)$ and its value at $x=0$.
S: The 3 stays. Outside: the sine becomes a cosine. Inside: $2x$ has the derivative 2.
S: $3\cos(2x)\cdot 2=6\cos(2x)$
S: At $x=0$ the cosine is 1.
A: $6\cos(2x)$, and at 0 the slope is 6.
:::

::: example The temperature of a day
Q: The temperature $h$ hours after 9 in the morning is $15+5\sin\left(\frac{2\pi h}{24}\right)$ degrees. How warm does it get, and when? How fast does it rise at 9?
S: The sine is at most 1, so the highest temperature is $15+5=20$.
S: The sine is 1 after a quarter of the period: $24\div 4=6$ hours.
S: The derivative is $5\cdot\frac{2\pi}{24}\cos\left(\frac{2\pi h}{24}\right)$. At $h=0$ it is $\frac{10\pi}{24}\approx 1.31$.
A: 20 degrees, at 3 in the afternoon. At 9 it rises by about 1.31 degrees an hour.
:::

::: example The highest point of a mix of two waves
Q: Where does $f(x)=3\sin x+4\cos x$ have its highest value for $0\le x\le\frac{\pi}{2}$, and how high is it?
S: At the top the slope is 0: $f'(x)=3\cos x-4\sin x=0$.
S: So $3\cos x=4\sin x$. In words: sine and cosine have the ratio $3:4$.
S: The squares must add up to 1, and $\left(\frac{3}{5}\right)^2+\left(\frac{4}{5}\right)^2=1$. So $\sin x=\frac{3}{5}$ and $\cos x=\frac{4}{5}$.
S: The height: $3\times\frac{3}{5}+4\times\frac{4}{5}=\frac{9}{5}+\frac{16}{5}=5$.
S: The ends are lower: $f(0)=4$ and $f\left(\frac{\pi}{2}\right)=3$.
A: The highest value is 5, where $\sin x=0.6$ and $\cos x=0.8$.
:::

%% diff(3*sin(2*x),x) == 6*cos(2*x)
%% diff(cos(x),x) == -sin(x)
%% diff(15+5*sin(2*pi*h/24),h).subs(h,0) ~ 1.31
%% sin(x)**2+cos(x)**2 == 1
%% sin(90) ~ 0.894
%% 15+5*sin(2*pi*6/24) == 20

## In machine learning

::: note
Many language models look at all the words of your question at the same time. How do they know the order of the words? One famous method, among several others, gives each place in the sentence a list of sine and cosine values, from fast waves and slow waves. Together they work like the hands of a clock. Waves also help a model with everything that repeats: days, weeks and seasons.
:::

## Practice

::: practice
Q: Write 45° in radians. The answer is a fraction times $\pi$. Type only this fraction, without $\pi$.
A: 1/4 := 45/180 !fraction
H: Multiply by $\frac{\pi}{180}$.
S: $45\cdot\frac{\pi}{180}=\frac{\pi}{4}$. That is $\frac{1}{4}$ times $\pi$.
W: pi/4 :: This is the whole angle, and it is right. The box asks only for the number in front of $\pi$.

Q: What is $\cos\pi$?
A: -1 := cos(pi)
H: $\pi$ is half a turn. Where are you on the circle?
S: After half a turn you are at $(-1,0)$. The way across is $-1$.
W: 0 :: This is the height, $\sin\pi$.
W: 1 :: This is the start, $\cos 0$. After half a turn you are on the left side.

Q: What is the derivative of $5\cos x$?
A: -5sin(x) := diff(5*cos(x),x) !expr
H: Watch the sign.
S: The derivative of $\cos x$ is $-\sin x$, so the answer is $-5\sin x$.

Q: What is the period of $\sin(4x)$? (Type pi for $\pi$.)
A: pi/2 := 2*pi/4
H: The wave runs 4 times as fast.
S: $\frac{2\pi}{4}=\frac{\pi}{2}$
W: 8pi :: A faster wave repeats sooner, so the period gets shorter.

Q: You are in the first quarter of the circle and $\sin t=0.6$. What is $\cos t$?
A: 0.8 := sqrt(1-0.6^2)
H: The squares of both add up to 1.
S: $1-0.6^2=1-0.36=0.64$
S: $\sqrt{0.64}=0.8$, positive in the first quarter.
W: 0.4 :: The squares add up to 1, not the numbers themselves.

Q: Where is the slope of $\sin x$ zero?
A: [ ] Where the wave crosses the middle :: There the wave is steepest.
A: [x] At the tops and the bottoms :: Yes. There the cosine is 0, and the wave is flat for a moment.
A: [ ] Nowhere :: At a top the wave stops rising and starts to fall. What is the slope there?
S: The slope of $\sin x$ is $\cos x$. It is 0 after a quarter turn and after three quarters, and there the sine is 1 or $-1$.
:::

## Common mistakes

::: mistakes
The derivative of $\cos x$ is $\sin x$. => It is $-\sin x$. At the start the cosine is at its top, and then it falls.
Typing sin 90 and expecting 1. => If the calculator uses radians, you get about 0.894. Choose degrees, or type $\frac{\pi}{2}$.
The derivative of $\sin(2x)$ is $\cos(2x)$. => The inside has the derivative 2: $2\cos(2x)$.
:::

## On your own

::: own
Q: A big wheel has a radius of 20 meters. Its middle is 22 meters above the ground, and one full turn takes 8 minutes. You get in at the lowest point. How high are you after 2 minutes, and how high after 4 minutes?
A: after 2 minutes || 22 := 22-20*cos(2*pi*2/8)
A: after 4 minutes || 42 := 22-20*cos(2*pi*4/8)
S: At the start you are at the bottom: $22-20=2$ meters.
S: After 2 minutes the wheel has made a quarter of a turn. You are as high as the middle: 22 meters.
S: After 4 minutes it has made half a turn. You are at the top: $22+20=42$ meters.
S: As a formula: $22-20\cos\left(\frac{2\pi t}{8}\right)$.
:::

## Explain it yourself

::: tell
Q: Explain without a formula why the slope of $\sin x$ is 0 when the cosine is 0, and why it is largest at $x=0$. Think of the point that walks around the circle.
S: The sine is your height on the circle. Its slope says how fast you gain height.
S: At the top you move only sideways, so your height does not change. There the cosine is 0.
S: At the start, on the right side, you move straight up. So the height grows fastest there, and the cosine is 1.
:::
