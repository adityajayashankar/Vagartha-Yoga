# Artwork

The cloth is drawn by code in `src/components/cloth`. The photographs are stock, and nothing on the page is AI-generated.

## Photographs

All nine come from Unsplash under the [Unsplash License](https://unsplash.com/license): free for commercial use, with no permission or credit needed. The photographers are credited on the privacy page anyway. The people are models, so never caption them as Girija or her students.

| File in `src/photos` | Original | Photographer |
| --- | --- | --- |
| `loom.jpg` | https://unsplash.com/photos/_KCrSolz6FI | Nickolas Nikolic |
| `regular.jpg` | https://unsplash.com/photos/StfcHwX9_YE | Sumit Bisht |
| `prenatal.jpg` | https://unsplash.com/photos/8n02UpJ170E | Andrew Seaman |
| `postnatal.jpg` | https://unsplash.com/photos/dukKK0KVroc | Renāte Gudele |
| `room.jpg` | https://unsplash.com/photos/EzAXxLsqgXQ | Margaret Young |
| `river.jpg` | https://unsplash.com/photos/WPW4v-j-0rU | Austin Curtis |
| `alone.jpg` | https://unsplash.com/photos/D_exqVAEMHQ | Shruti Singh |
| `lamp.jpg` | https://unsplash.com/photos/rFjarn3h8bM | Mystery Cat |
| `jasmine.jpg` | https://unsplash.com/photos/3lUv0ZynLLE | Vidit Goswami |

`scripts/prepare-photos.mjs` crops them and gives them one shared grade. It also makes every size the pages use, in `src/photos/sizes`, and the index they import. The sizes are plain files because the Next.js 16.3.6 image optimizer hangs for good on a size whose first visitor leaves within about 40 ms. The `Photo` component adds the temple-tooth hem.

## The cloth

| File | What it holds |
| --- | --- |
| `shaders.ts` | One small relief program per shape of the cloth, and the program that lights it and lays in weave, border and gold words. |
| `textures.ts` | The weave, the temple border and each woven word, drawn once in the browser. |
| `renderer.ts` | WebGL2 setup. Programs compile in the background; the still cloth shows until they are ready. |
| `Cloth.tsx` | Reads the page: which shape is in view, which words to weave, the pointer, pausing and picture quality. |
| `signal.ts` | Shared breath timing and the pause switch. |

Keep the shapes as separate programs. As one program they took about six seconds to compile on Windows, and the page froze for all of it.

A section becomes a window onto the cloth with `data-cloth="loose | taut | round | cradle | breath"`. Text becomes gold thread with the `Woven` component. Without WebGL2 or JavaScript the same words show as gold text over the still images in `public/cloth`.

After changing the cloth, the palette or `src/app/icon.svg`, regenerate the stills, icons and social card:

```sh
node scripts/generate-brand-assets.mjs
```

`ScrollText.tsx` is adapted from React Bits' ScrollReveal (MIT with Commons Clause: fine inside a website, not for resale as a component).

The earlier terrace illustration, pixel renderer and handscroll remain in the repository, unused.
