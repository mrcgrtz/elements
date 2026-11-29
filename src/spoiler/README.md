# Spoiler

`<mg-spoiler>` covers its content behind a striped button until it’s clicked.

```html
<mg-spoiler until="2026-12-24">
	<p>Bruce Willis ist die ganze Zeit tot.</p>
</mg-spoiler>
```

| Attribute | Property | Default              | Description                                                |
| --------- | -------- | -------------------- | ---------------------------------------------------------- |
| `label`   | `label`  | `"Spoiler anzeigen"` | Button text and accessible name.                           |
| `open`    | `open`   | `false`              | Whether the content is uncovered (reflected).              |
| `until`   | `until`  | –                    | Date after which the content is uncovered without a click. |

Without `until`, the content stays covered until it’s opened. An `until` that `Date` can’t parse uncovers it, like the marcgoertz.de theme does. While covered, the content is `inert`, so it can’t be focused or read out. Opening moves focus to the content. It can’t be covered again by clicking.

**Event:** `toggle` – `CustomEvent<{open: boolean}>`, bubbles and is composed.
**Slot:** the content to hide.
**Parts:** `button` – the cover; `content` – the wrapper around the slot.

**CSS custom properties:**

- `--quote` – stripe and border colour.
- `--page` – stripe gap and label background.
- `--emphasis` – label colour.

The names match the marcgoertz.de theme, so the spoiler picks up the site’s values automatically. The defaults are the theme’s values and use `light-dark()`, so they follow the page’s `color-scheme`.
