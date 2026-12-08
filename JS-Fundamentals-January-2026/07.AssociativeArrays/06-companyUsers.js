function printCompanyEmployees(input) {
    let companiesEmployees = new Map();

    for (let row of input) {
        let [company, id] = row.split(' -> ');

        if (!companiesEmployees.has(company)) {
            companiesEmployees.set(company, new Set());
        }

        let companyEmployees = companiesEmployees.get(company);

        companyEmployees.add(id);
    }

    let sorted = Array.from(companiesEmployees)
        .sort((a, b) => a[0].localeCompare(b[0]));

    for (let [company, employees] of sorted) {
        console.log(company);

        for (let id of employees) {
            console.log(`-- ${id}`);
        }
    }
}
