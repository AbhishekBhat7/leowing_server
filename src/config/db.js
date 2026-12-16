const { Pool } = require('pg');
require("dotenv").config();

// Supports either DATABASE_URL or discrete DB_* variables
const useSsl = process.env.DB_SSL === "true";

const pool = new Pool(
    process.env.DATABASE_URL
        ? {
            connectionString: process.env.DATABASE_URL,
            ssl: useSsl ? { rejectUnauthorized: false } : false,
        }
        : {
            host: process.env.DB_HOST || "localhost",
            port: parseInt(process.env.DB_PORT || "5432", 10),
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            ssl: useSsl ? { rejectUnauthorized: false } : false,
            max: 20,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 5000,
        }
);

pool.on("error", (err) => {
    console.error("Unexpected PostgreSQL pool error:", err.message);
});

const query = (text, params) => pool.query(text, params);

module.exports = { pool, query };


// const { Pool } = require("pg");
// require("dotenv").config();

// // Supports either DATABASE_URL or discrete DB_* variables
// const useSsl = process.env.DB_SSL === "true";

// const pool = new Pool(
//     process.env.DATABASE_URL
//         ? {
//             connectionString: process.env.DATABASE_URL,
//             ssl: useSsl ? { rejectUnauthorized: false } : false,
//         }
//         : {
//             host: process.env.DB_HOST || "localhost",
//             port: parseInt(process.env.DB_PORT || "5432", 10),
//             user: process.env.DB_USER,
//             password: process.env.DB_PASSWORD,
//             database: process.env.DB_NAME,
//             ssl: useSsl ? { rejectUnauthorized: false } : false,
//             max: 20,
//             idleTimeoutMillis: 30000,
//             connectionTimeoutMillis: 5000,
//         }
// );

// pool.on("error", (err) => {
//     console.error("Unexpected PostgreSQL pool error:", err.message);
// });

// /**
//  * Run queries inside ONE transaction on ONE client.
//  * (BEGIN/COMMIT on the pool itself can land on different connections.)
//  */
// const withTransaction = async (callback) => {
//     const client = await pool.connect();
//     try {
//         await client.query("BEGIN");
//         const result = await callback(client);
//         await client.query("COMMIT");
//         return result;
//     } catch (err) {
//         await client.query("ROLLBACK");
//         throw err;
//     } finally {
//         client.release();
//     }
// };

// module.exports = pool;
// module.exports.withTransaction = withTransaction;
