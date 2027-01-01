import { describe, it, expect } from 'vitest';
import Card from '../src/Card/Card.js';

const baseCard = {
	suit: 'suit',
	rank: 'rank',
	value: 1
};

describe('card creation', () => {
	it('should create a blank card', () => {
		const card = new Card();
		expect(card.suit).toBeUndefined();
		expect(card.rank).toBeUndefined();
		expect(card.value).toBeUndefined();
	});
	it('should create the card specified', () => {
		const card = new Card(baseCard);
		expect(card.suit).toBe(baseCard.suit);
		expect(card.rank).toBe(baseCard.rank);
		expect(card.value).toBe(baseCard.value);
	});
	it('should NOT be able to change the suit', () => {
		const card = new Card(baseCard);
		expect(() => {
			card.suit = 'newsuit';
		}).toThrow(TypeError);
	});
	it('should NOT be able to change the rank', () => {
		const card = new Card(baseCard);
		expect(() => {
			card.rank = 'newrank';
		}).toThrow(TypeError);
	});
	it('should be able to change the value', () => {
		const card = new Card(baseCard);
		card.value = 2;
		expect(card.value).toBe(2);
	});
	it('should create a card with partial options', () => {
		const card = new Card({ rank: 'Joker' });
		expect(card.suit).toBeUndefined();
		expect(card.rank).toBe('Joker');
		expect(card.value).toBeUndefined();
	});
	it('should preserve falsy values for suit, rank, and value', () => {
		const zeroCard = new Card({ suit: '', rank: '', value: 0 });
		expect(zeroCard.suit).toBe('');
		expect(zeroCard.rank).toBe('');
		expect(zeroCard.value).toBe(0);

		const falseCard = new Card({ suit: 's', rank: 'r', value: false });
		expect(falseCard.suit).toBe('s');
		expect(falseCard.rank).toBe('r');
		expect(falseCard.value).toBe(false);
	});
	it('should throw a TypeError when constructed with null', () => {
		expect(() => new Card(null)).toThrow(TypeError);
	});
});

describe('locating card', () => {
	it('should find the card given a matching card', () => {
		const card = new Card(baseCard);
		const newCard = { ...baseCard };
		expect(card.is(newCard)).toBe(true);
	});
	it('should NOT find the card when the suit is incorrect', () => {
		const card = new Card(baseCard);
		const newCard = { ...baseCard };
		newCard.suit = 'newsuit';
		expect(card.is(newCard)).toBe(false);
	});
	it('should NOT find the card when the rank is incorrect', () => {
		const card = new Card(baseCard);
		const newCard = { ...baseCard };
		newCard.rank = 'newrank';
		expect(card.is(newCard)).toBe(false);
	});
	it('should NOT find the card when the value is incorrect', () => {
		const card = new Card(baseCard);
		const newCard = { ...baseCard };
		newCard.value = 2;
		expect(card.is(newCard)).toBe(false);
	});
	it('should find the card given a correct suit', () => {
		const card = new Card(baseCard);
		expect(card.isSuit(baseCard.suit)).toBe(true);
	});
	it('should NOT find a card given an incorrect suit', () => {
		const card = new Card(baseCard);
		expect(card.isSuit('newsuit')).toBe(false);
	});
	it('should find the card given a correct rank', () => {
		const card = new Card(baseCard);
		expect(card.isRank(baseCard.rank)).toBe(true);
	});
	it('should NOT find the card given an incorrect rank', () => {
		const card = new Card(baseCard);
		expect(card.isRank('newrank')).toBe(false);
	});
	it('should find the card given a correct value', () => {
		const card = new Card(baseCard);
		expect(card.isValue(baseCard.value)).toBe(true);
	});
	it('should NOT find the card given an incorrect value', () => {
		const card = new Card(baseCard);
		expect(card.isValue(2)).toBe(false);
	});
	it('should not make any comparisons at all', () => {
		const card = new Card(baseCard);
		const newCard = new Card(baseCard);
		expect(card.compare(newCard)).toBeUndefined();
	});
	it('should find the card given a matching Card instance', () => {
		const card = new Card(baseCard);
		const otherCard = new Card(baseCard);
		expect(card.is(otherCard)).toBe(true);
	});
	it('should NOT find the card given a non-matching Card instance', () => {
		const card = new Card(baseCard);
		const otherCard = new Card({ ...baseCard, value: 99 });
		expect(card.is(otherCard)).toBe(false);
	});
	it('should throw a TypeError when calling is() with null or undefined', () => {
		const card = new Card(baseCard);
		expect(() => card.is(null)).toThrow(TypeError);
		expect(() => card.is(undefined)).toThrow(TypeError);
	});
	it('should match falsy values strictly in isSuit, isRank, and isValue', () => {
		const zeroCard = new Card({ suit: '', rank: '', value: 0 });
		expect(zeroCard.isSuit('')).toBe(true);
		expect(zeroCard.isSuit(false)).toBe(false);
		expect(zeroCard.isSuit(null)).toBe(false);
		expect(zeroCard.isSuit(undefined)).toBe(false);
		expect(zeroCard.isRank('')).toBe(true);
		expect(zeroCard.isRank(false)).toBe(false);
		expect(zeroCard.isRank(null)).toBe(false);
		expect(zeroCard.isRank(undefined)).toBe(false);
		expect(zeroCard.isValue(0)).toBe(true);
		expect(zeroCard.isValue(false)).toBe(false);
		expect(zeroCard.isValue('')).toBe(false);
		expect(zeroCard.isValue(null)).toBe(false);
		expect(zeroCard.isValue(undefined)).toBe(false);

		const falseCard = new Card({ suit: 's', rank: 'r', value: false });
		expect(falseCard.isValue(false)).toBe(true);
		expect(falseCard.isValue(0)).toBe(false);
		expect(falseCard.isValue('')).toBe(false);
		expect(falseCard.isValue(null)).toBe(false);
		expect(falseCard.isValue(undefined)).toBe(false);
	});
});

