import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Mail, Lock, ArrowRight, FileText, CheckSquare, Users, ClipboardList, MessageSquare, Target, Zap } from "lucide-react";

const EyeIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <path d="m14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to log in");
    } finally {
      setLoading(false);
    }
  };

  const floatingIcons = [
    { Icon: FileText, color: "#097ee6", size: 28, top: "8%", left: "12%", anim: "animate-float", delay: "0s" },
    { Icon: CheckSquare, color: "#1aae39", size: 32, top: "15%", right: "10%", anim: "animate-float-reverse", delay: "1s" },
    { Icon: Users, color: "#ae6eed", size: 24, bottom: "20%", left: "8%", anim: "animate-float-slow", delay: "0.5s" },
    { Icon: ClipboardList, color: "#ff8d37", size: 30, top: "60%", right: "5%", anim: "animate-float", delay: "2s" },
    { Icon: MessageSquare, color: "#f78975", size: 22, bottom: "12%", right: "18%", anim: "animate-float-reverse", delay: "1.5s" },
    { Icon: Target, color: "#2a9d99", size: 26, top: "40%", left: "5%", anim: "animate-float-slow", delay: "3s" },
    { Icon: Zap, color: "#ffd272", size: 20, top: "75%", left: "20%", anim: "animate-float", delay: "0.8s" },
  ];

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #fff5dc 0%, #ffd272 30%, #ffe9a8 60%, #fff5dc 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-8%', right: '-5%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'rgba(9,126,230,0.08)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%',
        width: 250, height: 250, borderRadius: '50%',
        background: 'rgba(26,174,57,0.06)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 200, height: 200, borderRadius: '50%',
        background: 'rgba(174,110,237,0.05)',
        transform: 'translate(-50%, -50%)', pointerEvents: 'none',
      }} />

      {/* Floating Icons */}
      {floatingIcons.map((item, i) => {
        const IconComponent = item.Icon;
        return (
          <div key={i} className={`floating-icon ${item.anim}`} style={{
            position: 'absolute', top: item.top, left: item.left, right: item.right, bottom: item.bottom,
            animationDelay: item.delay, opacity: 0.5,
          }}>
            <div style={{
              width: 50, height: 50, borderRadius: 14,
              background: `${item.color}15`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <IconComponent style={{ width: item.size, height: item.size, color: item.color }} />
            </div>
          </div>
        );
      })}

      {/* Decorative dots */}
      {[
        { color: "#ae6eed", top: "25%", left: "30%", size: 6 },
        { color: "#ff8d37", top: "35%", right: "25%", size: 8 },
        { color: "#1aae39", bottom: "30%", left: "35%", size: 5 },
        { color: "#f78975", top: "70%", right: "30%", size: 7 },
        { color: "#097ee6", bottom: "45%", left: "25%", size: 6 },
        { color: "#ffd272", top: "50%", right: "15%", size: 4 },
        { color: "#2a9d99", bottom: "15%", right: "40%", size: 6 },
      ].map((dot, i) => (
        <div key={`dot-${i}`} className="animate-pulse-soft" style={{
          position: 'absolute', top: dot.top, left: dot.left, right: dot.right, bottom: dot.bottom,
          width: dot.size, height: dot.size, borderRadius: '50%',
          background: dot.color, opacity: 0.4, animationDelay: `${i * 0.3}s`,
        }} />
      ))}

      {/* Main Card - TEAL BACKGROUND */}
      <div className="animate-fade-in-up" style={{
        width: '100%', maxWidth: 440, margin: '0 20px', position: 'relative', zIndex: 1,
      }}>
        <div style={{
          background: 'rgb(8, 94, 83)',  // ✅ Teal card
          borderRadius: 28,
          padding: '48px 40px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Top accent line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, #ffd272, #ff8d37, #f78975, #ae6eed)',
          }} />
          <div style={{
            position: 'absolute', top: '-30%', right: '-20%',
            width: 200, height: 200, borderRadius: '50%',
            background: 'rgba(197,187,107,0.1)', pointerEvents: 'none',
          }} />

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32, position: 'relative' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18, margin: '0 auto 16px',
              background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            }}>
              <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke="rgb(8, 94, 83)" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'white', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Basecampy
            </h1>
            <p style={{ marginTop: 6, fontSize: '0.9rem', fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>
              Welcome back to your workspace
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom: 18, padding: '12px 16px', borderRadius: 12,
              background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)',
              color: 'white', fontSize: '0.85rem', fontWeight: 500,
              border: '1px solid rgba(255,255,255,0.3)',
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 8, color: 'rgba(255,255,255,0.9)', letterSpacing: '-0.01em' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', width: 18, height: 18, color: 'rgba(255,255,255,0.6)' }} />
                <input
                  type="email" required
                  style={{
                    width: '100%', padding: '13px 16px 13px 46px', borderRadius: 14,
                    border: '2px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.9rem', fontWeight: 500, color: 'white',
                    outline: 'none', fontFamily: 'inherit', letterSpacing: '-0.01em',
                    transition: 'all 0.2s',
                  }}
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={e => { e.target.style.borderColor = 'rgba(255,255,255,0.6)'; e.target.style.background = 'rgba(255,255,255,0.18)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.background = 'rgba(255,255,255,0.1)'; }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 8, color: 'rgba(255,255,255,0.9)', letterSpacing: '-0.01em' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', width: 18, height: 18, color: 'rgba(255,255,255,0.6)' }} />
                <input
                  type={showPassword ? "text" : "password"} required
                  style={{
                    width: '100%', padding: '13px 46px 13px 46px', borderRadius: 14,
                    border: '2px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '0.9rem', fontWeight: 500, color: 'white',
                    outline: 'none', fontFamily: 'inherit', letterSpacing: '-0.01em',
                    transition: 'all 0.2s',
                  }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={e => { e.target.style.borderColor = 'rgba(255,255,255,0.6)'; e.target.style.background = 'rgba(255,255,255,0.18)'; }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.25)'; e.target.style.background = 'rgba(255,255,255,0.1)'; }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(255,255,255,0.6)', padding: 4,
                  }}
                >
                  {showPassword ? <EyeOffIcon size={18} color="rgba(255,255,255,0.6)" /> : <EyeIcon size={18} color="rgba(255,255,255,0.6)" />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
              <Link to="/forgot-password" style={{
                fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
              }}>
                Forgot Password?
              </Link>
            </div>

            {/* ✅ GOLD BUTTON - NO BOX SHADOW */}
            <button
              type="submit" disabled={loading}
              style={{
                width: '100%', padding: '14px 20px', borderRadius: 14,
                border: 'none',
                background: 'rgb(197, 187, 107)',  // ✅ Gold button
                color: 'rgb(8, 94, 83)',  // Teal text
                fontSize: '0.95rem', fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s',
                fontFamily: 'inherit', letterSpacing: '-0.01em',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.filter = 'brightness(1.05)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.filter = 'brightness(1)'; }}
            >
              {loading ? <Loader2 className="animate-spin" style={{ width: 20, height: 20 }} /> : <>Sign In <ArrowRight style={{ width: 18, height: 18 }} /></>}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.2)' }} />
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.2)' }} />
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
            Don't have an account?{" "}
            <Link to="/register" style={{
              color: 'rgb(197, 187, 107)', fontWeight: 700, textDecoration: 'none',
            }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}