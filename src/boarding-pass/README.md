# Boarding Pass

`<mg-boarding-pass>` shows a flight as a boarding pass.

```html
<mg-boarding-pass
	from="DUS"
	from-name="Düsseldorf International"
	to="MUC"
	to-name="Flughafen München"
	flight="LH 2015"
	date="2026-11-28"
>
	<svg slot="logo" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</mg-boarding-pass>
```

| Attribute   | Property    | Type             | Default           | Description                                             |
| ----------- | ----------- | ---------------- | ----------------- | ------------------------------------------------------- |
| `from`      | `from`      | `string`         | –                 | IATA code of the departure airport.                     |
| `from-name` | `fromName`  | `string`         | –                 | Full name of the departure airport, shown as a tooltip. |
| `to`        | `to`        | `string`         | –                 | IATA code of the arrival airport.                       |
| `to-name`   | `toName`    | `string`         | –                 | Full name of the arrival airport, shown as a tooltip.   |
| `flight`    | `flight`    | `string`         | –                 | Flight number.                                          |
| `date`      | `date`      | `Date \| number` | –                 | A date string or a Unix timestamp in milliseconds.      |
| `passenger` | `passenger` | `string`         | `"Marc Görtz"`    | Passenger name.                                         |
| `label`     | `label`     | `string`         | `"Boarding Pass"` | Accessible name of the pass.                            |

Codes are shown in upper case. Missing airports, a missing flight number and a missing or invalid date are left out. Below 740px the pass only shows the route and the flight number.

**Slot:** `logo` – the airline logo. A slotted `<svg>` is sized to fit.
**Part:** `pass` – the `<aside>`.

**CSS custom properties:**

- `--boarding-pass-background` – background. Defaults to the marcgoertz.de theme’s `--lightgrey`.
- `--boarding-pass-color` – text and icon colour. Inherited by default.
- `--font` – font family. Defaults to `system-ui`.

Airline colours go on the element, e.g. for the classes the marcgoertz.de theme already adds:

```css
mg-boarding-pass.airline-lufthansa {
	--boarding-pass-background: #ffad00;
	--boarding-pass-color: #00224a;
}
```
