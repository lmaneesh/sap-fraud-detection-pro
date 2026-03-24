import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SummaryCards from '../components/SummaryCards';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const Dashboard = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/dashboard/summary");
                setSummary(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching summary:", err);
                setLoading(false);
            }
        };
        fetchSummary();
    }, []);

    if (loading) return <div className="loading">Loading Dashboard...</div>;
    if (!summary) return <div className="error">Error loading dashboard data.</div>;

    const pieData = [
        { name: 'ALLOW', value: summary.allowCount, color: '#4caf50' },
        { name: 'REVIEW', value: summary.reviewCount, color: '#ff9800' },
        { name: 'HOLD', value: summary.holdCount, color: '#f44336' }
    ].filter(d => d.value > 0);

    const barData = [
        { name: 'Total', count: summary.totalTransactions },
        { name: 'Scored', count: summary.scoredTransactions }
    ];

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <h1>SAP FI Fraud Detection Dashboard</h1>
                <p>Real-time overview of transaction risk and scoring results.</p>
            </header>

            <SummaryCards summary={summary} />

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Decision Distribution</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card">
                    <h3>Scoring Progress</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#0064d1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
