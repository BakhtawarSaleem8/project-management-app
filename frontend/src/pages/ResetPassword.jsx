import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Lock, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ResetPassword() {
  const { resetToken } = useParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await resetPassword(resetToken, newPassword);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#091413', position: 'relative', overflow: 'hidden',
    }}>
      {/* Glows */}
      <div style={{
        position: 'absolute', top: '-18%', right: '-12%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(64,138,113,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-15%', left: '-8%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(176,228,204,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="animate-fade-in-up" style={{
        width: '100%', maxWidth: 420, margin: '0 20px', position: 'relative', zIndex: 1,
      }}>
        <div style={{
          background: '#112A24', border: '1px solid #1E443B',
          borderRadius: 16, padding: '40px 36px',
        }}>
          {!success ? (
            <>
              {/* Header */}
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14, margin: '0 auto 20px',
                  background: '#408A71', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <ShieldCheck style={{ width: 24, height: 24, color: '#B0E4CC' }} />
                </div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', letterSpacing: '-0.02em' }}>
                  Reset Password
                </h1>
                <p style={{ marginTop: 8, fontSize: '0.813rem', fontWeight: 500, color: '#5C9A84' }}>
                  Enter your new password below
                </p>
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  marginBottom: 20, padding: '12px 16px', borderRadius: 10,
                  background: 'rgba(239,107,107,0.1)', border: '1px solid rgba(239,107,107,0.2)',
                  color: '#EF6B6B', fontSize: '0.813rem', fontWeight: 500,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/>
                  </svg>
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display: 'block', fontSize: '0.813rem', fontWeight: 600, marginBottom: 8, color: '#8ABBA8' }}>
                    New Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#5C9A84' }} />
                    <input
                      id="reset-password" type="password" required
                      className="input-field"
                      style={{ paddingLeft: 42 }}
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: '0.813rem', fontWeight: 600, marginBottom: 8, color: '#8ABBA8' }}>
                    Confirm Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#5C9A84' }} />
                    <input
                      id="reset-confirm-password" type="password" required
                      className="input-field"
                      style={{ paddingLeft: 42 }}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  id="reset-submit" type="submit" disabled={loading}
                  className="btn-primary"
                  style={{ width: '100%', padding: '12px 20px', fontSize: '0.9rem', fontWeight: 700 }}
                >
                  {loading ? <Loader2 className="animate-spin" style={{ width: 18, height: 18 }} /> : <>Reset Password <ArrowRight style={{ width: 16, height: 16 }} /></>}
                </button>
              </form>
            </>
          ) : (
            /* Success */
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16, margin: '0 auto 24px',
                background: 'rgba(94,208,157,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CheckCircle2 style={{ width: 32, height: 32, color: '#5ED09D' }} />
              </div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', marginBottom: 8 }}>
                Password Reset!
              </h1>
              <p style={{ fontSize: '0.875rem', color: '#5C9A84', fontWeight: 500, lineHeight: 1.7, marginBottom: 28 }}>
                Your password has been reset successfully. Redirecting to login…
              </p>
              <Link to="/login" className="btn-primary" style={{
                textDecoration: 'none', padding: '12px 28px', fontSize: '0.9rem', fontWeight: 700,
              }}>
                Go to Login <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