describe('output of card', () => {
	it('should output the correct card', () => {
		const card = new Card(baseCard);
		expect(card.toString()).toBe(`${baseCard.rank}${baseCard.suit}`);
	});
	it('should output stringified undefined when rank and suit are missing', () => {
		const card = new Card();
		expect(card.toString()).toBe('undefinedundefined');
	});
	it('should output stringified undefined when only rank is set', () => {
		const card = new Card({ rank: 'Joker' });
		expect(card.toString()).toBe('Jokerundefined');
	});
	it('should return a plain object with suit, rank, and value from toJSON()', () => {
		const card = new Card(baseCard);
		expect(card.toJSON()).toEqual(baseCard);
	});
	it('should serialize properly with JSON.stringify()', () => {
		const card = new Card(baseCard);
		expect(JSON.stringify(card)).toBe(JSON.stringify(baseCard));
	});
	it('should return undefined fields from toJSON() for a blank card', () => {
		const card = new Card();
		expect(card.toJSON()).toEqual({ suit: undefined, rank: undefined, value: undefined });
		expect(JSON.stringify(card)).toBe('{}');
	});
	it('should deep-clone object and array values in toJSON()', () => {
		const value = { points: 11, alt: [1, 11] };
		const card = new Card({ suit: 'hearts', rank: 'A', value });
		const json = card.toJSON();
		expect(json.value).toEqual(value);
		expect(json.value).not.toBe(card.value);
		json.value.points = 1;
		json.value.alt.push(21);
		expect(card.value).toEqual({ points: 11, alt: [1, 11] });
	});
});

describe('cloning the card', () => {
	it('should clone the card', () => {
		const card = new Card(baseCard);
		const newCard = card.clone();
		expect(newCard).not.toBe(card);
		expect(newCard).toBeInstanceOf(Card);
		expect(newCard.suit).toBe(card.suit);
		expect(newCard.rank).toBe(card.rank);
		expect(newCard.value).toBe(card.value);
	});
	it('should not affect the original card when mutating a cloned card value', () => {
		const card = new Card(baseCard);
		const cloned = card.clone();
		cloned.value = 99;
		expect(cloned.value).toBe(99);
		expect(card.value).toBe(baseCard.value);
	});
	it('should deep-clone object and array values when cloning the card', () => {
		const value = { points: 11, alt: [1, 11] };
		const card = new Card({ suit: 'hearts', rank: 'A', value });
		const cloned = card.clone();
		expect(cloned.value).toEqual(value);
		expect(cloned.value).not.toBe(card.value);
		cloned.value.points = 1;
		cloned.value.alt.push(21);
		expect(card.value).toEqual({ points: 11, alt: [1, 11] });
	});
	it('should preserve the subclass type when cloning an extended Card', () => {
		class CustomCard extends Card {
			label() {
				return `${this.rank} of ${this.suit}`;
			}
		}

		const original = new CustomCard(baseCard);
		const cloned = original.clone();
		expect(cloned).not.toBe(original);
		expect(cloned).toBeInstanceOf(CustomCard);
		expect(cloned).toBeInstanceOf(Card);
		expect(cloned.label()).toBe(`${baseCard.rank} of ${baseCard.suit}`);
		expect(cloned.suit).toBe(original.suit);
		expect(cloned.rank).toBe(original.rank);
		expect(cloned.value).toBe(original.value);
	});
});
