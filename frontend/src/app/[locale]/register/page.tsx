'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { FaPhone, FaUser, FaLock, FaEnvelope, FaShieldAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

export default function RegisterPage() {
  // Step 1: nhập thông tin; Step 2: nhập OTP
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loadingSend, setLoadingSend] = useState(false);
  const [loadingRegister, setLoadingRegister] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { sendOtp, register } = useAuth();
  const router = useRouter();

  const startCountdown = () => {
    setCountdown(60);
    const t = setInterval(() => {
      setCountdown((c) => { if (c <= 1) { clearInterval(t); return 0; } return c - 1; });
    }, 1000);
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Mật khẩu xác nhận không khớp!');
      return;
    }
    setLoadingSend(true);
    try {
      await sendOtp(email);
      setStep(2);
      startCountdown();
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch {
      // toast shown in context
    } finally {
      setLoadingSend(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join('');
    if (otpCode.length < 6) { alert('Vui lòng nhập đủ 6 số OTP'); return; }
    setLoadingRegister(true);
    try {
      await register({ name, email, password, otp: otpCode, phone: phone || undefined });
      router.push('/');
    } catch {
      // toast shown in context
    } finally {
      setLoadingRegister(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    try {
      await sendOtp(email);
      setOtp(['', '', '', '', '', '']);
      startCountdown();
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-ocean-50 py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-1 mb-4">
            <span className="text-2xl font-extrabold text-primary-600">CuaLo</span>
            <span className="text-2xl font-light text-ocean-500">Travel</span>
          </Link>
          <h2 className="text-2xl font-bold text-gray-900">
            {step === 1 ? 'Tạo tài khoản mới' : 'Xác nhận số điện thoại'}
          </h2>
          <p className="mt-1 text-gray-500 text-sm">
            {step === 1 ? 'Tham gia cộng đồng Cửa Lò Travel' : `Nhập mã OTP đã gửi đến ${phone}`}
          </p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
            step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>1</div>
          <div className={`h-1 w-16 rounded-full transition-all ${step >= 2 ? 'bg-primary-600' : 'bg-gray-200'}`} />
          <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
            step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
          }`}>2</div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              {/* Họ tên */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên <span className="text-red-500">*</span></label>
                <div className="relative">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text" required value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field pl-9"
                    placeholder="Nguyễn Văn A"
                  />
                </div>
              </div>

              {/* Email (bắt buộc) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                <div className="relative">
                  <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="email" required value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-9"
                    placeholder="your@email.com"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Mã OTP sẽ được gửi đến email này</p>
              </div>

              {/* Số điện thoại (tuỳ chọn) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Số điện thoại <span className="text-gray-400 font-normal">(không bắt buộc)</span>
                </label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="tel" value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input-field pl-9"
                    placeholder="0912 345 678"
                  />
                </div>
              </div>

              {/* Mật khẩu */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu <span className="text-red-500">*</span></label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="password" required minLength={6} value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pl-9"
                    placeholder="Ít nhất 6 ký tự"
                  />
                </div>
              </div>

              {/* Xác nhận mật khẩu */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Xác nhận mật khẩu <span className="text-red-500">*</span></label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="password" required value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`input-field pl-9 ${confirmPassword && confirmPassword !== password ? 'border-red-400 focus:ring-red-300' : ''}`}
                    placeholder="Nhập lại mật khẩu"
                  />
                </div>
                {confirmPassword && confirmPassword !== password && (
                  <p className="text-xs text-red-500 mt-1">Mật khẩu không khớp</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loadingSend || (!!confirmPassword && confirmPassword !== password)}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-md disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loadingSend ? (
                  <><span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Đang gửi OTP...</>
                ) : (
                  <><FaShieldAlt /> Gửi mã OTP xác nhận</>
                )}
              </button>
            </form>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaShieldAlt className="text-2xl text-primary-600" />
                </div>
                <p className="text-sm text-gray-600">Nhập mã <b>6 số</b> đã gửi đến email</p>
                <p className="font-bold text-gray-900 text-sm mt-1">{email}</p>
                <p className="text-xs text-gray-400 mt-1">Kiểm tra cả hộp thư Spam nếu không thấy</p>
              </div>

              {/* OTP input boxes */}
              <div className="flex justify-center gap-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { otpRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className={`w-11 h-12 text-center text-xl font-bold border-2 rounded-xl outline-none transition-all ${
                      digit ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-300 focus:border-primary-400'
                    }`}
                  />
                ))}
              </div>

              {/* Resend */}
              <div className="text-center text-sm">
                {countdown > 0 ? (
                  <span className="text-gray-400">Gửi lại sau <b className="text-primary-600">{countdown}s</b></span>
                ) : (
                  <button type="button" onClick={handleResend} className="text-primary-600 hover:underline font-medium">
                    Gửi lại mã OTP
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loadingRegister || otp.join('').length < 6}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-md disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loadingRegister ? (
                  <><span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Đang xử lý...</>
                ) : (
                  <><FaCheckCircle /> Xác nhận &amp; Đăng ký</>
                )}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700 mt-2"
              >
                <FaArrowLeft className="text-xs" /> Quay lại chỉnh sửa thông tin
              </button>
            </form>
          )}

          <div className="mt-6 text-center text-sm text-gray-600">
            Đã có tài khoản?{' '}
            <Link href="/login" className="text-primary-600 font-semibold hover:underline">Đăng nhập</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
