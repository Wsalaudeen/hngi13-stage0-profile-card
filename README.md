# Profile Card

Simple static profile card built with HTML, CSS, and JavaScript.

Files

- [index.html](index.html)
- [style.css](style.css)
- [index.js](index.js) — contains the [`updateTime`](index.js) function that updates the UTC date and milliseconds live.
- [images/profile picture.jpg](images/profile picture.jpg)

Quick description

- A centered profile card showing avatar, name, job title, bio, social links and a live UTC timestamp (updated by [`updateTime`](index.js)).
- Accessible attributes such as aria-live on the timestamp are included.

Run locally

Option 1 — Open directly

1. Open [index.html](index.html) in your browser (double-click or "Open File").

Option 2 — Simple local server (recommended)

1. From the project folder in a terminal, run one of:
   - Python 3:
     ```sh
     python -m http.server 8000
     ```
     then open http://localhost:8000
   - Node (http-server):
     ```sh
     npm install -g http-server
     http-server -p 8000
     ```
     then open http://localhost:8000

Notes

- The live time is updated by the [updateTime](http://_vscodecontentref_/0) function in [index.js](http://_vscodecontentref_/1) and rendered into the element with id `utc-time`.
- The avatar filename contains a space: [images/profile picture.jpg](images/profile picture.jpg). If you run into issues, rename it to `profile-picture.jpg` and update the `src` in [index.html](http://_vscodecontentref_/2).

License

- No license specified.
