import express from "express";
import { connectDB } from "./models/db.js";
import userRoutes from "./routes/user.route.js"

const app = express();
const PORT = process.env.SRV_PORT;

app.use(express.json());
app.use("/", userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
