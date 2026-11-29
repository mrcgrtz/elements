import {html} from 'lit';
import type {Meta, StoryObj} from '@storybook/web-components-vite';
import {expect, spyOn, waitFor} from 'storybook/test';
import {getElement, shadow} from '../../test-utils';
import {MgNowPlaying, type Track} from '..';

type Arguments = {
	src: string;
	interval: number;
	label: string;
};

const track: Track = {
	name: 'Who’s on First?',
	artist: 'Abbott and Costello',
	url: 'https://www.last.fm/music/Abbott+and+Costello',
};

// Answers every request with the given body, or fails it when there is none.
// Each call starts counting requests afresh.
const mockFetch = (body?: string | (() => Promise<Response>)) =>
	spyOn(globalThis, 'fetch')
		.mockClear()
		.mockImplementation(async () => {
			if (typeof body === 'function') {
				return body();
			}

			if (body === undefined) {
				throw new TypeError('Failed to fetch');
			}

			return new Response(body);
		});

// Pretends the page is hidden, or visible again, and tells the element.
const setHidden = (isHidden: boolean) => {
	if (isHidden) {
		Object.defineProperty(document, 'hidden', {
			configurable: true,
			value: true,
		});
	} else {
		// Uncovers the real, prototype-level getter again.
		Reflect.deleteProperty(document, 'hidden');
	}

	document.dispatchEvent(new Event('visibilitychange'));
};

const getText = (element: MgNowPlaying) => shadow(element).querySelector('p')!;

const meta = {
	title: 'Features/Now Playing',
	component: 'mg-now-playing',
	args: {
		src: 'https://api.marcgoertz.de/v1/now-playing.json',
		interval: 2 * 60 * 1000,
		label: 'Ich höre gerade',
	},
	beforeEach() {
		const fetchSpy = mockFetch(JSON.stringify(track));

		return () => {
			fetchSpy.mockRestore();
			Reflect.deleteProperty(document, 'hidden');
		};
	},
	render: ({src, interval, label}) => html`
		<mg-now-playing
			src=${src}
			interval=${interval}
			label=${label}
		></mg-now-playing>
	`,
} satisfies Meta<Arguments>;

type Story = StoryObj<Arguments>;

export const NowPlayingStory: Story = {
	name: 'Now playing',
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-now-playing');
		await expect(element).toBeInstanceOf(MgNowPlaying);
		await expect(fetch).toHaveBeenCalledWith(
			'https://api.marcgoertz.de/v1/now-playing.json',
			expect.objectContaining({headers: {accept: 'application/json'}}),
		);
		await waitFor(async () =>
			expect(getText(element)).toHaveTextContent(
				'Ich höre gerade Abbott and Costello – Who’s on First?.',
			),
		);
		await expect(getText(element)).toHaveAttribute('aria-live', 'polite');
		await expect(shadow(element).querySelector('a')).toHaveAttribute(
			'href',
			track.url,
		);
	},
};

export const NothingPlayingStory: Story = {
	name: 'Now playing, nothing playing',
	tags: ['test-only'],
	args: {interval: 50},
	beforeEach() {
		mockFetch('');
	},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-now-playing');
		element.track = track;
		await element.updateComplete;
		await expect(getText(element)).toHaveTextContent(track.name);
		await waitFor(async () => expect(element.track).toBeUndefined());
		await element.updateComplete;
		await expect(shadow(element).querySelector('a')).toBeNull();
		await expect(getText(element).textContent.trim()).toBe('');
	},
};

