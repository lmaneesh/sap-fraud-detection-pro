import express from 'express';
import Transaction from '../models/Transaction.js';
import RiskResult from '../models/RiskResult.js';

const router = express.Router();

// POST: add a transaction
router.post("/", async (req, res) => {
    try {
        const tx = await Transaction.create(req.body);
        res.status(201).json(tx);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET: list all transactions with merged risk results
router.get("/with-risk", async (req, res) => {
    try {
        const txs = await Transaction.find().sort({ createdAt: -1 }).lean();

        // Fetch all risk results
        const riskResults = await RiskResult.find().lean();

        // Map risk results to transactions
        const merged = txs.map(tx => {
            const risk = riskResults.find(r => r.transactionId.toString() === tx._id.toString());
            return {
                ...tx,
                ruleScore: risk ? risk.ruleScore : null,
                decision: risk ? risk.decision : "NEW",
                reasons: risk ? risk.reasons : []
            };
        });

        res.json(merged);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
