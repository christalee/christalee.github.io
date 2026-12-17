title: p5.js Sketches
tags: javascript, programming, art

Recently I've been looking for a new source of inspiration for my coding projects, and serendipitously ran into a couple of friends who make computer art. They encouraged me to make some art, but didn't have time to give much guidance on how to go about it. So I turned to the classic art-making programming starter kit, Processing. Since I wanted my art to be easy to display online, I went with [p5.js](https://p5js.org/), the JavaScript library. It even has an extension for my IDE that allows you to scaffold a p5 project, containing an `index.html`, `styles.css`, and `sketch.js` with the basic `setup()` and `draw()` methods prepopulated.

<figure class="figure-img">
<img src="/images/radial.gif" />
<figcaption class="small">radial</figcaption>
</figure>

My very first sketch was basic: when you click, a randomly colored circle appears at a random point on the canvas. Building on that, I went through a tutorial to get a grasp on animation technique, and next created [a sketch where circles radiate]({filename}/sketches/radial.html) outwards from a center circle, displaying a gradient color effect.

<div class="clear"></div>

<figure class="figure-img">
<img src="/images/starfield_scroll.gif" />
<figcaption class="small">starfield_scroll</figcaption>
</figure>

After that I switched gears to try making some scroll art! I started with a [basic starfield]({filename}/sketches/starfield_scroll.html) pattern, and then added on controls. I was pleased to see that p5 offers ready-made form elements that are fairly easy to work with (although the lack of built-in labels for most is a weird accessibility miss). This also required dipping into the CSS for the first time to style the controls.

<div class="clear"></div>

<figure class="figure-img">
<img src="/images/snowflake.png" />
<figcaption class="small">5-fold snowflake</figcaption>
</figure>

Finally, I was inspired not just by my friends' art but also a book of Islamic geometric patterns, so I made the most basic geometric interactive possible: a [snowflake drawing tool]({filename}/sketches/snowflake.html). You can draw a pattern and see it rotated around the circle, and optionally mirrored across each axis. The number of axes and the stroke color and width are configurable, so you can make patterns it would be hard to make in real paper (e.g. 5-fold rotation).

<div class="clear"></div>

So far I've been enjoying this foray into math art. My next sketch might be a kaleidoscope, again inspired by the tessellations of Islamic tiles and decor. Then I might cycle back to scroll art and see if I can come up with some new cool ideas that aren't already in the [Scroll Art Museum](https://scrollart.org/). After that I'm not really sure where I want to take it - I might do some pixel art (as a crossover with my [embroidery]({filename}./embroidery.md) hobby), or investigate these Truchet tiles I've heard so much about. I'm not sure when or if I'll find myself too constrained by the p5 ecosystem and decide to set up my own project structure; the prospect is daunting, given the overall maturity and effort put into p5 so far.