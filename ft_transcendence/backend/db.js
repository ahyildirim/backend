const sqlite3 = require('sqlite3').verbose()
const path = require('path')


const dbPath = path.resolve(__dirname, './data/transcendence.db')

const db = new sqlite3.Database(dbPath, (err) => {
    if(err){
        console.error('Veritabanı bağlantı hatası: ', err.message)
    }
    else{
        console.log('SQLite veritabanına bağlanıldı.')
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alias TEXT UNIQUE,
            password TEXT,
            wins INTEGER DEFAULT 0,
            losses INTEGER DEFAULT 0
            )`)
    }
})

module.exports = db