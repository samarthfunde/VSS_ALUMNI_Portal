
// import dotenv from "dotenv";  
// import mysql from "mysql2";

// dotenv.config();


// const con = mysql.createConnection({
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     // port: process.env.DB_PORT 
// })
// // "port: process.env.PORT" remove this line to run offline on xampp

// con.connect((err) => {
//     if (err) {
//         console.log("Connection Error", err)
//     } else {
//         console.log("connected")
//     }
// })


// export default con;
import dotenv from "dotenv";
import mysql from "mysql2";

dotenv.config(); // Make sure .env is at root level

const con = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "main_db",
    port: process.env.DB_PORT || 3306,
});

con.connect((err) => {
    if (err) {
        console.error("❌ MySQL Connection Error:", err.message);
    } else {
        console.log("✅ MySQL Connected!");
    }
});

export default con;
