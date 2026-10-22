---
layout: "layouts/project-log.njk"
title: "Pixel Art Studio v1.4.0: Quick Setup, paint existing models right away, shortcuts alongside Blender and more!"
date: "2026-10-22T09:00:00.000Z"
type: "project-log"
draft: true
parentProject: "pixel-art-studio"
logCategories: ["Update", "New Release"]
projectStyles: ["Gamedev", "Hand-Painted Texture", "PS1", "Pixel Art", "N64"]
tools: ["Blender", "Aseprite"]
tags: ["N64", "PS1", "Blender", "Aseprite", "Plugin", "Tools", "Pixel Art", "Gamedev", "Texturing", "Texture", "Texture Painting"]
featuredImage: "/media/projects/pixel-art-studio/changelogs/v1.2.0/pixel-art-studio-1.2.0-cover.png"
featuredImageThumb: "/media/projects/pixel-art-studio/changelogs/v1.2.0/pixel-art-studio-1.2.0-cover-thumb.jpg"
metaDescription: "Pixel Art Studio for Blender v1.4.0: paint on existing models without setup, Quick Setup to try texel densities (pixel sizes) live on the model, shortcuts alongside Blender's, Texture Dilation and much more."
---

Open an existing or old models and paint right away without doing any kind of setup, Quick Setup to preview pixel sizes, UVs and textures, Try Pixel Densities without losing your painting, UV previews, shortcuts that live alongside Blender's actions, Tools Popup anywhere, painting models made of many objects, Texture Dilation, and much more!

Pixel Art Studio is used by more than 2000 people now, and the most common frustration was the setup, specially pixel sizes (texel densities): which density to choose, which button to click first, what happens with the texture when you change your mind, etc? So v1.4.0 is called "FRUSTRATION FREE" and it is all about getting started:
- **A model that already has UVs and a texture**: no setup at all. Click a tool and paint.
- **A model without a texture** (or a new model): click the big _Setup_ button, experiment and preview pixel sizes (texel densities) live on the model, then _Create Texture_.
- **Changed your mind about the pixel size?** _Try Pixel Densities_ shows the other pixel sizes on the model.

There's also a new shortcut mode where Blender's shortcuts keep working while a Pixel Art Studio tool is active, and it's the new default, you don't have to activate and de-active Pixel Art Studio tools all the time anymore.

Check the list of new features and improvements (full changelog at the bottom).

<video controls="" src="/media/projects/pixel-art-studio/changelogs/v1.4.0/pixel-art-studio-v1.4.0.mp4"></video>

{% projectLinks %}

{% toc %}

## Open your model and paint

_Make Canvas_ is gone. If your model already has UVs and a texture, just click a tool and paint. The first stroke turns the texture into a Pixel Art Studio canvas (with layers), using your UVs and your textures.

It's not only the brush: any tool, _Add Layer_, _Select All_, a paste, _Import PNG_, etc, they all automatically make the canvas on the first use, so no setup steps required from you.

Things that only read the texture (eyedropper, hovering, unwrapping, exporting, saving) never make a canvas, so your texture stays untouched until you actually paint it.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-01-paint-right-away.gif)

## Quick Setup: preview and experiment pixel sizes (texel densities)

For a model without a texture, there's a new big _Setup_ button at the top of the panel. It opens _Quick Setup_:
- A focused 3D viewport with model framed, with the pixel grid texture drawn live on the model, at the density you are trying.
- Click any preset (_Low_, _Medium_, _High_, _Very High_ and your own presets) or type any number (_Custom px/m_). CTRL+Mouse Wheel goes through the presets, CTRL+Z goes back to the density tried before.
- The sidebar says what 1 pixel is in real world units, how many pixels 1 meter has, and the texture size the model needs at that density.
- Preview with Pixel Art Studio's signature grid (with the PICO-8 palette), a checker, a color grid or a UV grid.
- _Isolate Selected_ (or NUMPAD /) shows only the selected objects.
- Navigation keeps working normally (orbit, pan, zoom).
- Click _Next_, then _Create Texture_: the texture at the size needed, the material, the UVs at that pixel size, and _Setup Viewport_. Everything in one undo step.

And you can click another object while Quick Setup is open to try with the other object, at the same density, so you can compare the parts of a model.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-02-quick-setup.gif)

## Try Pixel Densities

For a model that has a texture, _Try Pixel Densities_ (in the _Pixel Density_ panel) opens the same mode:
- _Current Density_ goes back to the density the model has now.
- _Current Texture_ previews the model's own texture at the new pixel size, and the way it's going to be scaled.
- _Apply New Density_ applies it. If the texture is painted, it asks first: _Keep my painting_ (every layer is scaled to the new pixel size, the painting stays where it is on the model) or _Start with a blank texture_. When the new density scales the painting unevenly, it suggests the nearest densities that scale exactly.
- CTRL+Z to undo works.

