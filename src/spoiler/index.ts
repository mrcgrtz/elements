/**
 * Spoiler Component
 * @author Marc Görtz <https://marcgoertz.de/>
 */

import {LitElement, css, html, nothing} from 'lit';
import {define} from '../utils/define';

export type SpoilerToggleEvent = CustomEvent<{open: boolean}>;

export class MgSpoiler extends LitElement {
	static override shadowRootOptions = {
		...LitElement.shadowRootOptions,
		delegatesFocus: true,
	};

	static override properties = {
		label: {type: String},
		open: {type: Boolean, reflect: true},
		until: {type: String},
	};

	static override styles = css`
		:host {
			--spoiler-quote: var(
				--quote,
				light-dark(
					oklch(71% 0.1793 125.62deg),
					oklch(94% 0.1793 124.53deg)
				)
			);
			--spoiler-page: var(
				--page,
				light-dark(oklch(99% 0 0deg), oklch(27% 0 159.46deg))
			);
			--spoiler-emphasis: var(
				--emphasis,
				light-dark(oklch(17% 0 266.68deg), oklch(99% 0 0deg))
			);

			display: block;
			position: relative;
			border-radius: 0.5em;
		}

		/* Keeps the margins of slotted content inside, so the cover spans them. */
		.content {
			display: flow-root;
		}

		.content:focus {
			outline: 0;
		}

		button {
			display: flex;
			position: absolute;
			inset: 0;
			z-index: 1;
			inline-size: 100%;
			overflow: hidden;
			margin: 0;
			padding: 0;
			border: 1px solid var(--spoiler-quote);
			border-radius: 0.5em;
			font-size: inherit;
			font-family: inherit;
			font-weight: 600;
			text-transform: uppercase;
			color: var(--spoiler-emphasis);
			background-color: transparent;
			background-image: repeating-linear-gradient(
				135deg,
				var(--spoiler-quote),
				var(--spoiler-quote) 20px,
				var(--spoiler-page) 20px,
				var(--spoiler-page) 40px
			);
			box-sizing: border-box;
			cursor: pointer;
		}

		.label {
			position: absolute;
			inset-block-start: 0;
			inset-inline: 0;
			padding-block: 0.5em;
			padding-inline: 1em;
			color: var(--spoiler-emphasis);
			background-color: var(--spoiler-page);
			letter-spacing: 0.25ex;
		}

		@media (width >= 740px) {
			.label {
				inset-block-start: 50%;
				inset-inline: 50% auto;
				border: 1px solid var(--spoiler-quote);
				border-radius: 2em;
				translate: -50% -50%;
				white-space: nowrap;
			}
		}
	`;

	private readonly handleClick = async () => {
		this.open = true;
		this.dispatchEvent(
			new CustomEvent('toggle', {
				detail: {open: true},
				bubbles: true,
				composed: true,
			}),
		);

		// The button is gone after the update, so focus would otherwise fall
		// back to the page.
		await this.updateComplete;
		this.renderRoot.querySelector<HTMLElement>('.content')!.focus();
	};

	declare label: string;
	declare open: boolean;
	declare until?: string;

	constructor() {
		super();
		this.label = 'Spoiler anzeigen';
		this.open = false;
	}

	/**
	 * Whether the spoiler is still covered. Without `until` it stays covered
	 * until opened; an unparseable `until` compares false, so it is uncovered.
	 */
	get isCovered() {
		return (
			!this.open &&
			(this.until === undefined || new Date(this.until) > new Date())
		);
	}

	override render() {
		const {isCovered} = this;

		return html`
			${
				isCovered
					? html`<button
							part="button"
							type="button"
							@click=${this.handleClick}
						>
							<span class="label">${this.label}</span>
						</button>`
					: nothing
			}
			<div
				class="content"
				part="content"
				tabindex="-1"
				?inert=${isCovered}
			>
				<slot></slot>
			</div>
		`;
	}
}

define('mg-spoiler', MgSpoiler);

declare global {
	// The DOM typings declare this as an interface, so it has to be merged as one.
	// eslint-disable-next-line @typescript-eslint/consistent-type-definitions, @typescript-eslint/naming-convention
	interface HTMLElementTagNameMap {
		'mg-spoiler': MgSpoiler;
	}
}
