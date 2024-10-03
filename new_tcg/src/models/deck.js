export default class Deck {
    constructor(config) {
        this.cards = config.cards || {};
    }

    shuffle() {
        if (this.cards.length === 0) return false;
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
        return true;
    }

    insertAt(card, position = this.cards.length) {
        if (position < 0 || position > this.cards.length) {
            return false;
        }

        this.cards.splice(position, 0, card);
        return true;
    }

    draw() {
        if (this.cards.length === 0) return false;
        return this.cards.shift();
    }

    getCardsCount() {
        return this.cards.length;
    }
}

