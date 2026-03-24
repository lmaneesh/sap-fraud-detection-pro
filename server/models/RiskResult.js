import mongoose from 'mongoose';

const riskResultSchema = new mongoose.Schema(
    {
        transactionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Transaction', required: true },
        ruleScore: { type: Number, required: true },
        decision: { type: String, enum: ['ALLOW', 'REVIEW', 'HOLD'], required: true },
        reasons: [{ type: String }]
    },
    { timestamps: true }
);

export default mongoose.model("RiskResult", riskResultSchema);
