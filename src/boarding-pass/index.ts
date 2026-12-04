/**
 * Boarding Pass Component
 * @author Marc Görtz <https://marcgoertz.de/>
 */

import {LitElement, css, html, nothing} from 'lit';
import {ifDefined} from 'lit/directives/if-defined.js';
import {format} from 'date-fns';
import {de} from 'date-fns/locale/de';
import {isoDate} from '../constants/date-formats';
import {dateTimeConverter, type DateValue} from '../utils/date-time-converter';
import {define} from '../utils/define';

const formatDate = (value: DateValue) => {
	try {
		return {
			iso: format(value!, isoDate),
			display: format(value!, 'dd. MMM yyyy', {locale: de}),
		};
	} catch {
		return undefined;
	}
};

const isFilled = (value?: string): value is string =>
	value !== undefined && value !== '';

export class MgBoardingPass extends LitElement {
	static override properties = {
		from: {type: String},
		fromName: {type: String, attribute: 'from-name'},
		to: {type: String},
		toName: {type: String, attribute: 'to-name'},
		flight: {type: String},
		date: {converter: dateTimeConverter},
		passenger: {type: String},
		label: {type: String},
	};

	static override styles = css`
		:host {
			--boarding-pass-surface: var(
				--boarding-pass-background,
				var(
					--lightgrey,
					light-dark(oklch(85% 0 0deg), oklch(51% 0 0deg))
				)
			);

			display: block;
			font-family: var(--font, system-ui);
			color: var(--boarding-pass-color, inherit);
		}

		aside {
			display: grid;
			align-items: stretch;
			grid-template-areas: 'flight flight' 'logo data';
			inline-size: 100%;
			fill: currentcolor;
		}

		aside > * {
			background-color: var(--boarding-pass-surface);
		}

		.logo {
			grid-area: logo;
			display: flex;
			align-items: center;
			justify-content: end;
			padding-block: 0 1em;
			padding-inline: 0 0.25em;
			border-radius: 0 0 0 10px;
		}

		::slotted(svg) {
			block-size: 2em;
			inline-size: 2em;
		}

		.flight {
			grid-area: flight;
			display: flex;
			justify-content: space-around;
			align-items: center;
			padding-inline: 0.5em;
			font-size: 2.25em;
			border-radius: 10px 10px 0 0;
		}

		abbr {
			text-decoration: none;
		}

		.flight svg {
			block-size: 1em;
			inline-size: 1em;
			flex-shrink: 0;
		}

		ul {
			grid-area: data;
			display: flex;
			align-items: center;
			margin: 0;
			padding-block: 0 1em;
			padding-inline: 0.25em 0;
			border-radius: 0 0 10px;
			line-height: 1.25;
			list-style-type: none;
		}

		li {
			flex-grow: 1;
		}

		li:not(.flight-number) {
			display: none;
		}

		strong {
			margin-inline-end: 0.5ex;
		}

		@media screen and (width >= 740px) {
			aside {
				grid-template-areas: 'flight logo' 'data logo';
				grid-template-columns: 1fr minmax(min-content, 144px);
			}

			.logo {
				position: relative;
				padding: 1em;
				border-radius: 10px;
				corner-start-start-shape: scoop;
				corner-end-start-shape: scoop;
				justify-content: center;
				aspect-ratio: 1;
			}

			::slotted(svg) {
				block-size: auto;
				inline-size: 100%;
			}

			.logo::after {
				content: '';
				position: absolute;
				inset-block: 10px;
				inset-inline: 0;
				border-inline-start: 1px dashed;
				inline-size: 1px;
				opacity: 0.5;
			}

			.flight {
				padding-inline: 2em;
				corner-start-end-shape: scoop;
			}

			ul {
				padding-block: 1em;
				padding-inline: 2em;
				border-radius: 0 0 10px 10px;
				corner-end-end-shape: scoop;
			}

			li,
			li:not(.flight-number) {
				display: flex;
				flex-direction: column;
				text-transform: uppercase;
			}

			strong {
				margin-inline-end: 0;
			}
		}
	`;

	declare from?: string;
	declare fromName?: string;
	declare to?: string;
	declare toName?: string;
	declare flight?: string;
	declare date: DateValue;
	declare passenger: string;
	declare label: string;

	constructor() {
		super();
		this.passenger = 'Marc Görtz';
		this.label = 'Boarding Pass';
	}

	private renderAirport(code?: string, name?: string) {
		return isFilled(code)
			? html`<abbr title=${ifDefined(name)}>${code.toUpperCase()}</abbr>`
			: nothing;
	}

	override render() {
		const date = formatDate(this.date);

		return html`
			<aside part="pass" aria-label=${this.label}>
				<div class="logo"><slot name="logo"></slot></div>
				<div class="flight">
					${this.renderAirport(this.from, this.fromName)}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="12"
						height="12"
						viewBox="0 0 24 24"
						role="img"
					>
						<title>nach</title>
						<path
							transform="rotate(90 12 12)"
							d="M21 16v-2l-8-5V3.5C13 2.67 12.33 2 11.5 2S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
						/>
					</svg>
					${this.renderAirport(this.to, this.toName)}
				</div>
				<ul>
					<li class="passenger">
						<strong>Passagier</strong>
						<span>${this.passenger}</span>
					</li>
					${
						isFilled(this.flight)
							? html`<li class="flight-number">
									<strong>Flug</strong>
									<span>${this.flight}</span>
								</li>`
							: nothing
					}
					${
						date
							? html`<li class="date">
									<strong>Datum</strong>
									<time datetime=${date.iso}
										>${date.display}</time
									>
								</li>`
							: nothing
					}
				</ul>
			</aside>
		`;
	}
}

define('mg-boarding-pass', MgBoardingPass);

declare global {
	// The DOM typings declare this as an interface, so it has to be merged as one.
	// eslint-disable-next-line @typescript-eslint/consistent-type-definitions, @typescript-eslint/naming-convention
	interface HTMLElementTagNameMap {
		'mg-boarding-pass': MgBoardingPass;
	}
}
