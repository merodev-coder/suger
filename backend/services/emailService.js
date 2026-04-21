import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass || user === 'your-email@gmail.com') {
    console.warn('⚠️  Gmail credentials not configured – emails will be logged to console');
    return null;
  }

  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });

  return transporter;
}

export async function sendResetCodeEmail(toEmail, code, userName) {
  const t = getTransporter();

  const html = `
    <div dir="rtl" style="font-family: 'Tajawal', Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 32px; background: #FFF5F8; border-radius: 16px;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="width: 60px; height: 60px; background: #E91E8C; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
          <span style="color: white; font-size: 28px; font-weight: bold;">S</span>
        </div>
        <h1 style="color: #880E4F; margin: 12px 0 4px;">شوقر بيوتي</h1>
        <p style="color: #777; font-size: 14px; margin: 0;">Sugar Beauty</p>
      </div>

      <div style="background: white; border-radius: 12px; padding: 24px; border: 1px solid #F8BBD0;">
        <p style="color: #333; margin: 0 0 8px;">مرحباً ${userName || ''},</p>
        <p style="color: #777; font-size: 14px; margin: 0 0 20px;">لقد طلبت إعادة تعيين كلمة المرور. استخدمي الكود التالي:</p>

        <div style="text-align: center; margin: 24px 0;">
          <div style="display: inline-block; background: linear-gradient(135deg, #E91E8C, #880E4F); color: white; font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 16px 32px; border-radius: 12px;">
            ${code}
          </div>
        </div>

        <p style="color: #777; font-size: 13px; text-align: center; margin: 0;">
          هذا الكود صالح لمدة <strong style="color: #E91E8C;">10 دقائق</strong> فقط
        </p>
      </div>

      <p style="color: #999; font-size: 12px; text-align: center; margin-top: 20px;">
        إذا لم تطلبي إعادة تعيين كلمة المرور، يمكنك تجاهل هذا البريد.
      </p>
    </div>
  `;

  if (!t) {
    console.log('─── EMAIL (console-only mode) ───');
    console.log(`To: ${toEmail}`);
    console.log(`Reset code: ${code}`);
    console.log('────────────────────────────────');
    return;
  }

  await t.sendMail({
    from: `"Sugar Beauty" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: 'كود إعادة تعيين كلمة المرور - شوقر بيوتي',
    html,
  });
}

export async function sendWelcomeEmail(toEmail, userName) {
  const t = getTransporter();

  const html = `
    <div dir="rtl" style="font-family: 'Tajawal', Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 32px; background: #FFF5F8; border-radius: 16px;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="width: 60px; height: 60px; background: #E91E8C; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
          <span style="color: white; font-size: 28px; font-weight: bold;">S</span>
        </div>
        <h1 style="color: #880E4F; margin: 12px 0 4px;">أهلاً بك في شوقر بيوتي! 🎉</h1>
      </div>

      <div style="background: white; border-radius: 12px; padding: 24px; border: 1px solid #F8BBD0;">
        <p style="color: #333; margin: 0 0 12px;">مرحباً ${userName},</p>
        <p style="color: #777; font-size: 14px; margin: 0 0 16px;">تم إنشاء حسابك بنجاح! يمكنك الآن الاستمتاع بتجربة تسوق مميزة.</p>
        <p style="color: #E91E8C; font-weight: bold; font-size: 14px; margin: 0;">استخدمي كود SUGAR15 للحصول على خصم 15% على أول طلب! 🛍️</p>
      </div>
    </div>
  `;

  if (!t) {
    console.log(`─── WELCOME EMAIL (console) ─── To: ${toEmail}, Name: ${userName}`);
    return;
  }

  await t.sendMail({
    from: `"Sugar Beauty" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: 'أهلاً بك في شوقر بيوتي! 🎉',
    html,
  });
}
