function printCardGame(input) {
    let playersCards = new Map();
    let powers = { 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13, A: 14 };
    let types = { S: 4, H: 3, D: 2, C: 1 };

    for (let row of input) {
        let [name, cards] = row.split(': ');

        if (!playersCards.has(name)) {
            playersCards.set(name, new Set());
        }

        for (let card of cards.split(', ')) {
            let playerCards = playersCards.get(name);
            playerCards.add(card);
        }
    }

    for (let [player, cards] of playersCards) {
        let total = 0;

        for (let card of cards) {
            let type = card.slice(-1);
            let power = card.slice(0, -1);

            let powerValue = powers[power];
            let typeValue = types[type];

            total += powerValue * typeValue;
        }

        console.log(`${player}: ${total}`);
    }
}
