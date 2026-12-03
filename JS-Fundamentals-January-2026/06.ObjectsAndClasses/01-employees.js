function printEmployees(input) {
    let employees = [];

    for (let name of input) {
        let employee = {
            name: name,
            personalNumber: name.length
        };

        employees.push(employee);
    }

    for (let employee of employees) {
        console.log(`Name: ${employee.name} -- Personal Number: ${employee.personalNumber}`);
    }
}