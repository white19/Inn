function userEnter(username) {
    return `${username}大俠蒞臨，真是蓬蓽生輝！小二快把位子準備好！`;
}

function userLogout(username) {
    return `${username}大俠結帳離開客棧，歡迎下次光臨小店！`;
}

function userDisconnect(username) {
    return `${username}大俠沒付錢就跳窗跑了！店小二快追啊！`;
}

function userJoinRoom(username, room) {
    return `${username}大俠踏入了「${room}」，諸位快來打聲招呼吧！`;
}

module.exports = {
    userEnter,
    userLogout,
    userDisconnect,
    userJoinRoom
};