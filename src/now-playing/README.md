# Now Playing

`<mg-now-playing>` shows the track currently scrobbled to Last.fm and keeps it up to date.

```html
<mg-now-playing></mg-now-playing>
```

```css
mg-now-playing {
	position: absolute;
	inset-block-start: -4rem;
	inset-inline: 1rem;
}
```

| Attribute  | Property   | Default                                           | Description                          |
| ---------- | ---------- | ------------------------------------------------- | ------------------------------------ |
| `src`      | `src`      | `"https://api.marcgoertz.de/v1/now-playing.json"` | JSON endpoint to poll.               |
| `interval` | `interval` | `120000`                                          | Milliseconds between requests.       |
| `label`    | `label`    | `"Ich höre gerade"`                               | Text in front of the track.          |
| –          | `track`    | –                                                 | The current `Track` (property only). |

The endpoint answers with `{name, artist, url}` while something is playing and with an empty body otherwise. Anything else that isn’t a track clears it too, including a track whose `url` isn’t an `http(s)` URL, since Lit escapes text but doesn’t check URLs. A failed request or an error status keeps whatever is shown.

The element polls only while it’s connected and the page is visible. When the page becomes visible again after a full interval, it refreshes right away. A new request aborts a still pending one, so a slow response can’t overwrite a newer one.

The text sits in a polite `aria-live` region, which is always there, so a new track gets announced. The equaliser icon stands still for `prefers-reduced-motion: reduce`.

**Part:** `text` – the `<p>` live region.

**CSS custom properties:**

- `--font` – font family. Defaults to `system-ui`.
- `--emphasis` – link colour. Defaults to the marcgoertz.de theme’s value, which follows the page’s `color-scheme` via `light-dark()`.

Position the element itself with CSS.
