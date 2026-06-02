const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

function writeLog(message) {
    const time = new Date().toISOString();
    const line = `[${time}] ${message}\n`;

    fs.appendFile(
        path.join(logDir, "server.log"),
        line,
        (err) => {
            if (err) console.error("寫入 log 失敗", err);
        }
    );
}

module.exports = writeLog;