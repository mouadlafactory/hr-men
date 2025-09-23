import express from "express";

import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import { connectDB } from "./config/connect-db.js";
import User from "./models/users.js";
import usersRoutes from "./routes/users.routes.js";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

connectDB();

// Serve static files
app.use(express.static(join(__dirname, 'public')));

// Serve static HTML files
app.use(express.static(join(__dirname, 'views')));


app.use("/users", usersRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
