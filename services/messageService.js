async function saveMessage(db, room, username, msg) {
    const result = await db.query(
        `INSERT INTO messages (room, username, message)
         VALUES ($1, $2, $3)
         RETURNING id, room, username, message, created_at`,
        [room, username, msg]
    );

    return result.rows[0];
}

async function getRoomHistory(db, room) {
    const result = await db.query(
        `SELECT room, username, message, created_at
         FROM messages
         WHERE room = $1
         ORDER BY id DESC
         LIMIT 50`,
        [room]
    );

    return result.rows.reverse().map((row) => ({
        room: row.room,
        username: row.username,
        msg: row.message,
        createdAt: row.created_at
    }));
}

module.exports = {
    saveMessage,
    getRoomHistory
};