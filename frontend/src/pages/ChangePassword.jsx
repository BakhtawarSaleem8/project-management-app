import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Lock, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ChangePassword() {
  const { changePassword } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }
    if (oldPassword === newPassword) {
      setError("New password must be different from old password");
      return;
    }

    setLoading(true);
    try {
      await changePassword(oldPassword, newPassword);
      setSuccess(true);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to change password");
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
        position: 'absolute', top: '-18%', left: '-8%',
        width: 450, height: 450, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(64,138,113,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-15%', right: '-10%',
        width: 350, height: 350, borderRadius: '50%',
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
          {/* Back link */}
          <Link to="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24,
            fontSize: '0.813rem', fontWeight: 600, color: '#5C9A84', textDecoration: 'none',
          }}>
            <ArrowLeft style={{ width: 14, height: 14 }} /> Back to Dashboard
          </Link>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, margin: '0 auto 20px',
              background: '#408A71', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ShieldCheck style={{ width: 24, height: 24, color: '#B0E4CC' }} />
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', letterSpacing: '-0.02em' }}>
              Change Password
            </h1>
            <p style={{ marginTop: 8, fontSize: '0.813rem', fontWeight: 500, color: '#5C9A84' }}>
              Update your account password
            </p>
          </div>

          {/* Success */}
          {success && (
            <div style={{
              marginBottom: 20, padding: '12px 16px', borderRadius: 10,
              background: 'rgba(94,208,157,0.1)', border: '1px solid rgba(94,208,157,0.2)',
              color: '#5ED09D', fontSize: '0.813rem', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <CheckCircle2 style={{ width: 14, height: 14, flexShrink: 0 }} />
              Password changed successfully!
            </div>
          )}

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
                Current Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#5C9A84' }} />
                <input
                  id="current-password" type="password" required
                  className="input-field"
                  style={{ paddingLeft: 42 }}
                  placeholder="••••••••"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.813rem', fontWeight: 600, marginBottom: 8, color: '#8ABBA8' }}>
                New Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#5C9A84' }} />
                <input
                  id="new-password" type="password" required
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
                Confirm New Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: '#5C9A84' }} />
                <input
                  id="confirm-new-password" type="password" required
                  className="input-field"
                  style={{ paddingLeft: 42 }}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              id="change-password-submit" type="submit" disabled={loading}
              className="btn-primary"
              style={{ width: '100%', padding: '12px 20px', fontSize: '0.9rem', fontWeight: 700 }}
            >
              {loading ? <Loader2 className="animate-spin" style={{ width: 18, height: 18 }} /> : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
