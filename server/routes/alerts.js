import express from 'express';
import RiskResult from '../models/RiskResult.js';
import Transaction from '../models/Transaction.js';

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        // Find high-risk results
        const alerts = await RiskResult.find({
            decision: { $in: ['REVIEW', 'HOLD'] }
        })
            .populate('transactionId')
            .sort({ createdAt: -1 });

        // Format for frontend
        const formattedAlerts = alerts
            .filter(alert => alert.transactionId) // Ensure transaction exists
            .map(alert => ({
                _id: alert.transactionId._id,
                vendorId: alert.transactionId.vendorId,
                invoiceId: alert.transactionId.invoiceId,
                amount: alert.transactionId.amount,
                timestamp: alert.transactionId.timestamp,
                createdBy: alert.transactionId.createdBy,
                paymentMethod: alert.transactionId.paymentMethod,
                status: alert.transactionId.status,
                ruleScore: alert.ruleScore,
                decision: alert.decision,
                reasons: alert.reasons
            }));

        res.json(formattedAlerts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
