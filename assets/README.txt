PUT YOUR TWO FILES HERE
=======================

  portrait.jpg   your photo   (jpg / png / webp)
  song.mp3       your song    (mp3 / m4a / ogg / wav)

Then check the paths at the top of ../portrait.js:

  window.PORTRAIT_SRC = "assets/portrait.jpg";
  song: "assets/song.mp3",

If you keep these exact names, nothing else needs changing.

Tips
----
- Photo: 700–1200 px wide is plenty. A plain light background or a
  cut-out PNG gives the cleanest ASCII result.
- Song: 3–8 MB is a good size for a website. Use a track you have the
  right to publish.
- Filenames are case-sensitive on Vercel (Linux), so `portrait.JPG`
  is NOT the same as `portrait.jpg`.
- Anything in this folder is public after deployment. Do not put
  private photos here.
