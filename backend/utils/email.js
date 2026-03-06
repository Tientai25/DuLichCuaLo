/**
 * Email utility - gửi OTP qua Gmail SMTP (Nodemailer)
 * Dev mode: nếu chưa cấu hình => in OTP ra console
 */

const nodemailer = require('nodemailer');

// Tạo transporter một lần duy nhất (singleton + connection pool)
// tránh tốn thời gian kết nối TCP/TLS mỗi lần gửi mail
let _transporter = null;
const getTransporter = () => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass || user === 'your_gmail@gmail.com') return null;
  if (!_transporter) {
    _transporter = nodemailer.createTransport({
      pool: true,          // giữ kết nối SMTP sẵn sàng
      maxConnections: 3,
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,        // SSL ngay từ đầu, nhanh hơn STARTTLS
      auth: { user, pass },
    });
  }
  return _transporter;
};

const sendOTPEmail = async (toEmail, otp) => {
  const user = process.env.EMAIL_USER;
  const transporter = getTransporter();

  // Dev mode: chưa cấu hình email thì in ra console
  if (!transporter) {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📧 [DEV - OTP] Email: ${toEmail}`);
    console.log(`🔑 [DEV - OTP] Mã OTP: ${otp}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    return { dev: true };
  }

  await transporter.sendMail({
    from: `"Cửa Lò Travel" <${user}>`,
    to: toEmail,
    subject: '🔑 Mã xác nhận đăng ký - Cửa Lò Travel',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px; background: #f9fafb; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #0f766e; margin: 0; font-size: 24px;">🏖️ Cửa Lò Travel</h1>
        </div>
        <div style="background: white; border-radius: 10px; padding: 28px; box-shadow: 0 1px 4px rgba(0,0,0,0.08);">
          <h2 style="color: #1f2937; margin-top: 0; font-size: 18px;">Mã xác nhận đăng ký</h2>
          <p style="color: #6b7280; font-size: 14px; line-height: 1.6;">
            Sử dụng mã OTP dưới đây để hoàn tất đăng ký tài khoản. Mã có hiệu lực <strong>5 phút</strong>.
          </p>
          <div style="text-align: center; margin: 24px 0;">
            <div style="display: inline-block; background: #f0fdfa; border: 2px solid #0f766e; border-radius: 12px; padding: 16px 40px;">
              <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #0f766e;">${otp}</span>
            </div>
          </div>
          <p style="color: #9ca3af; font-size: 12px; text-align: center; margin: 0;">
            ⚠️ Không chia sẻ mã này cho bất kỳ ai. Chúng tôi không bao giờ yêu cầu mã OTP của bạn.
          </p>
        </div>
        <p style="color: #d1d5db; font-size: 11px; text-align: center; margin-top: 20px;">
          © 2026 Cửa Lò Travel · Nghệ An, Việt Nam
        </p>
      </div>
    `,
  });

  return { dev: false };
};

module.exports = { sendOTPEmail };
