import express from "express";
import cookieParser from "cookie-parser";
import router from "./src/routes/schoolroutes.js";
import authrouter from "./src/routes/authroutes.js";
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authrouter);

app.use("/api", router);
export default app;
