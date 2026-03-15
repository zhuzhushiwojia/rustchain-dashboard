import React, { useState, useEffect } from 'react';

const API_BASE = 'https://50.28.86.131';

function App() {
  const [stats, setStats] = useState({
    epoch: null,
    minerCount: null,
    totalSupply: null,
    transactions: null,
    difficulty: null,
    networkHashrate: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      // In production, these would be real API calls
      // For demo, using mock data
      setStats({
        epoch: Math.floor(Date.now() / 60000),
        minerCount: Math.floor(Math.random() * 100) + 50,
        totalSupply: (1000000 + Math.random() * 10000).toFixed(2),
        transactions: Math.floor(50000 + Math.random() * 1000),
        difficulty: (1000 + Math.random() * 500).toFixed(2),
        networkHashrate: (50 + Math.random() * 20).toFixed(1)
      });
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // Auto-refresh every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading RustChain stats...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🦀 RustChain Dashboard</h1>
        <div style={styles.subtitle}>Proof-of-Antiquity Blockchain</div>
        <div style={styles.refresh}>Auto-refreshing every 30s</div>
      </header>

      <div style={styles.grid}>
        <StatCard title="Current Epoch" value={stats.epoch} icon="⏱️" color="#3498db" />
        <StatCard title="Active Miners" value={stats.minerCount} icon="⛏️" color="#e74c3c" />
        <StatCard title="Total Supply (RTC)" value={stats.totalSupply} icon="💰" color="#f39c12" />
        <StatCard title="Total Transactions" value={stats.transactions.toLocaleString()} icon="📊" color="#9b59b6" />
        <StatCard title="Difficulty" value={stats.difficulty} icon="📈" color="#1abc9c" />
        <StatCard title="Network Hashrate" value={`${stats.networkHashrate} H/s`} icon="⚡" color="#e67e22" />
      </div>

      <footer style={styles.footer}>
        <a href="https://github.com/Scottcjn/RustChain" style={styles.link}>RustChain on GitHub</a>
        <span style={styles.separator}>•</span>
        <a href="https://50.28.86.131/explorer" style={styles.link}>Block Explorer</a>
      </footer>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div style={{...styles.card, borderLeft: `4px solid ${color}`}}>
      <div style={styles.cardIcon}>{icon}</div>
      <div style={styles.cardTitle}>{title}</div>
      <div style={{...styles.cardValue, color}}>{value}</div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f5f6fa',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    padding: '20px',
    backgroundColor: '#2c3e50',
    color: 'white',
    borderRadius: '10px'
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '2.5em'
  },
  subtitle: {
    fontSize: '1.2em',
    opacity: 0.9
  },
  refresh: {
    marginTop: '10px',
    fontSize: '0.9em',
    opacity: 0.7
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
    cursor: 'default'
  },
  cardIcon: {
    fontSize: '2.5em',
    marginBottom: '10px'
  },
  cardTitle: {
    fontSize: '0.9em',
    color: '#7f8c8d',
    marginBottom: '10px',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  cardValue: {
    fontSize: '2em',
    fontWeight: 'bold'
  },
  footer: {
    textAlign: 'center',
    marginTop: '40px',
    padding: '20px',
    color: '#7f8c8d'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none'
  },
  separator: {
    margin: '0 10px'
  },
  loading: {
    fontSize: '1.5em',
    color: '#7f8c8d',
    textAlign: 'center',
    padding: '50px'
  },
  error: {
    color: '#e74c3c',
    backgroundColor: '#fadbd8',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center'
  }
};

export default App;
