"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, Mail, ArrowRight, AlertCircle, ShieldCheck } from "lucide-react";
import { loginAdminAction } from "@/app/actions/admin.actions";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await loginAdminAction(formData);

      if (res.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(res.error || "Authentication failed. Please verify your credentials.");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[var(--color-border)] shadow-xl p-8 md:p-10 relative">
        {/* Luxury top accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[var(--color-gold)] via-[var(--color-gold-light)] to-[var(--color-gold)]" />

        <div className="text-center mb-8">
          <div className="inline-flex justify-center items-center mb-3">
            <Image
              src="/images/logoonlyicon.png"
              alt="Premium Perfume Store"
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
          </div>
          <h1 className="text-2xl font-serif text-[var(--color-text)] font-light">
            Store Administration
          </h1>
          <p className="text-xs uppercase tracking-widest text-[var(--color-gold)] font-medium mt-1">
            Authorized Personnel Only
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-3">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[var(--color-text-secondary)] font-medium mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@premiumperfumestore.com"
                className="w-full pl-10 pr-4 py-3 bg-[var(--color-ivory)] border border-[var(--color-border)] text-sm text-[var(--color-text)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[var(--color-text-secondary)] font-medium mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[var(--color-ivory)] border border-[var(--color-border)] text-sm text-[var(--color-text)] focus:border-[var(--color-gold)] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 px-4 bg-[var(--color-charcoal)] hover:bg-[var(--color-gold)] text-white text-xs uppercase tracking-widest font-medium transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Secure Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[var(--color-border-light)] text-center text-[11px] text-[var(--color-text-muted)] flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-gold)]" />
          <span>Server-Side Encrypted Session</span>
        </div>
      </div>
    </div>
  );
}
