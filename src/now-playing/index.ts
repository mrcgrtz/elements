/**
 * Now Playing Component
 * @author Marc Görtz <https://marcgoertz.de/>
 */

import {LitElement, css, html, nothing, type PropertyValues} from 'lit';
import {define} from '../utils/define';

export type Track = {
	name: string;
	artist: string;
	url: string;
};

/**
 * Reads a track from the API’s JSON. An empty body means nothing is playing,
 * and so does anything that doesn’t look like a track. Lit escapes text but
 * not URLs, so only web URLs count, which keeps out `javascript:` links.
 */
const parseTrack = (text: string): Track | undefined => {
	try {
		const {name, artist, url} = JSON.parse(text) as Partial<
			Record<keyof Track, unknown>
		>;

		return typeof name === 'string' &&
			typeof artist === 'string' &&
			typeof url === 'string' &&
			/^https?:\/\//iv.test(url)
			? {name, artist, url}
			: undefined;
	} catch {
		return undefined;
	}
};

export class MgNowPlaying extends LitElement {
	static override properties = {
		src: {type: String},
		interval: {type: Number},
		label: {type: String},
		track: {attribute: false},
	};

	static override styles = css`
		:host {
			display: block;
			font-family: var(--font, system-ui);
			font-size: 0.75rem;
		}

		p {
			display: flex;
			gap: 1ex;
			align-items: center;
			margin: 0;
			fill: currentcolor;
		}

		svg {
			flex-shrink: 0;
			overflow: visible;
		}

		rect {
			transform-origin: bottom;
			animation: bounce 2.2s ease infinite alternate;
		}

		rect:nth-child(2) {
			animation-delay: -2.2s;
		}

		rect:nth-child(3) {
			animation-delay: -3.7s;
		}

		@media (prefers-reduced-motion: reduce) {
			rect {
				animation: none;
			}
		}

		@keyframes bounce {
			10% {
				transform: scaleY(0.3);
			}

			30% {
				transform: scaleY(1);
			}

			60% {
				transform: scaleY(0.5);
			}

			80% {
				transform: scaleY(0.75);
			}

			100% {
				transform: scaleY(0.6);
			}
		}

		span {
			inline-size: 100%;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		a {
			color: var(
				--emphasis,
				light-dark(oklch(17% 0 266.68deg), oklch(99% 0 0deg))
			);
			text-decoration: none;
		}

		a:is(:hover, :focus, :active) {
			text-decoration: underline;
		}
	`;

	private timer?: ReturnType<typeof setInterval>;
	private request?: AbortController;
	private updatedAt = 0;

	private readonly refresh = async () => {
		if (document.hidden) {
			return;
		}

		// Drop a still pending request, so a slow response can’t overwrite a
		// newer one.
		this.request?.abort();
		const request = new AbortController();
		this.request = request;
		this.updatedAt = Date.now();

		const response = await fetch(this.src, {
			headers: {accept: 'application/json'},
			signal: request.signal,
		}).catch(() => undefined);
		const text = response?.ok
			? await response.text().catch(() => undefined)
			: undefined;

		// A failed request keeps whatever is shown.
		if (text !== undefined) {
			this.track = text === '' ? undefined : parseTrack(text);
		}
	};

	// Only poll while the page is visible. Restarting the interval on return
	// keeps it from firing again right after the catch-up refresh.
	private readonly handleVisibilityChange = () => {
		if (document.hidden) {
			clearInterval(this.timer);
			return;
		}

		if (Date.now() - this.updatedAt >= this.interval) {
			void this.refresh();
		}

		this.poll();
	};

	declare src: string;
	declare interval: number;
	declare label: string;
	declare track?: Track;

	constructor() {
		super();
		this.src = 'https://api.marcgoertz.de/v1/now-playing.json';
		this.interval = 2 * 60 * 1000;
		this.label = 'Ich höre gerade';
	}

	private start() {
		void this.refresh();
		this.poll();
	}

	private poll() {
		clearInterval(this.timer);
		this.timer = setInterval(() => {
			void this.refresh();
		}, this.interval);
	}

	override connectedCallback() {
		super.connectedCallback();
		document.addEventListener(
			'visibilitychange',
			this.handleVisibilityChange,
		);

		// The first update starts polling, so only a reconnected element has to.
		if (this.hasUpdated) {
			this.start();
		}
	}

	override disconnectedCallback() {
		super.disconnectedCallback();
		document.removeEventListener(
			'visibilitychange',
			this.handleVisibilityChange,
		);
		clearInterval(this.timer);
		this.request?.abort();
	}

	override updated(changed: PropertyValues<this>) {
		if (changed.has('src') || changed.has('interval')) {
			this.start();
		}
	}

	override render() {
		// The live region is always there, so assistive technology notices
		// when a track appears in it.
		return html`
			<p part="text" aria-live="polite" aria-atomic="true">
				${
					this.track
						? html`<svg
									xmlns="http://www.w3.org/2000/svg"
									width="10"
									height="10"
									viewBox="0 0 10 10"
									aria-hidden="true"
								>
									<rect
										x="0"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/>
									<rect
										x="3.75"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/>
									<rect
										x="7.5"
										y="0"
										rx="2"
										ry="1"
										width="2.5"
										height="10"
									/></svg
								><span
									>${this.label}
									<a
										href=${this.track.url}
										rel="nofollow noreferrer"
										>${this.track.artist} –
										${this.track.name}</a
									>.</span
								>`
						: nothing
				}
			</p>
		`;
	}
}

define('mg-now-playing', MgNowPlaying);

declare global {
	// The DOM typings declare this as an interface, so it has to be merged as one.
	// eslint-disable-next-line @typescript-eslint/consistent-type-definitions, @typescript-eslint/naming-convention
	interface HTMLElementTagNameMap {
		'mg-now-playing': MgNowPlaying;
	}
}
