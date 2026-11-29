import {html, nothing} from 'lit';
import type {Meta, StoryObj} from '@storybook/web-components-vite';
import {expect, fn, userEvent} from 'storybook/test';
import {getElement, shadow} from '../../test-utils';
import {MgSpoiler} from '..';

type Arguments = {
	label: string;
	open: boolean;
	until?: string;
	onToggle: (event: Event) => void;
};

const meta = {
	title: 'Design System/Components',
	component: 'mg-spoiler',
	args: {
		label: 'Spoiler anzeigen',
		open: false,
		onToggle: fn<Arguments['onToggle']>(),
	},
	render: ({label, open, until, onToggle}) => html`
		<mg-spoiler
			label=${label}
			?open=${open}
			until=${until ?? nothing}
			@toggle=${onToggle}
		>
			<p>
				Bruce Willis ist die ganze Zeit
				<a href="https://de.wikipedia.org/wiki/The_Sixth_Sense">tot</a>.
			</p>
		</mg-spoiler>
	`,
} satisfies Meta<Arguments>;

type Story = StoryObj<Arguments>;

const getButton = (element: MgSpoiler) =>
	shadow(element).querySelector('button');

const getContent = (element: MgSpoiler) =>
	shadow(element).querySelector('.content')!;

export const SpoilerStory: Story = {
	name: 'Spoiler',
	async play({args, canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-spoiler');
		await expect(element).toBeInstanceOf(MgSpoiler);
		await expect(getButton(element)).toHaveAccessibleName(
			'Spoiler anzeigen',
		);
		await expect(getContent(element)).toHaveAttribute('inert');

		await step('keeps the covered content from being focused', async () => {
			const link = element.querySelector('a')!;
			link.focus();
			await expect(link).not.toHaveFocus();
		});

		await step('uncovers on click', async () => {
			await userEvent.click(getButton(element)!);
			await element.updateComplete;
			await expect(element).toHaveAttribute('open');
			await expect(getButton(element)).toBeNull();
			await expect(getContent(element)).not.toHaveAttribute('inert');
			await expect(element.shadowRoot!.activeElement).toBe(
				getContent(element),
			);
			await expect(args.onToggle).toHaveBeenCalledOnce();
			await expect(args.onToggle).toHaveBeenCalledWith(
				expect.objectContaining({detail: {open: true}}),
			);
		});
	},
};

export const FutureSpoilerStory: Story = {
	name: 'Spoiler, until a future date',
	tags: ['test-only'],
	args: {until: '2999-12-31', label: 'Show spoiler'},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-spoiler');
		await expect(getButton(element)).toHaveAccessibleName('Show spoiler');
	},
};

export const ExpiredSpoilerStory: Story = {
	name: 'Spoiler, until a past date',
	tags: ['test-only'],
	args: {until: '1999-04-17'},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-spoiler');
		await expect(getButton(element)).toBeNull();
		await expect(getContent(element)).not.toHaveAttribute('inert');
	},
};

export const InvalidSpoilerStory: Story = {
	name: 'Spoiler, until an invalid date',
	tags: ['test-only'],
	args: {until: 'irgendwann'},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-spoiler');
		await expect(getButton(element)).toBeNull();
	},
};

export const OpenSpoilerStory: Story = {
	name: 'Spoiler, open',
	tags: ['test-only'],
	args: {open: true},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-spoiler');
		await expect(getButton(element)).toBeNull();
	},
};

export default meta;
