function printParkingLot(input) {
    let parkingLot = new Set();

    for (let row of input) {
        let [direction, carNumber] = row.split(', ');
        if (direction === 'IN') {
            parkingLot.add(carNumber);
        } else {
            parkingLot.delete(carNumber);
        }
    }

    if (parkingLot.size === 0) {
        console.log('Parking Lot is Empty');
    } else {
        let sortedCarNumbers = Array.from(parkingLot).sort();

        for (let carNumber of sortedCarNumbers) {
            console.log(carNumber);
        }
    }
}