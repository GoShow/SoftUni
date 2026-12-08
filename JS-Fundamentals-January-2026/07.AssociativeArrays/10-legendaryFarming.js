function printLegendaryFarming(input) {
    let materials = new Map([['shards', 0], ['fragments', 0], ['motes', 0]]);
    let legendaryItems = { shards: 'Shadowmourne', fragments: 'Valanyr', motes: 'Dragonwrath' };
    let junk = new Map();

    let parts = input.toLowerCase().trim().split(/\s+/);

    for (let i = 0; i < parts.length; i += 2) {
        let quantity = Number(parts[i]);
        let material = parts[i + 1];

        if (materials.has(material)) {
            materials.set(material, materials.get(material) + quantity);

            if (materials.get(material) >= 250) {
                materials.set(material, materials.get(material) - 250);
                console.log(`${legendaryItems[material]} obtained!`);
                break;
            }

        } else {
            junk.set(material, (junk.get(material) || 0) + quantity);
        }
    }

    let sortedMaterials = Array.from(materials)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    let sortedJunk = Array.from(junk)
        .sort((a, b) => a[0].localeCompare(b[0]));

    for (let [material, quantity] of sortedMaterials) {
        console.log(`${material}: ${quantity}`);
    }

    for (let [material, quantity] of sortedJunk) {
        console.log(`${material}: ${quantity}`);
    }
}
