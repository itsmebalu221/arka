# ARKA · Birth of the Sun

The first homepage visit plays a silent 26-second film. Visitors can select **Skip intro** or press Escape. The site needs only the two H.264 videos and two stills in `public/intro`. The renderer runs offline. No Python packages or graphics driver are needed on the web server.

`src/components/hero/HomeIntro.tsx` opens a modal over the server-rendered homepage and records `arka.intro.seen` in browser local storage when playback is offered. Reloading, skipping or returning from another page does not replay it. Homepage anchors, reduced motion, disabled JavaScript and unavailable storage bypass automatic playback. Use `/intro` for an explicit replay or a fresh browser profile to test first entry.

## Render

Run from the ARKA repository root in a Python 3.10+ virtual environment with an OpenGL 3.3 driver. The default 24 fps renders use a fixed seed. The two orientations have separate camera framing.

```sh
python -m pip install -r film/requirements.txt
python film/render.py --review --height 486
python film/render.py --shots 3.8 8.74 16.05 22.375 --height 720
python film/render.py --height 1080
python film/render.py --portrait --height 1600
```

Review mode writes a contact sheet to `.next/film-review.jpg`. Shots mode writes individual instantaneous exposures to `.next/sun{time}.jpg`. Run without either flag to encode the complete motion-blurred film. The output is `sunbirth.mp4` at 1920 × 1080 or `sunbirth-mobile.mp4` at 900 × 1600. The last frame becomes a lossless `ivory.webp` or `ivory-mobile.webp`. After rendering, run `npm run build` and `npm start` in the website checkout to preview `/intro`.

## Sequence

- 0–7.6s · The camera moves through dust toward an accreting core. An ignition flare hides the change to a surface view.
- 7.6–14s · A prominence rises over the rotating solar limb. The camera pulls back to reveal the star.
- 14–19s · The photosphere tears open along turbulent cooling fronts. ARKA and its orbital strokes emerge from the same field.
- 19–22s · A narrow reflection passes across the metal.
- 21.5–24s · A meteor and two fragments cross the mark in slow motion. The lead meteor takes about 0.32 seconds to cross the orbit. A brief flash, a turbulent wake and ejected sparks give way to the ivory artwork.
- 24–26s · The still mark remains on black. When playback ends, the site carries it into the homepage sunrise. The standalone video ends on the plain logo.

## Source

- `sequence.glsl` shares timing, camera coordinates and impact kinematics.
- `nebula.frag` integrates a tilted cloud with absorption and emission through 80 samples along each ray.
- `matter.frag` shades the convective surface, atmosphere, emblem and meteor wakes. The distance to the logo controls where heat remains as plasma cools.
- `dust.vert` projects stellar dust, loop structures and impact debris. `grade.frag` applies bloom, tone mapping and the final ivory colour.
- `render.py` derives the orbital silhouette from `public/logos/orbit.webp` and centres the original lettering from `public/logos/arka.webp`. Recheck the fixed mask and crop when updating those assets. The renderer integrates multiple shutter samples through fast motion, including five per frame during the strike.
- `src/app/intro` contains the replay page and the shared player. `src/components/hero/SunriseArrival.tsx` and `sunrise-arrival.css` bring the last frame to the homepage horizon. Skipping dismisses the player immediately.

This is a cinematic interpretation. The solar physics and timing are art directed, and the plasma-to-metal transition is fictional.
