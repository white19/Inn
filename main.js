require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const db = require("./db");
const setupChatSocket = require("./socket/chatSocket");
const dialogues = require("./dialogues");
const logger = require("./services/log");


const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;


app.use(express.static("public"));

async function startServer() {
    try {
        await db.connect();

        logger("PostgreSQL 連線成功 🐶");

        setupChatSocket(io, db, dialogues, logger);

        server.listen(PORT, () => {
            logger(`Server running on port ${PORT}...`);
        });
    } catch (err) {
        console.error("啟動失敗", err);
        logger(`啟動失敗: ${err.message}`);
        process.exit(1);
    }
}

startServer();