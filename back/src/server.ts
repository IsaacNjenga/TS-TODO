import dotenv from "dotenv";
import app from "./app";
import Connection from "./config/db";

dotenv.config();

const PORT = process.env.PORT || 5000;

Connection();

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
});
