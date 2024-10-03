import Deck from '../src/models/deck';

describe('Deck', function () {

    it('should initialize the deck with given cards', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const deck = new Deck(config);
        expect(deck.cards).toEqual(['A', 'B', 'C']);
    });

    it('should shuffle the deck', function () {
        const config = { cards: [1, 2, 3, 4, 5] };
        const deck = new Deck(config);
        const originalDeck = [...deck.cards];
        const shuffled = deck.shuffle();
        expect(shuffled).toBe(true);
        expect(deck.cards).not.toEqual(originalDeck);
    });

    it('should return false if trying to shuffle an empty deck', function () {
        const deck = new Deck({ cards: [] });
        const shuffled = deck.shuffle();
        expect(shuffled).toBe(false);
    });

    it('should insert a card at a given position', function () {
        const deck = new Deck({ cards: ['A', 'B', 'C'] });
        deck.insertAt('X', 1);
        expect(deck.cards).toEqual(['A', 'X', 'B', 'C']);
    });

    it('should insert a card at the end if position is not provided', function () {
        const deck = new Deck({ cards: ['A', 'B', 'C'] });
        deck.insertAt('X');
        expect(deck.cards).toEqual(['A', 'B', 'C', 'X']);
    });

    it('should draw the first card from the deck', function () {
        const deck = new Deck({ cards: ['A', 'B', 'C'] });
        const drawnCard = deck.draw();
        expect(drawnCard).toEqual('A');
        expect(deck.cards).toEqual(['B', 'C']);
    });

    it('should return false when trying to draw from an empty deck', function () {
        const deck = new Deck({ cards: [] });
        const drawnCard = deck.draw();
        expect(drawnCard).toBe(false);
    });

    it('should return the correct number of cards in the deck', function () {
        const deck = new Deck({ cards: ['A', 'B', 'C'] });
        expect(deck.getCardsCount()).toEqual(3);
        deck.draw();
        expect(deck.getCardsCount()).toEqual(2);
    });

});
