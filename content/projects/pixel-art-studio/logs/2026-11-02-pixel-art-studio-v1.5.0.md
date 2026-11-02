---
layout: "layouts/project-log.njk"
title: "Pixel Art Studio v1.5.0: Linear and N64 texture filtering with seamless UVs"
date: "2026-11-02T09:00:00.000Z"
type: "project-log"
parentProject: "pixel-art-studio"
logCategories: ["Update", "New Release"]
projectStyles: ["Gamedev", "Hand-Painted Texture", "PS1", "Pixel Art", "N64"]
tools: ["Blender", "Aseprite"]
tags: ["N64", "PS1", "Blender", "Aseprite", "Plugin", "Tools", "Pixel Art", "Gamedev", "Texturing", "Texture", "Texture Painting"]
featuredImage: "/media/projects/pixel-art-studio/changelogs/v1.5.0/pixel-art-studio-1.5.0-cover.png"
featuredImageThumb: "/media/projects/pixel-art-studio/changelogs/v1.5.0/pixel-art-studio-1.5.0-cover-thumb.jpg"
metaDescription: "Pixel Art Studio for Blender v1.5.0: Texture Filtering (Closest, Linear, N64 3 Point) with Seam Padding, it doesn't show seams on smooth texture painting. Lots of fixes. The last version supporting Blender 3 and 4."
---

Texture Filtering (_Closest_, _Linear_ and _N64 (3 Point)_) with Seam Padding, so UV seams don't show on interpolated (filtered, smooth) textures in Blender and in game engines, that means you can now use Pixel Art Studio 1-click UV unwrap to do non-pixel art texture painting. Plus square and circle selections, and fixes.

**v1.5 is the last version supporting Blender 3 and 4.** Updates after it are made and tested for Blender 5 and newer only. On Blender 3.6 to 4.x, keep v1.5.

{% projectLinks %}

{% toc %}

## Texture Filtering: Closest, Linear and N64 (3 Point)

You can now use Pixel Art Studio's 1-click UV Unwrapping and UV tools to also do smooth texture painting (NOTICE: Pixel Art Studio still does not have smooth brushes, but our UV tools and seam padding now allow you to do 1-click UV unwrapping with Pixel Art Studio and then use Blender's Texture Painting or other software for texture painting. Pixel Art Studio's own smooth brushes and airbrushes are coming in v2.0, this is the 1st step towards it).

- New _Filtering_ row in the _Setup_ panel, under _Paint On_: _Closest_ (default, sharp pixels), _Linear_ or _N64 (3 Point)_ (N64's filter).
- Every material using the texture follows, one undo step.
- _Linear_ and _N64 (3 Point)_ raise _Margin (px)_ in the _Unwrap Options_ to 4 (never lowered), and every unwrap keeps the islands at least 2 texels apart on a filtered texture.
- A painted texture whose islands are too close asks _Lay Out Again_ (new UVs, the painting kept) or _Not Now_.
- Exports follow the filtering: glTF, Godot, Unity, Unreal and the Generic Exporter export a filtered texture as _Linear_ with mipmaps (_N64 (3 Point)_ exports as _Linear_). _Closest_ exports exactly as before.

Docs: [Texture Filtering and Seam Padding](https://pardalltools.github.io/pixel-art-studio-docs/texture-filtering.html).

## Seam Padding: no seams on a filtered texture

- Automatic while the texture is filtered: the margin around every UV island is filled with what the model shows across the seam, so _Linear_ shows no step at every face.
- It's in the texture only (PNG, exports), never in your layers. Back on _Closest_, the texture is exactly what your layers make.
- New _Hard Edges_ option (with an angle, 60° by default), for a texture with the light painted in: the padding stops at hard edges and edges marked sharp, so they stay crisp.

## Square and circle selections

- _Marquee_ and _Ellipse Select_: press _SHIFT_ during the drag for a perfect square or circle.
- _SHIFT_ held when starting the drag still adds to the selection. To add a square: start with _SHIFT_, let go, press it again.

## Apply Texel Density on a shared texture

- A new object joining a painted texture that other objects share is laid out alone, beside them, without asking and without touching the texture or the other objects' UVs.
- When it doesn't fit, the warning says what to do (select every object on the texture, turn on _Grow Texture to Fit_, or make room).

{% projectLinks %}

## v1.5.0 Changelog

- **New feature:** _Texture Filtering_ in the _Setup_ panel: _Closest_, _Linear_ and _N64 (3 Point)_, for every material using the texture, one undo step.
- **New feature:** _Seam Padding_: on a filtered texture, the margin around the UV islands is filled from across the seams, so seams don't show.
- **New feature:** _Hard Edges_ for Seam Padding, for textures with painted lighting.
- **New feature:** _Lay Out Again_: a painted texture with islands too close for filtering gets new UVs with the painting kept.
- **New feature:** _SHIFT_ during a _Marquee_ or _Ellipse Select_ drag makes a perfect square or circle.
- **Improvement:** The margin follows the filtering: a filtered texture is unwrapped with islands at least 2 texels apart, and picking _Linear_ or _N64 (3 Point)_ raises _Margin (px)_ to 4.
- **Improvement:** glTF, Godot, Unity, Unreal and the Generic Exporter export a filtered texture as _Linear_ with mipmaps.
- **Improvement:** A color with alpha below 1 paints one coat per stroke, like _Opacity_ (going over the same pixels in the same stroke doesn't darken them anymore).
- **Improvement:** The swatch of the current color has a black or white ring around it, easier to see than the old pressed look.
- **Improvement:** _Apply Texel Density_ lays out a new object alone on a painted texture shared by other objects, and the "does not fit" warning says what to do.
- **Improvement:** A layer moved with the _Move_ tool (or an image bigger than the canvas) takes every tool where it shows: brush, symmetry, patterns, gradient, bucket, Blur, Shading, masks.
- **Bug fix:** _Create Texture_ (Quick Setup and the canvas wizard) on a new model split into several materials without textures (ex: _M_Face_ and _M_Hair_) added a material on no face, so the model stayed blank. Now every face paints the texture and each material keeps its name.
- **Bug fix:** With symmetry on, strokes on a model that isn't symmetric (ex: Blender's icosphere) painted random dabs anywhere on the model.
- **Bug fix:** _Merge Down_ moved a layer back to where it was before the _Move_ tool slid it.
- **Bug fix:** Undoing a merge into the pixel grid layer left the merged art in the grid.
- **Bug fix:** In _Tiled Mode_, a _Pixel Perfect_ stroke going into a repeat and back lost some pixels.
- **Bug fix:** _N64 (3 Point)_ on a decal mixed over another image made the other image the painted texture.
- **Bug fix:** Disabling the add-on while the shortcut mode question was open crashed Blender.
- **Bug fix:** On macOS and Linux, a read only exported model or PNG was overwritten instead of refused.

{% projectLinks %}
