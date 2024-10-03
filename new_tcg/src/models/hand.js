export default class Hand {
    constructor(config) {
        this.cards = config.cards || [];
        this.limit = config.limit || 7;
    }

    addCard(card) {

        if (this.cards.length < this.limit) {
            this.cards.push(card);  
            return true;            
        }
        return false;       
    }

    removeCard(position) {
        if (position >= 0 && position < this.cards.length) {
            return this.cards.splice(position, 1)[0]; 
        }
        return false;  
    }

    getAllCards() {
        return this.cards;  
    }

    getCardsCount() {
        return this.cards.length;  
    }
}
