import express from "express";
import mainRouters from "./routes/mainRouters";
import {dbConn} from "./config/dbConfig";
import { testConnection } from "./config/pgPool";
import cors from "cors";

const PORT = 8000;

const app = express();
app.use(cors({
  origin: 'http://localhost:3000'
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("health check");
});

app.use("/api", mainRouters);

dbConn().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
});