import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '../api/auth.api';
import { tokenStore } from '../store/token.store';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { OtpInput } from '@/shared/components/ui/otp-input';
import { MaterialIcon } from '@/shared/components/ui/material-icon';

const loginSchema = z.object({
  email: z.string().min(1, 'Vui lòng nhập email').email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
  remember: z.boolean().optional()
});

type FormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const [step, setStep] = useState<'login' | 'verify'>('login');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: zodResolver(loginSchema) });

  const onLoginSubmit = handleSubmit(async (values) => {
    setLoading(true);
    try {
      const response = await authApi.login({ email: values.email, password: values.password });
      const token = response.data?.token as string | undefined;
      if (token) {
        tokenStore.set(token);
        toast.success('Đăng nhập thành công.');
        navigate('/');
        return;
      }
      setEmail(values.email);
      setStep('verify');
      toast.success('Mã OTP đã được gửi đến email của bạn.');
    } catch (error: any) {
      const requiresOtp = Boolean(error?.response?.data?.requiresOtp);
      if (requiresOtp) {
        setEmail(error.response.data.email ?? values.email);
        setStep('verify');
        toast.info('Cần xác thực OTP. Vui lòng kiểm tra email.');
      } else {
        toast.error(error?.response?.data?.message ?? 'Đã có lỗi xảy ra, vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  });

  const onVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;
    setLoading(true);
    try {
      const response = await authApi.verifyLoginOtp(email, otp);
      tokenStore.set(response.data.token);
      toast.success('Đăng nhập thành công.');
      navigate('/');
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Mã OTP không đúng hoặc đã hết hạn.');
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-40">
        <div className="absolute right-[-10%] top-[-10%] size-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] size-[500px] rounded-full bg-secondary/20 blur-[100px]" />
      </div>

      <main className="relative z-10 flex flex-grow items-center justify-center px-4 py-16">
        <div className="w-full max-w-[480px]">
          {step === 'verify' ? (
            <div className="rounded-xl border border-border/30 bg-card p-8 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
              <div className="mb-8 text-center">
                <h1 className="mb-1 text-2xl font-semibold text-foreground">Xác nhận mã OTP</h1>
                <p className="text-sm text-muted-foreground">
                  Nhập mã 6 số đã được gửi đến <span className="font-medium text-foreground">{email}</span>
                </p>
              </div>
              <form className="space-y-5" onSubmit={onVerifySubmit}>
                <OtpInput value={otp} onChange={setOtp} />
                <Button className="w-full" type="submit" disabled={otp.length !== 6 || loading}>
                  {loading && <Loader2 className="size-4 animate-spin" />}
                  Xác nhận và đăng nhập
                </Button>
                <button
                  type="button"
                  onClick={() => { setStep('login'); setOtp(''); }}
                  className="block w-full text-center text-sm text-muted-foreground transition hover:text-foreground"
                >
                  Quay lại đăng nhập
                </button>
              </form>
            </div>
          ) : (
            <div className="rounded-xl border border-border/30 bg-card p-8 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
              <div className="mb-8 text-center">
                <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3">
                  <MaterialIcon name="bolt" filled className="text-3xl text-primary" />
                </div>
                <h1 className="mb-1 text-2xl font-semibold text-foreground">Chào mừng trở lại</h1>
                <p className="text-sm text-muted-foreground">Truy cập trang TechZone của bạn.</p>
              </div>

              <form className="space-y-5" onSubmit={onLoginSubmit}>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Địa chỉ Email</Label>
                  <div className="group relative">
                    <MaterialIcon
                      name="mail"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input id="email" className="h-12 pl-11" placeholder="name@techzone.vn" {...register('email')} />
                  </div>
                  {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
                      Quên mật khẩu?
                    </Link>
                  </div>
                  <div className="group relative">
                    <MaterialIcon
                      name="lock"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                      id="password"
                      className="h-12 pl-11 pr-11"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <MaterialIcon name={showPassword ? 'visibility_off' : 'visibility'} />
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                </div>

                <div className="flex items-center gap-2 px-0.5">
                  <input
                    id="remember"
                    type="checkbox"
                    className="size-5 cursor-pointer rounded border-border text-primary focus:ring-primary/20"
                    {...register('remember')}
                  />
                  <label htmlFor="remember" className="cursor-pointer select-none text-sm text-muted-foreground">
                    Ghi nhớ thiết bị này
                  </label>
                </div>

                <Button type="submit" disabled={loading} className="mt-1 w-full py-6 text-sm font-bold shadow-md">
                  {loading && <Loader2 className="size-4 animate-spin" />}
                  Đăng Nhập
                </Button>
              </form>

              <p className="mt-8 text-center text-sm text-muted-foreground">
                Chưa có tài khoản?{' '}
                <Link to="/register" className="font-bold text-primary hover:underline">
                  Đăng ký miễn phí
                </Link>
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
