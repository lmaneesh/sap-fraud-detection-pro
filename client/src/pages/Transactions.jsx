import React, { useEffect, useState } from "react";
import axios from "axios";
import { Search, Filter, RefreshCcw, ShieldCheck } from "lucide-react";

export default function Transactions() {
    const [txs, setTxs] = useState([]);
    const [filteredTxs, setFilteredTxs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Search & Filter state
    const [searchTerm, setSearchTerm] = useState("");
    const [decisionFilter, setDecisionFilter] = useState("ALL");

    async function fetchTransactions() {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:5000/api/transactions/with-risk");
            setTxs(res.data);
            setFilteredTxs(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching transactions:", err);
            setLoading(false);
        }
    }

    async function handleScore(id) {
        try {
            await axios.post(`http://localhost:5000/api/score/${id}`);
            fetchTransactions(); // Refresh all data
        } catch (err) {
            alert("Error scoring transaction: " + err.message);
        }
    }

    useEffect(() => {
        fetchTransactions();
    }, []);

    useEffect(() => {
        let result = txs;

        // Apply Search
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(t =>
                t.vendorId.toLowerCase().includes(term) ||
                t.invoiceId.toLowerCase().includes(term) ||
                t.createdBy.toLowerCase().includes(term)
            );
        }

        // Apply Decision Filter
        if (decisionFilter !== "ALL") {
            result = result.filter(t => t.decision === decisionFilter);
        }

        setFilteredTxs(result);
    }, [searchTerm, decisionFilter, txs]);

    const getDecisionClass = (decision) => {
        return `decision-tag ${decision.toLowerCase()}`;
    };

    if (loading) return <div className="loading">Loading transactions...</div>;

    return (
        <div className="transactions-container">
            <header className="page-header">
                <h1>Transaction Risk Summary</h1>
                <p>Monitor and score vendor payments across the organization.</p>
            </header>

            <div className="table-controls">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by Vendor, Invoice, or User..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <div className="filter-item">
                        <Filter size={18} />
                        <select
                            value={decisionFilter}
                            onChange={(e) => setDecisionFilter(e.target.value)}
                        >
                            <option value="ALL">All Decisions</option>
                            <option value="NEW">NEW</option>
                            <option value="ALLOW">ALLOW</option>
                            <option value="REVIEW">REVIEW</option>
                            <option value="HOLD">HOLD</option>
                        </select>
                    </div>

                    <button className="btn-refresh" onClick={fetchTransactions}>
                        <RefreshCcw size={18} />
                        <span>Refresh</span>
                    </button>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="sap-table">
                    <thead>
                        <tr>
                            <th>Vendor ID</th>
                            <th>Invoice ID</th>
                            <th>Amount</th>
                            <th>Timestamp</th>
                            <th>Created By</th>
                            <th>Method</th>
                            <th>Risk Score</th>
                            <th>Decision</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTxs.map((t) => (
                            <React.Fragment key={t._id}>
                                <tr>
                                    <td className="font-medium">{t.vendorId}</td>
                                    <td>{t.invoiceId}</td>
                                    <td>₹{t.amount.toLocaleString('en-IN')}</td>
                                    <td>{new Date(t.timestamp).toLocaleString()}</td>
                                    <td>{t.createdBy}</td>
                                    <td>{t.paymentMethod}</td>
                                    <td className="text-center">
                                        {t.ruleScore !== null ? t.ruleScore : "-"}
                                    </td>
                                    <td>
                                        <span className={getDecisionClass(t.decision)}>
                                            {t.decision}
                                        </span>
                                    </td>
                                    <td>
                                        {t.status === "NEW" ? (
                                            <button className="btn-score" onClick={() => handleScore(t._id)}>
                                                <ShieldCheck size={16} />
                                                <span>Score</span>
                                            </button>
                                        ) : (
                                            <span className="text-scored">Scored</span>
                                        )}
                                    </td>
                                </tr>
                                {t.reasons && t.reasons.length > 0 && (
                                    <tr className="reason-row">
                                        <td colSpan="9">
                                            <div className="reasons-list">
                                                <strong>Reasons:</strong> {t.reasons.join(", ")}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>

            {filteredTxs.length === 0 && (
                <div className="no-data">
                    No transactions found matching the criteria.
                </div>
            )}
        </div>
    );
}
