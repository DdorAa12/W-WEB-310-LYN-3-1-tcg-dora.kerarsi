import Hand from '../src/models/hand';

describe('Hand', function () {
  
    it('should initialize the hand with given cards and limit', function () {
        const config = { cards: ['A', 'B', 'C'], limit: 5 };
        const hand = new Hand(config);
        expect(hand.cards).toEqual(['A', 'B', 'C']);
        expect(hand.limit).toBe(5);
    });

    it('should set default limit to 7 if not provided', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const hand = new Hand(config);
        expect(hand.limit).toBe(7);
    });

    // Test de addCard
    it('should add a card to the hand if limit is not reached', function () {
        const config = { cards: ['A', 'B'], limit: 3 };
        const hand = new Hand(config);
        const added = hand.addCard('C');
        expect(added).toBe(true);
        expect(hand.cards).toEqual(['A', 'B', 'C']);
    });

    it('should not add a card if limit is reached', function () {
        const config = { cards: ['A', 'B', 'C'], limit: 3 };
        const hand = new Hand(config);
        const added = hand.addCard('D');
        expect(added).toBe(false);
        expect(hand.cards).toEqual(['A', 'B', 'C']);
    });

    // Test de removeCard
    it('should remove a card at a given position', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const hand = new Hand(config);
        const removedCard = hand.removeCard(1);
        expect(removedCard).toBe('B');
        expect(hand.cards).toEqual(['A', 'C']);
    });

    it('should return false if trying to remove a card from an invalid position', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const hand = new Hand(config);
        const removedCard = hand.removeCard(5);  // Position invalide
        expect(removedCard).toBe(false);
        expect(hand.cards).toEqual(['A', 'B', 'C']);
    });

    // Test de getAllCards
    it('should return all cards in the hand', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const hand = new Hand(config);
        expect(hand.getAllCards()).toEqual(['A', 'B', 'C']);
    });

    // Test de getCardsCount
    it('should return the correct number of cards in the hand', function () {
        const config = { cards: ['A', 'B', 'C'] };
        const hand = new Hand(config);
        expect(hand.getCardsCount()).toBe(3);
        hand.addCard('D');
        expect(hand.getCardsCount()).toBe(4);
    });

});
