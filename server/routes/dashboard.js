import express from 'express';
import Transaction from '../models/Transaction.js';
import RiskResult from '../models/RiskResult.js';

const router = express.Router();

router.get("/summary", async (req, res) => {
    try {
        const totalTransactions = await Transaction.countDocuments();
        const scoredTransactions = await Transaction.countDocuments({ status: "SCORED" });

        const results = await RiskResult.aggregate([
            {
                $lookup: {
                    from: "transactions",
                    localField: "transactionId",
                    foreignField: "_id",
                    as: "tx"
                }
            },
            { $unwind: "$tx" },
            {
                $group: {
                    _id: "$decision",
                    count: { $sum: 1 }
                }
            }
        ]);

        const counts = {
            ALLOW: 0,
            REVIEW: 0,
            HOLD: 0
        };

        results.forEach(r => {
            if (counts.hasOwnProperty(r._id)) {
                counts[r._id] = r.count;
            }
        });

        res.json({
            totalTransactions,
            scoredTransactions,
            allowCount: counts.ALLOW,
            reviewCount: counts.REVIEW,
            holdCount: counts.HOLD
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
