import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import transactionsRoute from './routes/transactions.js';
import scoringRoute from './routes/scoring.js';
import dashboardRoute from './routes/dashboard.js';
import alertsRoute from './routes/alerts.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("✅ SAP Fraud API Running"));
app.use("/api/transactions", transactionsRoute);
app.use("/api/score", scoringRoute);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/alerts", alertsRoute);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected");
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () =>
            console.log(`✅ Server running on http://localhost:${PORT}`)
        );
    })
    .catch((err) => console.log("❌ DB Error:", err.message));
