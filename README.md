<p align="center">
  <a href="https://deskapps.vercel.app"><img src="og.png" width="720" alt="Deskapps: a Mac desktop with the Desktune widget on it and a Dock holding Desktune and Deskterm" /></a>
</p>

<h1 align="center">Deskapps</h1>

<p align="center">
  Small apps that live on your Mac desktop, on one page.<br/>
  🌐 <a href="https://deskapps.vercel.app"><strong>deskapps.vercel.app</strong></a>
</p>

---

The page is a Mac desktop: a menu bar, two widgets, and a Dock. Each icon in
the Dock is one of the apps and takes you to its site.

| | App | Site | Source |
|---|---|---|---|
| <img src="desktune.png" width="40" alt="" /> | **Desktune** — the album you're playing, on your desktop | [desktune.vercel.app](https://desktune.vercel.app) | [aalemoro/Desktune](https://github.com/aalemoro/Desktune) |
| <img src="deskterm.png" width="40" alt="" /> | **Deskterm** — a terminal at the edge of your screen | [deskterm.vercel.app](https://deskterm.vercel.app) | [aalemoro/Deskterm](https://github.com/aalemoro/Deskterm) |

Both are free and open source, for macOS 14 and later.

## The page

Plain HTML, CSS and a few lines of JavaScript: no build step.

```bash
python3 -m http.server 8766   # then open http://localhost:8766
```

To add an app: its icon in the Dock (`nav.dock` in `index.html`), a widget on
the desktop (`.widgets`), and its colours in the wallpaper (`.wall` in
`style.css`).

It is published on Vercel from this folder (`vercel deploy --prod`).

## License

MIT. See [LICENSE](LICENSE).