export const UnexpectedResponseStory: Story = {
	name: 'Now playing, unexpected responses',
	tags: ['test-only'],
	args: {interval: 50},
	async play({canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-now-playing');
		await waitFor(async () => expect(element.track).toEqual(track));

		await step('clears the track on invalid JSON', async () => {
			mockFetch('{');
			await waitFor(async () => expect(element.track).toBeUndefined());
		});

		await step('clears the track on JSON that isn’t a track', async () => {
			mockFetch(JSON.stringify(track));
			await waitFor(async () => expect(element.track).toEqual(track));
			mockFetch(JSON.stringify({name: track.name}));
			await waitFor(async () => expect(element.track).toBeUndefined());
		});

		await step(
			'clears the track on a URL that isn’t a web URL',
			async () => {
				mockFetch(JSON.stringify(track));
				await waitFor(async () => expect(element.track).toEqual(track));
				mockFetch(
					// The script URL is the input under test, it never runs.
					// eslint-disable-next-line no-script-url
					JSON.stringify({...track, url: 'javascript:alert(1)'}),
				);
				await waitFor(async () =>
					expect(element.track).toBeUndefined(),
				);
			},
		);
	},
};

export const FailedRequestStory: Story = {
	name: 'Now playing, failed requests',
	tags: ['test-only'],
	args: {interval: 50},
	async play({canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-now-playing');
		await waitFor(async () => expect(element.track).toEqual(track));

		await step('keeps the track when the request fails', async () => {
			const fetchSpy = mockFetch();
			await waitFor(async () => expect(fetchSpy).toHaveBeenCalled());
			await expect(element.track).toEqual(track);
		});

		await step('keeps the track on an error status', async () => {
			const fetchSpy = mockFetch(
				async () => new Response('', {status: 503}),
			);
			await waitFor(async () => expect(fetchSpy).toHaveBeenCalled());
			await expect(element.track).toEqual(track);
		});

		await step('keeps the track when the body can’t be read', async () => {
			const fetchSpy = mockFetch(async () => {
				const response = new Response('');
				spyOn(response, 'text').mockRejectedValue(
					new TypeError('Aborted'),
				);
				return response;
			});
			await waitFor(async () => expect(fetchSpy).toHaveBeenCalled());
			await expect(element.track).toEqual(track);
		});
	},
};

export const PollingStory: Story = {
	name: 'Now playing, polling',
	tags: ['test-only'],
	args: {interval: 50},
	async play({canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-now-playing');

		await step('polls at the interval', async () => {
			await waitFor(async () => expect(fetch).toHaveBeenCalledTimes(3));
		});

		await step('pauses while the page is hidden', async () => {
			setHidden(true);
			const fetchSpy = mockFetch(JSON.stringify(track));
			await new Promise((resolve) => {
				setTimeout(resolve, 150);
			});
			await expect(fetchSpy).not.toHaveBeenCalled();
		});

		await step('catches up when visible again', async () => {
			setHidden(false);
			await expect(fetch).toHaveBeenCalledOnce();
		});

		await step('skips the catch-up after a recent refresh', async () => {
			element.interval = 60_000;
			await element.updateComplete;
			const fetchSpy = mockFetch(JSON.stringify(track));
			setHidden(true);
			setHidden(false);
			await expect(fetchSpy).not.toHaveBeenCalled();
		});

		await step('skips a refresh while the page is hidden', async () => {
			Object.defineProperty(document, 'hidden', {
				configurable: true,
				value: true,
			});
			const fetchSpy = mockFetch(JSON.stringify(track));
			element.src = 'https://example.com/now-playing.json';
			await element.updateComplete;
			await expect(fetchSpy).not.toHaveBeenCalled();
		});
	},
};

export const ReconnectStory: Story = {
	name: 'Now playing, reconnected',
	tags: ['test-only'],
	args: {interval: 50},
	async play({canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-now-playing');
		const parent = element.parentElement!;

		await step('stops polling when removed', async () => {
			element.remove();
			const fetchSpy = mockFetch(JSON.stringify(track));
			await new Promise((resolve) => {
				setTimeout(resolve, 150);
			});
			await expect(fetchSpy).not.toHaveBeenCalled();
		});

		await step('resumes polling when added again', async () => {
			parent.append(element);
			await expect(fetch).toHaveBeenCalledOnce();
		});
	},
};

export default meta;
