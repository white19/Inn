const {
    saveMessage,
    getRoomHistory
} = require("../services/messageService");

function setupChatSocket(io, db, dialogues, logger) {
    // 處理聊天室連接
    io.on("connection", (socket) => {

        socket.on("login", async (username) => {
            try {
                socket.username = username;
                socket.room = "大廳";
                socket.join(socket.room);
                logger(`${username} 大俠進入了客棧`);

                const history = await getRoomHistory(db, socket.room);
                socket.emit("chat history", history);

                io.to(socket.room).emit("chat message", {
                    username: "掌櫃",
                    msg: dialogues.userEnter(username)
                });
            } catch (err) {
                logger(`登入處理失敗: ${err}`);
                console.error("登入處理失敗", err);
            }
        });
        // 切換房間
        socket.on("join room", async (roomName) => {
            try {
                socket.leave(socket.room);

                socket.room = roomName;
                socket.join(socket.room);

                const history = await getRoomHistory(db, socket.room);
                socket.emit("chat history", history);

                io.to(socket.room).emit("chat message", {
                    username: "掌櫃",
                    msg: dialogues.userJoinRoom(socket.username, socket.room)
                });

            } catch (err) {
                logger(`切換房間失敗: ${err.message}`);
                console.error("切換房間失敗", err);
            }
        });
        // 接收聊天訊息
        socket.on("chat message", async (msg) => {
            try {
                const savedMessage = await saveMessage(
                    db,
                    socket.room,
                    socket.username,
                    msg
                );

                io.to(socket.room).emit("chat message", {
                    username: savedMessage.username,
                    msg: savedMessage.message,
                    createdAt: savedMessage.created_at
                });
            } catch (err) {
                logger(`訊息寫入 DB 失敗: ${err.message}`);
                socket.emit("chat message", {
                    username: "系統",
                    msg: "訊息儲存失敗，請稍後再試"
                });
            }
        });
        // 處理離開聊天室
        socket.on("logout", () => {
            const username = socket.username;
            const room = socket.room;

            socket.leave(room);

            socket.username = null;
            socket.room = null;
            socket.isLogout = true;

            logger(`${username} 結完帳，離開了客棧`);

            if (username && room) {
                io.to(room).emit("chat message", {
                    username: "掌櫃",
                    msg: dialogues.userLogout(username)
                });
            }
        });
        // 處理斷線
        socket.on("disconnect", () => {

            if (!socket.isLogout) {
                logger(`${socket.username} 沒付錢就跳窗跑了！`);
                io.emit("chat message", {
                    username: "掌櫃",
                    msg: dialogues.userDisconnect(socket.username)
                });
            }
        });
    });
}

module.exports = setupChatSocket;