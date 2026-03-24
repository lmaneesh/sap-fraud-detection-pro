import express from 'express';
import Transaction from '../models/Transaction.js';
import RiskResult from '../models/RiskResult.js';

const router = express.Router();

router.post("/:transactionId", async (req, res) => {
    try {
        const { transactionId } = req.params;

        // 1. Fetch transaction
        const tx = await Transaction.findById(transactionId);
        if (!tx) return res.status(404).json({ message: "Transaction not found" });

        let score = 0;
        let reasons = [];

        // Rule 1: Large Payment (3x vendor average)
        const stats = await Transaction.aggregate([
            { $match: { vendorId: tx.vendorId } },
            { $group: { _id: null, avgAmount: { $avg: "$amount" } } }
        ]);
        const avg = stats.length > 0 ? stats[0].avgAmount : 0;
        if (tx.amount > 3 * avg) {
            score += 30;
            reasons.push("Large Payment (3x Vendor Average)");
        }

        // Rule 2: Night Transaction (00:00 - 05:00)
        const hour = new Date(tx.timestamp).getHours();
        if (hour >= 0 && hour < 5) {
            score += 15;
            reasons.push("Night Transaction (00:00 - 05:00)");
        }

        // Rule 3: Duplicate Invoice
        const duplicates = await Transaction.countDocuments({ invoiceId: tx.invoiceId });
        if (duplicates > 1) {
            score += 40;
            reasons.push("Duplicate Invoice ID Found");
        }

        // Rule 4: High Velocity (5+ tx in 10 mins for same user)
        const tenMinsAgo = new Date(new Date(tx.timestamp).getTime() - 10 * 60000);
        const velocity = await Transaction.countDocuments({
            createdBy: tx.createdBy,
            timestamp: { $gte: tenMinsAgo, $lte: tx.timestamp }
        });
        if (velocity >= 5) {
            score += 20;
            reasons.push("High Velocity (5+ Transactions in 10 Mins)");
        }

        // Cap score at 100
        score = Math.min(score, 100);

        // Decision logic
        let decision = "ALLOW";
        if (score >= 70) decision = "HOLD";
        else if (score >= 40) decision = "REVIEW";

        // Save or update result
        const result = await RiskResult.findOneAndUpdate(
            { transactionId },
            {
                transactionId,
                ruleScore: score,
                decision,
                reasons
            },
            { upsert: true, new: true }
        );

        // Update transaction status
        await Transaction.findByIdAndUpdate(transactionId, { status: "SCORED" });

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
