import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
    {
        vendorId: { type: String, required: true },
        invoiceId: { type: String, required: true },
        amount: { type: Number, required: true },
        timestamp: { type: Date, required: true },
        createdBy: { type: String, required: true },
        paymentMethod: { type: String, required: true },
        companyCode: { type: String, default: "IN01" },
        status: { type: String, default: "NEW" }
    },
    { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);
