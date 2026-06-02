const { Client } = require("pg");

const client = new Client({
    host: "host.docker.internal",
    port: 5432,
    database: "chatdb",
    user: "postgres",
    password: "123456",
});
// You should set the environment variables for the database connection in a real application
module.exports = client;