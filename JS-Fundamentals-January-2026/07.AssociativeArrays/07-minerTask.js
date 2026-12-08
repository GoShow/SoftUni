function printMinerResources(input) {
    let resources = new Map();

    for (let i = 0; i < input.length; i += 2) {
        let resource = input[i];
        let quantity = Number(input[i + 1]);

        if (!resources.has(resource)) {
            resources.set(resource, 0);
        }

        resources.set(resource, resources.get(resource) + quantity);
    }

    for (let [resource, quantity] of resources) {
        console.log(`${resource} -> ${quantity}`);
    }
}
