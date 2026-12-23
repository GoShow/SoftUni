function netherRealms(input) {
    const names = input.split(',');

    for (let i = 0; i < names.length; i++) {
        names[i] = names[i].trim();
    }

    names.sort((a, b) => a.localeCompare(b));

    for (const name of names) {
        let health = 0;
        let damage = 0;

        const healthSymbols = name.match(/[^0-9+\-*\/.]/g) || [];

        for (const symbol of healthSymbols) {
            health += symbol.charCodeAt(0);
        }

        const numbers = name.match(/[+-]?[0-9]+(\.[0-9]+)?/g) || [];

        for (const number of numbers) {
            damage += Number(number);
        }

        for (const symbol of name) {
            if (symbol === '*') {
                damage *= 2;
            } else if (symbol === '/') {
                damage /= 2;
            }
        }

        console.log(name + ' - ' + health + ' health, ' + damage.toFixed(2) + ' damage');
    }
}