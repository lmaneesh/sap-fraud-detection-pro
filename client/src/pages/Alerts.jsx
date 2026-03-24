import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertTriangle, Clock, User, HardDrive } from 'lucide-react';

const Alerts = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/alerts");
                setAlerts(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching alerts:", err);
                setLoading(false);
            }
        };
        fetchAlerts();
    }, []);

    if (loading) return <div className="loading">Loading alerts...</div>;

    return (
        <div className="alerts-container">
            <header className="page-header">
                <h1>Suspicious Payment Alerts</h1>
                <p>Transactions flagged as REVIEW or HOLD by the fraud scoring engine.</p>
            </header>

            {alerts.length === 0 ? (
                <div className="no-alerts">
                    <p>✅ No high-risk alerts found.</p>
                </div>
            ) : (
                <div className="alerts-list">
                    {alerts.map((alert) => (
                        <div key={alert._id} className={`alert-card ${alert.decision.toLowerCase()}`}>
                            <div className="alert-header">
                                <div className="alert-badge">
                                    <AlertTriangle size={16} />
                                    <span>{alert.decision}</span>
                                </div>
                                <span className="alert-score">Risk Score: {alert.ruleScore}</span>
                            </div>

                            <div className="alert-body">
                                <div className="alert-info">
                                    <h3>{alert.vendorId} - {alert.invoiceId}</h3>
                                    <p className="alert-amount">₹{alert.amount.toLocaleString('en-IN')}</p>
                                </div>

                                <div className="alert-details">
                                    <div className="detail-item">
                                        <Clock size={14} />
                                        <span>{new Date(alert.timestamp).toLocaleString()}</span>
                                    </div>
                                    <div className="detail-item">
                                        <User size={14} />
                                        <span>{alert.createdBy}</span>
                                    </div>
                                    <div className="detail-item">
                                        <HardDrive size={14} />
                                        <span>{alert.paymentMethod}</span>
                                    </div>
                                </div>

                                <div className="alert-reasons">
                                    <strong>Reasons:</strong>
                                    <ul>
                                        {alert.reasons.map((reason, idx) => (
                                            <li key={idx}>{reason}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Alerts;
