import { useState } from "react";
import axios from "axios";
import { PlusCircle, Send } from "lucide-react";

export default function AddTransaction({ refresh }) {
    const [form, setForm] = useState({
        vendorId: "",
        invoiceId: "",
        amount: "",
        createdBy: "",
        paymentMethod: "UPI"
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const newTx = {
                ...form,
                amount: Number(form.amount),
                timestamp: new Date(),
                companyCode: "IN01"
            };

            await axios.post("http://localhost:5000/api/transactions", newTx);
            alert("✅ Transaction Added Successfully!");

            // Clear form
            setForm({
                vendorId: "",
                invoiceId: "",
                amount: "",
                createdBy: "",
                paymentMethod: "UPI"
            });

            if (refresh) refresh();
        } catch (err) {
            alert("❌ Error adding transaction: " + err.message);
        }
    }

    return (
        <div className="add-transaction-container">
            <header className="page-header">
                <h1>Add New Transaction</h1>
                <p>Register a new vendor payment to the SAP FI Fraud Detection System.</p>
            </header>

            <div className="form-card">
                <form onSubmit={handleSubmit} className="sap-form">
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Vendor ID</label>
                            <input
                                name="vendorId"
                                value={form.vendorId}
                                placeholder="e.g. V1002"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Invoice ID</label>
                            <input
                                name="invoiceId"
                                value={form.invoiceId}
                                placeholder="e.g. INV-2024-001"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Amount (₹)</label>
                            <input
                                name="amount"
                                type="number"
                                value={form.amount}
                                placeholder="0.00"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Created By</label>
                            <input
                                name="createdBy"
                                value={form.createdBy}
                                placeholder="Clerk Name"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Payment Method</label>
                            <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                                <option value="UPI">UPI</option>
                                <option value="NEFT">NEFT</option>
                                <option value="RTGS">RTGS</option>
                                <option value="CHEQUE">CHEQUE</option>
                                <option value="CASH">CASH</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn-submit">
                        <Send size={18} />
                        <span>Submit Transaction</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
