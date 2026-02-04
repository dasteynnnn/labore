const { Pool } = require('pg')

const pool = new Pool({
    host: process.env.POSTGRE_HOST,
    user: process.env.POSTGRE_USER,
    port: process.env.POSTGRE_PORT,
    password: process.env.POSTGRE_PASSWORD,
    database: process.env.POSTGRE_DATABASE,
    ssl: {
        rejectUnauthorized: false // REQUIRED for AWS RDS
    }
})
async function connect() {
    try {
        const client = await pool.connect()
        client.release()
    } catch (err) {
        console.error("Failed to connect to PostgreSQL:", err)
        throw err
    }
}

// Catch runtime connection errors
pool.on("error", (err) => {
    console.error("PostgreSQL connection lost:", err)
})

module.exports = {
    connection: pool,
    connect
}