When the model's pixel size is different from the scene's density, the _Try Pixel Densities_ button turns orange, so you know there's something to look at.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-03-try-pixel-densities.gif)

## Preview UVs before changing anything

_Preview UVs_ in Quick Setup and Try Pixel Densities has 2 options:
- _Quick Unwrap_: the UVs _Quick Unwrap Model_ would make, with the real layout (joined faces in one piece, stacked faces on one spot, each density zone at its own pixel size).
- _The Model UVs_: the grid through the UVs the model already has (so you can see stretched pixels right away).

With the _Quick Unwrap_ box ticked, _Create Texture_ and _Apply New Density_ give the model the new UVs, and with _Keep my painting_ the painting is carried onto the new UVs. The texture size follows the layout too.

There's also a new eye button beside _Quick Unwrap Model_ (in the _UV_ panel), which opens this preview directly: try UV unwrapping and pixel sizes without changing your model and texture.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-04-preview-uvs.gif)

## Shortcuts alongside Blender

Pixel Art Studio's shortcuts now have 2 modes:
- _Alongside Blender_ (the new default): Blender's shortcuts (G, S, R, TAB, etc) keep working while a Pixel Art Studio tool is active. In this mode, Pixel Art Studio uses only key combinations that do not conflict with Blender: the tools are SHIFT+ALT and their letter and the CTRL shortcuts get a SHIFT (CTRL+SHIFT+A select all). And if you bind one of them to a key Blender uses, Blender wins. The main shortcuts:
  - D: Tools Popup (also with no tool active)
  - SHIFT+ALT+B: Brush
  - SHIFT+ALT+E: Eraser
  - ALT+X: swap the primary and secondary colors
  - Hold ALT and click: Eyedropper
- _Pixel Art Studio Only_: the classic mode, exactly like before. While a tool is active, the keys are Pixel Art Studio's, like in Aseprite. The main shortcuts:
  - F: Tools Popup
  - B: Brush
  - E: Eraser
  - X: swap the primary and secondary colors
  - Hold ALT and click: Eyedropper

The first time you activate a tool, Pixel Art Studio asks which mode you want. You can change it any time in the add-on preferences (_Shortcuts_ tab), which also shows when a shortcut of yours clashes with a Blender one. If you had customized your shortcuts, don't worry: they are all kept, and the question already suggests _Pixel Art Studio Only_.

[All the shortcuts of both modes](https://pardalltools.github.io/pixel-art-studio-docs/shortcuts.html).

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-05-shortcut-modes.gif)

## Tools Popup without a tool active

With _Alongside Blender_, press D over the 3D Viewport or the Image Editor, even with no Pixel Art Studio tool active, and the Tools Popup opens at the mouse position: tools, brush size, colors and brushes and patterns.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-06-tools-popup.gif)

## Paint models made of many objects

A model made of many objects sharing one texture (like a rig, where every part is its own object) can now be painted everywhere, not only the active object. Every visible part that uses the texture takes the brush where you point, with the brush preview, the grid and the selections on every part. Blender's selection, active object and mode are not changed.

Strokes, shapes and selections stay on the part you started them, and a part in front of another hides it, as you would expect. With an Armature active, the part under the mouse decides which texture is painted, and the Layers panel follows it.

## Texture Dilation

