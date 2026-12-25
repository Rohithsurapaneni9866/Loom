import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

export default function AdminLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/api/auth/login', { email, password });

            if (response.status === 200) {
                const userRole = response.data.user.role;
                if (userRole !== 'admin') {
                    setError('Access denied. This portal is for administrators only.');
                    setLoading(false);
                    return;
                }
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                navigate('/admin');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            {/* Animated background blobs */}
            <div style={styles.blob1} />
            <div style={styles.blob2} />
            <div style={styles.blob3} />

            <div style={styles.container}>
                {/* Left branding panel */}
                <div style={styles.leftPanel}>
                    <div style={styles.brandingContent}>
                        <div style={styles.logoMark}>
                            <span style={styles.logoIcon}>📚</span>
                        </div>
                        <h1 style={styles.brandTitle}>LOOM</h1>
                        <p style={styles.brandSubtitle}>Admin Control Center</p>
                        <p style={styles.brandDesc}>
                            Oversee your entire institution from one powerful, secure dashboard. Manage staff, students, fees, timetables, and more.
                        </p>
                        <div style={styles.featureList}>
                            {[
                                { icon: '👥', text: 'Manage Students & Teachers' },
                                { icon: '📊', text: 'Real-Time Dashboard Stats' },
                                { icon: '💰', text: 'Fees & Salary Management' },
                                { icon: '🗓️', text: 'Timetable Configuration' },
                            ].map((f, i) => (
                                <div key={i} style={styles.featureItem}>
                                    <span style={styles.featureIcon}>{f.icon}</span>
                                    <span style={styles.featureText}>{f.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right login panel */}
                <div style={styles.rightPanel}>
                    <div style={styles.card}>
                        <div style={styles.cardHeader}>
                            <div style={styles.adminBadge}>
                                <span style={styles.badgeIcon}>🛡️</span>
                                <span style={styles.badgeText}>Admin Portal</span>
                            </div>
                            <h2 style={styles.cardTitle}>Welcome back</h2>
                            <p style={styles.cardSubtitle}>Sign in to your administrator account</p>
                        </div>

                        {error && (
                            <div style={styles.errorBox}>
                                <span>⚠️</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} style={styles.form}>
                            {/* Email Field */}
                            <div style={styles.fieldGroup}>
                                <label htmlFor="admin-email" style={styles.label}>
                                    Email Address
                                </label>
                                <div style={styles.inputWrapper}>
                                    <span style={styles.inputIcon}>✉️</span>
                                    <input
                                        id="admin-email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        placeholder="admin@school.edu"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        style={styles.input}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#6c63ff';
                                            e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#e2e8f0';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div style={styles.fieldGroup}>
                                <label htmlFor="admin-password" style={styles.label}>
                                    Password
                                </label>
                                <div style={styles.inputWrapper}>
                                    <span style={styles.inputIcon}>🔑</span>
                                    <input
                                        id="admin-password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        autoComplete="current-password"
                                        placeholder="••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        style={{ ...styles.input, paddingRight: '44px' }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = '#6c63ff';
                                            e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.15)';
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = '#e2e8f0';
                                            e.target.style.boxShadow = 'none';
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={styles.eyeBtn}
                                        tabIndex={-1}
                                    >
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                            </div>

                            {/* Remember + Forgot */}
                            <div style={styles.row}>
                                <label style={styles.rememberLabel}>
                                    <input
                                        type="checkbox"
                                        id="admin-remember"
                                        style={styles.checkbox}
                                    />
                                    Remember me
                                </label>
                                <Link to="/forgot-password" style={styles.forgotLink}>
                                    Forgot password?
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                id="admin-login-btn"
                                disabled={loading}
                                style={{
                                    ...styles.submitBtn,
                                    opacity: loading ? 0.75 : 1,
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                }}
                                onMouseEnter={(e) => {
                                    if (!loading) {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 8px 25px rgba(108,99,255,0.5)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = '0 4px 15px rgba(108,99,255,0.35)';
                                }}
                            >
                                {loading ? (
                                    <span>Authenticating...</span>
                                ) : (
                                    <span>🔓 Sign In to Admin Panel</span>
                                )}
                            </button>
                        </form>

                        {/* Footer links */}
                        <div style={styles.cardFooter}>
                            <p style={styles.footerText}>
                                Not an admin?{' '}
                                <Link to="/login" style={styles.footerLink}>
                                    Go to general login →
                                </Link>
                            </p>
                            <p style={styles.secureNote}>
                                🔒 Secured with end-to-end encryption
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        padding: '20px',
    },
    blob1: {
        position: 'absolute',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '-150px',
        left: '-150px',
        animation: 'pulse 8s ease-in-out infinite',
        pointerEvents: 'none',
    },
    blob2: {
        position: 'absolute',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(255,99,200,0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '-100px',
        right: '-100px',
        animation: 'pulse 10s ease-in-out infinite reverse',
        pointerEvents: 'none',
    },
    blob3: {
        position: 'absolute',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(99,220,255,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
    },
    container: {
        display: 'flex',
        width: '100%',
        maxWidth: '1000px',
        minHeight: '600px',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
    },
    leftPanel: {
        flex: '1 1 45%',
        background: 'linear-gradient(160deg, rgba(108,99,255,0.9) 0%, rgba(67,56,202,0.95) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 40px',
    },
    brandingContent: {
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    logoMark: {
        width: '60px',
        height: '60px',
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.2)',
        marginBottom: '8px',
    },
    logoIcon: {
        fontSize: '28px',
        lineHeight: 1,
    },
    brandTitle: {
        fontSize: '36px',
        fontWeight: '900',
        letterSpacing: '6px',
        margin: 0,
        color: '#fff',
    },
    brandSubtitle: {
        fontSize: '13px',
        fontWeight: '600',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.7)',
        margin: 0,
    },
    brandDesc: {
        fontSize: '14px',
        color: 'rgba(255,255,255,0.75)',
        lineHeight: '1.7',
        marginTop: '8px',
        maxWidth: '280px',
    },
    featureList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        marginTop: '16px',
    },
    featureItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        padding: '10px 14px',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.15)',
    },
    featureIcon: {
        fontSize: '18px',
        flexShrink: 0,
    },
    featureText: {
        fontSize: '13px',
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },
    rightPanel: {
        flex: '1 1 55%',
        background: '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 32px',
    },
    card: {
        width: '100%',
        maxWidth: '420px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
    },
    cardHeader: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    adminBadge: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'linear-gradient(135deg, #6c63ff, #4f46e5)',
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '9999px',
        width: 'fit-content',
        marginBottom: '4px',
    },
    badgeIcon: {
        fontSize: '14px',
    },
    badgeText: {
        fontSize: '12px',
        fontWeight: '700',
        letterSpacing: '1px',
        textTransform: 'uppercase',
    },
    cardTitle: {
        fontSize: '28px',
        fontWeight: '800',
        color: '#1a202c',
        margin: 0,
        letterSpacing: '-0.5px',
    },
    cardSubtitle: {
        fontSize: '14px',
        color: '#718096',
        margin: 0,
    },
    errorBox: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: '#fff5f5',
        border: '1px solid #fed7d7',
        color: '#c53030',
        padding: '12px 16px',
        borderRadius: '10px',
        fontSize: '13px',
        fontWeight: '500',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    fieldGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
    },
    label: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#374151',
        letterSpacing: '0.3px',
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '12px',
        fontSize: '16px',
        pointerEvents: 'none',
        zIndex: 1,
    },
    input: {
        width: '100%',
        padding: '11px 14px 11px 40px',
        borderRadius: '10px',
        border: '1.5px solid #e2e8f0',
        fontSize: '14px',
        color: '#1a202c',
        background: '#fff',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxSizing: 'border-box',
    },
    eyeBtn: {
        position: 'absolute',
        right: '12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        padding: '4px',
        lineHeight: 1,
        color: '#718096',
    },
    row: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rememberLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '13px',
        color: '#4a5568',
        cursor: 'pointer',
        fontWeight: '500',
    },
    checkbox: {
        accentColor: '#6c63ff',
        cursor: 'pointer',
        width: '15px',
        height: '15px',
    },
    forgotLink: {
        fontSize: '13px',
        color: '#6c63ff',
        textDecoration: 'none',
        fontWeight: '600',
    },
    submitBtn: {
        width: '100%',
        padding: '13px',
        background: 'linear-gradient(135deg, #6c63ff 0%, #4f46e5 100%)',
        color: '#fff',
        border: 'none',
        borderRadius: '12px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 4px 15px rgba(108,99,255,0.35)',
        letterSpacing: '0.3px',
    },
    cardFooter: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        textAlign: 'center',
    },
    footerText: {
        fontSize: '13px',
        color: '#718096',
        margin: 0,
    },
    footerLink: {
        color: '#6c63ff',
        textDecoration: 'none',
        fontWeight: '600',
    },
    secureNote: {
        fontSize: '12px',
        color: '#a0aec0',
        margin: 0,
    },
};
