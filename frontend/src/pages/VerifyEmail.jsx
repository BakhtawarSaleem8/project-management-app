import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../lib/axios";
import { Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

export default function VerifyEmail() {
  const { verificationToken } = useParams();
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      try {
        const { data } = await api.get(`/auth/verify-email/${verificationToken}`);
        setStatus("success");
        setMessage(data.message || "Email verified successfully!");
      } catch (err) {
        setStatus("error");
        setMessage(err.response?.data?.message || "Verification failed. Token may be invalid or expired.");
      }
    };
    if (verificationToken) verify();
  }, [verificationToken]);

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#091413', position: 'relative', overflow: 'hidden',
    }}>
      {/* Glow accents */}
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(64,138,113,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-15%', left: '-10%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(176,228,204,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="animate-fade-in-up" style={{
        width: '100%', maxWidth: 440, margin: '0 20px', position: 'relative', zIndex: 1,
      }}>
        <div style={{
          background: '#112A24', border: '1px solid #1E443B',
          borderRadius: 16, padding: '48px 36px', textAlign: 'center',
        }}>
          {status === "loading" && (
            <>
              <div style={{
                width: 64, height: 64, borderRadius: 16, margin: '0 auto 24px',
                background: 'rgba(64,138,113,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Loader2 className="animate-spin" style={{ width: 32, height: 32, color: '#408A71' }} />
              </div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', marginBottom: 8 }}>
                Verifying Email…
              </h1>
              <p style={{ fontSize: '0.875rem', color: '#5C9A84', fontWeight: 500 }}>
                Please wait while we confirm your email address.
              </p>
            </>
          )}

          {status === "success" && (
            <>
              <div style={{
                width: 64, height: 64, borderRadius: 16, margin: '0 auto 24px',
                background: 'rgba(94,208,157,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CheckCircle2 style={{ width: 32, height: 32, color: '#5ED09D' }} />
              </div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', marginBottom: 8 }}>
                Email Verified!
              </h1>
              <p style={{ fontSize: '0.875rem', color: '#5C9A84', fontWeight: 500, marginBottom: 28 }}>
                {message}
              </p>
              <Link to="/login" className="btn-primary" style={{
                textDecoration: 'none', padding: '12px 28px', fontSize: '0.9rem', fontWeight: 700,
              }}>
                Continue to Login <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </>
          )}

          {status === "error" && (
            <>
              <div style={{
                width: 64, height: 64, borderRadius: 16, margin: '0 auto 24px',
                background: 'rgba(239,107,107,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <XCircle style={{ width: 32, height: 32, color: '#EF6B6B' }} />
              </div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#B0E4CC', marginBottom: 8 }}>
                Verification Failed
              </h1>
              <p style={{ fontSize: '0.875rem', color: '#EF6B6B', fontWeight: 500, marginBottom: 28 }}>
                {message}
              </p>
              <Link to="/login" className="btn-primary" style={{
                textDecoration: 'none', padding: '12px 28px', fontSize: '0.9rem', fontWeight: 700,
              }}>
                Go to Login <ArrowRight style={{ width: 16, height: 16 }} />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