New _Texture Dilation_ in the _Layer Extras_ panel (inspired by Photopea's Texture Dilation, made for pixel art): every transparent texel close to the painting takes the color of the nearest painted texel, with hard edges, so no seam shows at the edges of the UV islands (when the texture is filtered, mipmapped or seen from far away).
- Apply it to the selected layer, the selected group or the whole texture. For a group or the whole texture, the fill goes into a new layer (_Texture Dilated_), so everything stays editable and you can hide it to turn it off.
- _Radius_: how far the colors reach.
- _Crop_: throws away the painted texels on the edges first, and fills them again from further in (good for edges that came out blurry or dark).
- A live preview while the dialog is open, and only the selected texels are filled when there's a selection.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-08-texture-dilation.gif)

## Export the whole texture as PNG

_Export PNG_ (in _Layer Extras_) now asks what to export: _Export Layer_ (or _Export Group_), cropped to what it holds like before, or _Export Texture_, the whole texture at its full size, all visible layers composited (the same as Blender's Image > Save As).

## Keep UVs Together on imported models

Models imported often have their faces split: the faces only touch each other, their corners are not joined in the mesh. _Keep UVs Together (Join)_ now notices that and asks: weld the corners (and the faces become one group, one UV island) or keep them as is. The shading is kept the same either way.

The _Stacked Faces_ and _Joined Faces_ lists also have a new trash button to remove all groups at once (it asks first), and removing a group now selects the next one in the list.

![](/media/projects/pixel-art-studio/changelogs/v1.4.0/pixelartstudio-v1.4.0-09-keep-together-weld.gif)

## Important undo fix

In v1.3.1, undoing past _Make Canvas_ made the texture transparent, and saving the .blend after that wrote the transparent texture over the PNG file. This is fixed: undoing past the canvas gives back the texture and its file exactly as they were. Other undo problems fixed in this release are in the changelog below.

## Other quality of life features and improvements

- When the last Pixel Art Studio tool is put away, the selection is cleared, so the marching ants don't stay on the texture (one CTRL+Z brings the selection back). It can be turned off in the preferences: _Clear selection when Pixel Art Studio is de-activated_.
- Activating a tool opens the sidebar on the _Pixel Art Studio_ tab, if it was hidden. Switching to another sidebar tab puts the tool away (Blender 4.1 and newer).
- _Remove Unused Textures_ (in the _Setup_ panel) removes the textures made by Setup that nothing uses anymore (ex: the ones left behind while experimenting with densities).
- _Apply Texel Density_ and _Setup Viewport_ ask before rescaling a painted texture, with the same _Keep my painting_ / _Start with a blank texture_ question.
- The _UV_ panel has the unwrap buttons above the lists now, so the lists growing don't push them down.
- Every tooltip shows the shortcut of the mode you are using.

{% projectLinks %}

## v1.4.0 Changelog

- **New feature:** Open a model that has UVs and a texture and paint right away. _Make Canvas_ was removed: the first action on a texture (any tool, layer buttons, shortcuts, pastes) turns that texture into a canvas, as its own undo step.
  - Only the color texture is made a canvas (the one connected to Base Color or Emission, through node groups and Mix nodes), normal and roughness maps are left alone, and only that texture is set to _Closest_.
  - The eyedropper, hovering, unwrapping, exporting and saving never make a canvas.
  - New _Paint On_ row in the _Setup_ panel: the texture being painted, and a dropdown when the mesh has more than one color texture (including two images mixed into one Base Color).
  - The _Layers_ and _Layer Extras_ panels show the plain texture as its one layer, with the buttons ready to use.
  - The eyedropper also samples a plain image in the Image Editor.
- **New feature:** _Quick Setup_: a new big _Setup_ button for models without a texture (and a click on the model with any tool opens it too). Try pixel sizes (texel densities) live on the model, then _Create Texture_.
  - Every preset, the presets of the preferences and _Custom px/m_. CTRL+Mouse Wheel goes through the presets, CTRL+Z and CTRL+SHIFT+Z go back and forward through the densities tried.
  - The size of 1 pixel, the pixels in 1 meter and the texture size needed, in the sidebar and over the viewport.
  - 4 grid previews: PICO-8, Checker, Color and UV.
  - _Isolate Selected_ (NUMPAD /), using Blender's Local View.
  - Clicking another object while open makes it the model being tried, at the same density.
  - _Create Texture_ makes the texture at the size needed, the material, the UVs, the scene's density and _Setup Viewport_, in one undo step.
- **New feature:** _Try Pixel Densities_ for models with a texture, in the _Pixel Density_ panel (orange when the model's pixel size is different from the scene's density).
  - _Current Density_ and _Current Texture_ (the model's own texture previewed at the new pixel size).
  - _Apply New Density_ asks for a painted texture: _Keep my painting_ (scaled to the new pixel size) or _Start with a blank texture_, with suggestions of densities that scale exactly, and _Shrink texture to fit_ when going down.
  - When something can't be applied, it says why in a popup, before anything changes.
- **New feature:** _Preview UVs_: _Quick Unwrap_ (the real layout _Quick Unwrap Model_ gives, with Joined Faces, Stacked Faces and Density Zones) or _The Model UVs_. With the _Quick Unwrap_ box ticked, _Create Texture_ and _Apply New Density_ give the model new UVs, and _Keep my painting_ carries the painting onto them. The texture size follows the layout.
- **New feature:** An eye button beside _Quick Unwrap Model_ to preview UV unwrapping and pixel sizes without changing the model and texture.
- **New feature:** _Remove Unused Textures_, for textures made by Setup that nothing uses anymore.
- **New feature:** Two shortcut modes: _Alongside Blender_ (new default, Blender's shortcuts keep working while a tool is active) and _Pixel Art Studio Only_ (the classic shortcuts). A question asks which one the first time a tool is activated, and customized shortcuts are kept.
- **New feature:** The _Shortcuts_ tab in the preferences shows the shortcut mode, a button to show the question again, and a line under every shortcut that clashes with a Blender shortcut.
- **New feature:** The Tools Popup opens with D even with no tool active (in _Alongside Blender_).
- **New feature:** Paint models made of many objects sharing one texture: every visible part that uses the texture is painted where the mouse is, not only the active object. With an Armature active, the part under the mouse decides which texture is painted.
- **New feature:** _Texture Dilation_ (in _Layer Extras_), for a layer, a group or the whole texture, with _Radius_, _Crop_ and a live preview.
- **New feature:** _Export PNG_ asks what to export: the layer or group, or the whole texture (_Export Texture_). The file name is proposed from the texture's name.
- **New feature:** _Keep UVs Together (Join)_ asks to weld the corners of faces that only touch (glTF imports), keeping the shading.
- **New feature:** A trash button in the _Stacked Faces_ and _Joined Faces_ lists to remove all groups (it asks first).
- **New feature:** Clear the selection when the last Pixel Art Studio tool is put away (on by default, one CTRL+Z brings it back), preference _Clear selection when Pixel Art Studio is de-activated_.
- **Improvement:** _Setup Viewport_ is never red anymore, _Apply Texel Density (needed)_ is the one that turns red when the model's density is different.
- **Improvement:** _Apply Texel Density_ and _Setup Viewport_ ask before rescaling a painted texture (_Keep my painting_ / _Start with a blank texture_).
- **Improvement:** Resizing a canvas is one undo step. _Grow Texture to Fit_ can be undone and keeps masks, the pixel grid and the background.
- **Improvement:** The _Setup_ panel starts collapsed.
- **Improvement:** Activating a tool opens the sidebar on the _Pixel Art Studio_ tab if it was hidden or on another tab.
- **Improvement:** Switching to another sidebar tab puts the active tool away (Blender 4.1 and newer).
- **Improvement:** Tooltips show the shortcut of the shortcut mode in use.
- **Improvement:** The _UV_ panel shows _Unwrap Options_, _Pixel Art Unwrap_ and _Quick Unwrap Model_ above the _Stacked Faces_ and _Joined Faces_ lists, and the lists are taller.
- **Improvement:** Removing a group from the _Stacked Faces_ or _Joined Faces_ list selects the next group.
- **Improvement:** The density zones list keeps the density and the face count readable on narrow sidebars (the name gives way).
- **Improvement:** The canvas wizard (_Setup Pixel Art Canvas_) remembers the _Setup Viewport_ options you chose last, and suggests a texture name per model.
- **Improvement:** _Paste Image as Layer_ is one undo step.
- **Improvement:** _Add Pixel Grid Layer_ can be undone.
- **Improvement:** Over a plain texture, Pixel Art Studio's shortcuts never reach Blender (ex: DELETE no longer deletes the object in _Pixel Art Studio Only_).
- **Improvement:** Public texts say "Select" instead of "Pick", and the eyedropper "samples" colors (ex: _Sample Color Under Pointer_).
- **Improvement:** Faster drawing on 4096x4096 textures, and faster filled paths on the model.
- **Improvement:** The Tools Popup brush size buttons (1, 2, 3, 4) keep their width on monitors without display scaling.
- **Improvement:** The Godot, Unity and Unreal scripts installed into game projects follow the add-on's version.
- **Bug fix:** Undoing past _Make Canvas_ made the texture transparent, and the next save wrote it over the texture's file (v1.3.1). The texture and its file now come back exactly as they were.
- **Bug fix:** A model with a texture painted the canvas shown in the Image Editor for another model.
- **Bug fix:** Duplicate Layer, CTRL+Z, then Add Layer created a copy of the first layer instead of an empty layer.
- **Bug fix:** Redo outside Object Mode replayed strokes onto the wrong texture.
- **Bug fix:** An undo could bring back a transform box on a texture that was not a canvas anymore.
- **Bug fix:** Undoing a paste kept the marching ants around the pasted pixels.
- **Bug fix:** A tool that stopped because of an error could only be activated again after opening the file again. The next click activates it now.
- **Bug fix:** Export PNG or Import PNG over a maximized editor, with Blender's File Browser set to _Maximized Area_, stopped the active tool with an error.
- **Bug fix:** The front parts of a model made of many objects painted the parts behind them.
- **Bug fix:** _Select Zone Faces_ also selected faces outside the zone.
- **Bug fix:** _Keep UVs Together (Join)_ on a glTF import made a group for every two triangles.
- **Bug fix:** The Export PNG file name of a texture named like `Kombi.001` proposed another texture's file name.

{% projectLinks %}
