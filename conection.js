import mysql from 'mysql2/promise'

const conection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'lucas008',
  database: 'PrimeiroTrauma'
})

export { conection }