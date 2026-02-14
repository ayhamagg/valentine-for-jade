Add your music here so it plays while she browses the site.

IMPORTANT - Audio not playing?
If you open the site by double-clicking index.html (file://), most browsers BLOCK
loading local audio. Open the site through a local server instead:
  - In VS Code: right-click index.html → "Open with Live Server"
  - Or in a terminal in the project folder: python -m http.server
    Then visit http://localhost:8000 in your browser.
Music starts on first scroll, click, or tap.

Option 1 - Single track (easiest):
  - Name your file: playlist.mp3
  - Put it in this folder.
  The site is already set to play playlist.mp3 on loop.

Option 2 - Multiple tracks (playlist):
  - Add several .mp3 files (e.g. song1.mp3, song2.mp3).
  - In index.html, inside <audio id="bgMusic">, add multiple <source> tags:
    <source src="audio/song1.mp3" type="audio/mpeg" />
    <source src="audio/song2.mp3" type="audio/mpeg" />
  The browser will play the first one that loads; for a real playlist that advances,
  we can add a small script to switch tracks when one ends.
