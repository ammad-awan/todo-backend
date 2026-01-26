import express from "express";
import router from "./router.js";
import cors from "cors";
import { db } from "./db.js";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));
app.use("/", router);

db.then(() => {
  app.listen(process.env.PORT, console.log("Server is running on port 5000"));
});
