import express = require("express");
import router from "./routes";
const cors = require("cors");

const server = express();
server.use(express.json());
server.use(cors({ origin: "http://localhost:3000" }));
server.use(router);

export default server;
