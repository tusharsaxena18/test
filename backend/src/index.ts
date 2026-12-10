import express from "express";
import mainRouters from "./routes/mainRouters";
import {dbConn} from "./config/dbConfig";
import { testConnection } from "./config/pgPool";

const PORT = 3000;

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("health check");
});

app.use("/api", mainRouters);

testConnection().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
});