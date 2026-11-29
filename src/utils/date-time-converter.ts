/**
 * Converts date attributes into values `date-fns` can format.
 * @author Marc Görtz <https://marcgoertz.de/>
 */

import type {ComplexAttributeConverter} from 'lit';

export type DateValue = Date | number | undefined;

/**
 * Accepts a timestamp (`datetime="924379878000"`) or any string `Date`
 * understands (`datetime="1999-04-17T22:11:18"`).
 */
export const dateTimeConverter: ComplexAttributeConverter<DateValue> = {
	fromAttribute(value) {
		if (value === null || value === '') {
			return undefined;
		}

		return /^-?\d+$/v.test(value) ? Number(value) : new Date(value);
	},
};
