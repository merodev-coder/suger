import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { sendResetCodeEmail, sendWelcomeEmail } from '../services/emailService.js';
import { z } from 'zod';
import crypto from 'crypto';

const registerSchema = z.object({
  name: z.string().min(2, 'الاسم مطلوب').max(100),
  email: z.string().email('بريد إلكتروني غير صالح'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صالح'),
  password: z.string().min(1, 'كلمة المرور مطلوبة'),
});

const forgotSchema = z.object({
  email: z.string().email('بريد إلكتروني غير صالح'),
});

const verifyCodeSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6, 'الكود يجب أن يكون 6 أرقام'),
});

const resetPasswordSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
  newPassword: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
});

// ─── Register ───
export async function register(req, res, next) {
  try {
    const { name, email, password, phone } = registerSchema.parse(req.body);

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: 'هذا البريد الإلكتروني مسجل بالفعل' });
    }

    const user = await User.create({ name, email, password, phone });

    const token = generateToken(
      { id: user._id.toString(), email: user.email, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES_IN || '7d'
    );

    // Send welcome email (don't block response)
    sendWelcomeEmail(email, name).catch((err) =>
      console.error('Welcome email failed:', err.message)
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
      },
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0]?.message || 'بيانات غير صالحة' });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'هذا البريد الإلكتروني مسجل بالفعل' });
    }
    next(err);
  }
}

// ─── Login ───
export async function userLogin(req, res, next) {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'بريد إلكتروني أو كلمة مرور غير صحيحة' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'بريد إلكتروني أو كلمة مرور غير صحيحة' });
    }

    const token = generateToken(
      { id: user._id.toString(), email: user.email, role: user.role },
      process.env.JWT_SECRET,
      process.env.JWT_EXPIRES_IN || '7d'
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
      },
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0]?.message || 'بيانات غير صالحة' });
    }
    next(err);
  }
}

// ─── Get Profile ───
export async function getProfile(req, res, next) {
  try {
    const user = await User.findById(req.user.id).select('-password -resetCode -resetCodeExpires');
    if (!user) return res.status(404).json({ error: 'المستخدم غير موجود' });

    res.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

// ─── Forgot Password ───
export async function forgotPassword(req, res, next) {
  try {
    const { email } = forgotSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if email exists
      return res.json({ success: true, message: 'إذا كان البريد مسجلاً سيتم إرسال كود التحقق' });
    }

    // Generate 6-digit code
    const code = crypto.randomInt(100000, 999999).toString();
    user.resetCode = code;
    user.resetCodeExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    await sendResetCodeEmail(email, code, user.name);

    res.json({ success: true, message: 'تم إرسال كود التحقق إلى بريدك الإلكتروني' });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0]?.message || 'بيانات غير صالحة' });
    }
    next(err);
  }
}

// ─── Verify Code ───
export async function verifyCode(req, res, next) {
  try {
    const { email, code } = verifyCodeSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user || user.resetCode !== code) {
      return res.status(400).json({ error: 'كود التحقق غير صحيح' });
    }

    if (!user.resetCodeExpires || user.resetCodeExpires < new Date()) {
      return res.status(400).json({ error: 'انتهت صلاحية كود التحقق' });
    }

    res.json({ success: true, message: 'تم التحقق بنجاح' });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0]?.message || 'بيانات غير صالحة' });
    }
    next(err);
  }
}

// ─── Reset Password ───
export async function resetPassword(req, res, next) {
  try {
    const { email, code, newPassword } = resetPasswordSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user || user.resetCode !== code) {
      return res.status(400).json({ error: 'كود التحقق غير صحيح' });
    }

    if (!user.resetCodeExpires || user.resetCodeExpires < new Date()) {
      return res.status(400).json({ error: 'انتهت صلاحية كود التحقق' });
    }

    user.password = newPassword;
    user.resetCode = undefined;
    user.resetCodeExpires = undefined;
    await user.save();

    res.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح' });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0]?.message || 'بيانات غير صالحة' });
    }
    next(err);
  }
}
