const socket = io();
const loginArea = document.getElementById("loginArea");
const chatArea = document.getElementById("chatArea");
const loginButton = document.getElementById("loginButton");
const inputUsername = document.getElementById("username");
const welcomeText = document.getElementById("welcomeText");
const input = document.getElementById("messageInput");
const button = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const roomSelect = document.getElementById("roomSelect");
const logoutButton = document.getElementById("logoutButton");



// 將訊息顯示在畫面上的函式
function appendMessage(data) {
    const time = data.createdAt
        ? new Date(data.createdAt).toLocaleTimeString()
        : "";

    const li = document.createElement("li");

    li.textContent = time
        ? `【${data.username}】 ${data.msg} (${time})`
        : `【${data.username}】 ${data.msg}`;

    messages.appendChild(li);
}
// 送出訊息的函式
function sendMessage() {

    const msg = input.value;
    if (!msg.trim()) {
        return;
    }
    console.log("send message:", msg);
    socket.emit("chat message", msg);

    input.value = "";

}
// 登入的函式
function login(username) {
    socket.emit("login", username);

    loginArea.style.display = "none";
    chatArea.style.display = "block";

    welcomeText.textContent = `歡迎 ${username}大俠蒞臨客棧`;
}


function logout() {
    socket.emit("logout");

    localStorage.removeItem("username");

    loginArea.style.display = "block";
    chatArea.style.display = "none";

    messages.innerHTML = "";
    input.value = "";
}

// 接收聊天歷史紀錄
socket.on("chat history", (history) => {
    messages.innerHTML = "";

    history.forEach((data) => {
        appendMessage(data);
    });
});
// 接收新訊息
socket.on("chat message", (data) => {
    appendMessage(data);
});
// 進入客棧
loginButton.addEventListener(
    "click",
    () => {

        let username = inputUsername.value.trim();

        if (!username) {
            username = "黑衣人";
        }

        localStorage.setItem("username", username);
        login(username);

    }
);

// 離開客棧
logoutButton.addEventListener("click", () => {
    logout();
});

// 送出訊息
button.addEventListener("click", () => {
    sendMessage();
});
// 按下 Enter 鍵送出訊息
input.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter" && !event.repeat) {
            event.preventDefault();
            sendMessage();
        }

    }
);
// 換房事件
roomSelect.addEventListener(
    "change",
    () => {
        socket.emit(
            "join room",
            roomSelect.value
        );

    }
);
// 嘗試從 localStorage 讀取之前登入的使用者名稱，若有則自動登入
const savedUsername = localStorage.getItem("username");

if (savedUsername) {
    login(savedUsername);
}