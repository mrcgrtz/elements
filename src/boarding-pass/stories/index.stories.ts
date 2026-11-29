import {html, nothing} from 'lit';
import {styleMap} from 'lit/directives/style-map.js';
import type {Meta, StoryObj} from '@storybook/web-components-vite';
import {expect} from 'storybook/test';
import {getElement, shadow} from '../../test-utils';
import {MgBoardingPass} from '..';

type Arguments = {
	from?: string;
	fromName?: string;
	to?: string;
	toName?: string;
	flight?: string;
	date?: string;
	passenger: string;
	background?: string;
	color?: string;
};

const meta = {
	title: 'Features/Boarding Pass',
	component: 'mg-boarding-pass',
	args: {
		from: 'dus',
		fromName: 'Düsseldorf International',
		to: 'MUC',
		toName: 'Flughafen München',
		flight: 'LH 2015',
		date: '2026-11-28T07:15:00',
		passenger: 'Marc Görtz',
	},
	argTypes: {
		background: {control: 'color'},
		color: {control: 'color'},
	},
	render: ({
		from,
		fromName,
		to,
		toName,
		flight,
		date,
		passenger,
		background,
		color,
	}) => html`
		<mg-boarding-pass
			style=${styleMap({
				'--boarding-pass-background': background,
				'--boarding-pass-color': color,
			})}
			from=${from ?? nothing}
			from-name=${fromName ?? nothing}
			to=${to ?? nothing}
			to-name=${toName ?? nothing}
			flight=${flight ?? nothing}
			date=${date ?? nothing}
			passenger=${passenger}
		>
			<svg slot="logo" viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="12" cy="12" r="10" />
			</svg>
		</mg-boarding-pass>
	`,
} satisfies Meta<Arguments>;

type Story = StoryObj<Arguments>;

export const BoardingPassStory: Story = {
	name: 'Boarding pass',
	async play({canvasElement, step}) {
		const element = await getElement(canvasElement, 'mg-boarding-pass');
		const root = shadow(element);
		await expect(element).toBeInstanceOf(MgBoardingPass);
		await expect(root.querySelector('aside')).toHaveAccessibleName(
			'Boarding Pass',
		);

		await step('renders the route', async () => {
			const [from, to] = root.querySelectorAll('abbr');
			await expect(from).toHaveTextContent('DUS');
			await expect(from).toHaveAttribute(
				'title',
				'Düsseldorf International',
			);
			await expect(to).toHaveTextContent('MUC');
			await expect(to).toHaveAttribute('title', 'Flughafen München');
			await expect(
				root.querySelector('svg[role="img"]'),
			).toHaveAccessibleName('nach');
		});

		await step('renders the flight data', async () => {
			await expect(root.querySelector('.passenger')).toHaveTextContent(
				'Passagier Marc Görtz',
			);
			await expect(
				root.querySelector('.flight-number'),
			).toHaveTextContent('Flug LH 2015');
			await expect(root.querySelector('time')).toHaveAttribute(
				'datetime',
				'2026-11-28',
			);
			await expect(root.querySelector('time')).toHaveTextContent(
				'28. Nov. 2026',
			);
		});
	},
};

export const AirlineBoardingPassStory: Story = {
	name: 'Boarding pass, in airline colours',
	args: {background: '#ffad00', color: '#00224a'},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-boarding-pass');
		const flight = shadow(element).querySelector('.flight')!;
		await expect(getComputedStyle(flight).backgroundColor).toBe(
			'rgb(255, 173, 0)',
		);
		await expect(getComputedStyle(element).color).toBe('rgb(0, 34, 74)');
	},
};

export const MinimalBoardingPassStory: Story = {
	name: 'Boarding pass, without optional data',
	tags: ['test-only'],
	args: {
		from: 'DUS',
		fromName: undefined,
		to: undefined,
		toName: undefined,
		flight: undefined,
		date: 'kein Datum',
	},
	async play({canvasElement}) {
		const element = await getElement(canvasElement, 'mg-boarding-pass');
		const root = shadow(element);
		const airports = root.querySelectorAll('abbr');
		await expect(airports).toHaveLength(1);
		await expect(airports[0]).not.toHaveAttribute('title');
		await expect(root.querySelector('.flight-number')).toBeNull();
		await expect(root.querySelector('time')).toBeNull();
		await expect(root.querySelector('.passenger')).toHaveTextContent(
			'Marc Görtz',
		);
	},
};

export default meta;
