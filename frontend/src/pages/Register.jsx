import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, Mail, Lock, User, UserCircle, ArrowRight, Sparkles, Target, MessageSquare, ClipboardList } from "lucide-react";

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

export default function Register() {
  const [formData, setFormData] = useState({
    email: "", username: "", fullName: "", password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(formData);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to create an account");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const fields = [
    { name: "username", label: "Username", type: "text", placeholder: "cooldev99", icon: User },
    { name: "fullName", label: "Full Name", type: "text", placeholder: "John Doe", icon: UserCircle },
    { name: "email", label: "Email Address", type: "email", placeholder: "you@company.com", icon: Mail },
    { name: "password", label: "Password", type: showPassword ? "text" : "password", placeholder: "Min. 6 characters", icon: Lock, isPassword: true },
  ];

  const floatingIcons = [
    { Icon: Sparkles, color: "#f06595", size: 26, top: "10%", left: "15%", anim: "animate-float", delay: "0s" },
    { Icon: Target, color: "#ff8d37", size: 28, top: "20%", right: "12%", anim: "animate-float-reverse", delay: "1s" },
    { Icon: MessageSquare, color: "#ae6eed", size: 22, bottom: "25%", left: "10%", anim: "animate-float-slow", delay: "0.5s" },
    { Icon: ClipboardList, color: "#ffd272", size: 30, top: "55%", right: "8%", anim: "animate-float", delay: "2s" },
  ];

  const decorativeDots = [
    { color: "#f06595", top: "15%", left: "40%", size: 7 },
    { color: "#f78975", top: "30%", right: "30%", size: 5 },
    { color: "#ae6eed", bottom: "35%", left: "30%", size: 8 },
    { color: "#ff8d37", top: "65%", right: "35%", size: 6 },
    { color: "#097ee6", bottom: "20%", right: "25%", size: 7 },
    { color: "#ffd272", top: "45%", left: "20%", size: 5 },
    { color: "#2a9d99", bottom: "50%", right: "15%", size: 6 },
  ];

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #066056 0%, rgb(8, 94, 83) 40%, #0a7a6c 70%, #066056 100%)',
      position: 'relative', overflow: 'hidden', padding: '48px 0',
    }}>
      {/* Decorative circles */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-8%',
        width: 350, height: 350, borderRadius: '50%',
        background: 'rgba(197,187,107,0.08)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-8%', right: '-8%',
        width: 280, height: 280, borderRadius: '50%',
        background: 'rgba(255,210,114,0.06)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 180, height: 180, borderRadius: '50%',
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
              width: 48, height: 48, borderRadius: 14,
              background: 'rgba(255,255,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <IconComponent style={{ width: item.size, height: item.size, color: item.color }} />
            </div>
          </div>
        );
      })}

      {/* Decorative dots */}
      {decorativeDots.map((dot, i) => (
        <div key={`dot-${i}`} className="animate-pulse-soft" style={{
          position: 'absolute', top: dot.top, left: dot.left, right: dot.right, bottom: dot.bottom,
          width: dot.size, height: dot.size, borderRadius: '50%',
          background: dot.color, opacity: 0.5, animationDelay: `${i * 0.4}s`,
        }} />
      ))}

      {/* Main Card - GOLD background (same as Login button) */}
      <div className="animate-fade-in-up" style={{
        width: '100%', maxWidth: 440, margin: '0 20px', position: 'relative', zIndex: 1,
      }}>
        <div style={{
          background: 'rgb(197, 187, 107)',  // Gold card
          borderRadius: 28,
          padding: '44px 40px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Top accent line */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, rgb(8, 94, 83), #ae6eed, #f06595, #ff8d37)',
          }} />
          <div style={{
            position: 'absolute', bottom: '-20%', left: '-15%',
            width: 180, height: 180, borderRadius: '50%',
            background: 'rgba(8, 94, 83, 0.1)', pointerEvents: 'none',
          }} />

          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32, position: 'relative' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 18, margin: '0 auto 16px',
              background: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
            }}>
              <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke="rgb(197, 187, 107)" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'rgb(8, 94, 83)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Join Basecampy
            </h1>
            <p style={{ marginTop: 6, fontSize: '0.9rem', fontWeight: 500, color: 'rgba(8, 94, 83, 0.75)' }}>
              Start managing your projects beautifully
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom: 18, padding: '12px 16px', borderRadius: 12,
              background: 'rgba(247,137,117,0.15)', backdropFilter: 'blur(10px)',
              color: 'rgb(8, 94, 83)', fontSize: '0.85rem', fontWeight: 600,
              border: '1px solid rgba(247,137,117,0.25)',
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {fields.map((field, i) => {
              const Icon = field.icon;
              return (
                <div key={field.name} style={{ marginBottom: i < fields.length - 1 ? 14 : 20 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: 8, color: 'rgb(8, 94, 83)', letterSpacing: '-0.01em' }}>
                    {field.label}
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Icon style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', width: 18, height: 18, color: 'rgba(8, 94, 83, 0.5)' }} />
                    <input
                      type={field.type} name={field.name} required
                      style={{
                        width: '100%', padding: field.isPassword ? '13px 46px 13px 46px' : '13px 16px 13px 46px',
                        borderRadius: 14,
                        border: '2px solid rgba(8, 94, 83, 0.2)', 
                        background: 'rgba(255,255,255,0.4)',
                        backdropFilter: 'blur(10px)',
                        fontSize: '0.9rem', fontWeight: 500, color: 'rgb(8, 94, 83)',
                        outline: 'none', fontFamily: 'inherit', letterSpacing: '-0.01em',
                        transition: 'all 0.2s',
                      }}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      // onFocus={e => { e.target.style.borderColor = 'rgb(8, 94, 83)'; e.target.style.background = 'rgba(255,255,255,0.7)'; }}
                      // onBlur={e => { e.target.style.borderColor = 'rgba(8, 94, 83, 0.2)'; e.target.style.background = 'rgba(255,255,255,0.4)'; }}
                    />
                    {field.isPassword && (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: 'rgba(8, 94, 83, 0.5)', padding: 4,
                        }}
                      >
                        {showPassword ? <EyeOffIcon size={18} color="rgba(8, 94, 83, 0.5)" /> : <EyeIcon size={18} color="rgba(8, 94, 83, 0.5)" />}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {/* TEAL BUTTON */}
            <button
              type="submit" disabled={loading}
              style={{
                width: '100%', padding: '14px 20px', borderRadius: 14,
                border: 'none',
                background: 'rgb(8, 94, 83)',  // Teal button
                color: 'rgb(197, 187, 107)',   // Gold text
                fontSize: '0.95rem', fontWeight: 700,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s',
                fontFamily: 'inherit', letterSpacing: '-0.01em',
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.filter = 'brightness(1.1)'; }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.filter = 'brightness(1)'; }}
            >
              {loading ? <Loader2 className="animate-spin" style={{ width: 20, height: 20, color: 'rgb(197, 187, 107)' }} /> : <>Create Account <ArrowRight style={{ width: 18, height: 18 }} /></>}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(8, 94, 83, 0.15)' }} />
            <span style={{ fontSize: '0.8rem', color: 'rgba(8, 94, 83, 0.55)', fontWeight: 500 }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(8, 94, 83, 0.15)' }} />
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'rgba(8, 94, 83, 0.75)', fontWeight: 500 }}>
            Already have an account?{" "}
            <Link to="/login" style={{
              color: 'rgb(8, 94, 83)', fontWeight: 700, textDecoration: 'underline',
            }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}