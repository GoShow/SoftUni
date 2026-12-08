function printTravelTime(input) {
    let countries = new Map();

    for (let row of input) {
        let [country, town, price] = row.split(' > ');
        let cost = Number(price);

        if (!countries.has(country)) {
            countries.set(country, new Map());
        }

        let towns = countries.get(country);

        if (!towns.has(town) || towns.get(town) > cost) {
            towns.set(town, cost);
        }
    }

    let sortedCountries = Array.from(countries)
        .sort((a, b) => a[0].localeCompare(b[0]));

    for (let [country, towns] of sortedCountries) {
        let sortedTowns = Array.from(towns)
            .sort((a, b) => a[1] - b[1]);

        let result = [];

        for (let [town, cost] of sortedTowns) {
            result.push(`${town} -> ${cost}`);
        }

        console.log(`${country} -> ${result.join(' ')}`);
    }
}
