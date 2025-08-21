const { readDb, writeDb } = require("./db_functions");

// const dataObj = {
//     name: 'infinity',
//     favorite_numbers: [0,8]
// }

// writeDb(dataObj)

// console.log(readDb())

const saved_data = readDb()

saved_data['number_of_bananas'] = 4

writeDb(saved_data)