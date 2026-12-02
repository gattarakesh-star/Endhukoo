/* =========================================================================
   YOUR PORTRAIT — the only file you need to edit before deploying.
   =========================================================================

   Add these two files (keep the exact names, or change the paths below):

     assets/portrait.jpg   ← your photo   (jpg / png / webp)
     assets/song.mp3       ← your song    (mp3 / m4a / ogg / wav)

   Then open the site, press C and click your left eye, right eye and chin
   so blinking and eye-tracking line up with your face. Press D to check the
   green shapes. The page copies the finished `eyes` / `face` values to your
   clipboard — paste them over the ones at the bottom of this file.

   On Vercel the files are served normally, so there is no need to embed the
   photo as base64. Your photo and song will be public (that is how a website
   works) — only deploy a photo you are happy to share.
   ========================================================================= */

window.SITE = {
  // ✏️  EDIT THE OPENING SCREEN HERE — change these three lines, save, done.
  title: "Endhuko",
  eyebrow: "A LIVING PORTRAIT",
  subtitle: "A face made of light, characters, and a song.",

  // Music. A path on this site, or a full https:// URL.
  // Leave "" to run the portrait in silence (the Enter screen still shows).
  song: "assets/song.mp3",
  volume: 0.55, // 0 = silent, 1 = full

  // Small credit link on the opening screen. Set credit to "" to hide it.
  credit: "@aiwithaarzoo",
  creditUrl: "https://www.instagram.com/aiwithaarzoo/"
};

// Your photo. Change this path if you use a different filename or extension.
window.PORTRAIT_SRC = "assets/portrait.jpg";

window.PORTRAIT_SETTINGS = {
  // Eye centres and sizes, used for blinking and eyes that follow the cursor.
  // Replace these with the values the site gives you after pressing C.
  eyes: [
    { x: 0.40, y: 0.36, w: 0.07, h: 0.04 },
    { x: 0.56, y: 0.36, w: 0.07, h: 0.04 }
  ],
  // Rough face oval (centre and half-size). Dark areas outside it are hair.
  face: { x: 0.48, y: 0.45, w: 0.16, h: 0.28 },
  // Which way the wind blows the hair: x 1 = right, -1 = left; y -0.2 = up.
  wind: { x: 1, y: -0.2 },
  // Optional: dark clothing areas (polygons) so they breathe instead of
  // blowing like hair. Example:
  // body: [[[0.05, 0.88], [0.20, 0.87], [0.25, 1.0], [0.05, 1.0]]],
  body: [],
  // Optional: outline of a visible hand (polygon).
  hand: [],
  // Optional: each finger as a line from knuckle to fingertip.
  fingers: []
};
