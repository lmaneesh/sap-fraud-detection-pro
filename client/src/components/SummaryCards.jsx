import React from 'react';
import { Activity, CheckCircle, AlertTriangle, XCircle, List } from 'lucide-react';

const SummaryCards = ({ summary }) => {
    const cards = [
        {
            title: "Total Transactions",
            value: summary.totalTransactions,
            icon: <List size={24} color="#0064d1" />,
            bgColor: "#e7f2ff"
        },
        {
            title: "Scored Transactions",
            value: summary.scoredTransactions,
            icon: <Activity size={24} color="#6a1b9a" />,
            bgColor: "#f3e5f5"
        },
        {
            title: "Decision: ALLOW",
            value: summary.allowCount,
            icon: <CheckCircle size={24} color="#2e7d32" />,
            bgColor: "#e8f5e9"
        },
        {
            title: "Decision: REVIEW",
            value: summary.reviewCount,
            icon: <AlertTriangle size={24} color="#ef6c00" />,
            bgColor: "#fff3e0"
        },
        {
            title: "Decision: HOLD",
            value: summary.holdCount,
            icon: <XCircle size={24} color="#c62828" />,
            bgColor: "#ffebee"
        }
    ];

    return (
        <div className="summary-cards-grid">
            {cards.map((card, index) => (
                <div key={index} className="summary-card" style={{ backgroundColor: card.bgColor }}>
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-info">
                        <h3>{card.title}</h3>
                        <p className="card-value">{card.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SummaryCards;
