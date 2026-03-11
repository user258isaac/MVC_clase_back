import pg from "pg";

const { Pool } = pg

export const DBConnection = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

export const connectDB = async () => {
    try {
        await DBConnection.connect();
        console.log("Database connected");
    } catch (error) {
        console.log(error);
    }
}