import { useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '../api/auth.api';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { OtpInput } from '@/shared/components/ui/otp-input';
import { MaterialIcon } from '@/shared/components/ui/material-icon';

const registerSchema = z
  .object({
    fullname: z.string().min(1, 'Vui lòng nhập họ và tên'),
    email: z.string().min(1, 'Vui lòng nhập email').email('Email không hợp lệ'),
    password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
    confirmPassword: z.string().min(1, 'Vui lòng xác nhận mật khẩu'),
    terms: z.boolean().refine((v) => v === true, { message: 'Bạn cần đồng ý với điều khoản dịch vụ' })
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword']
  });

type FormValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  const [step, setStep] = useState<'register' | 'verify'>('register');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors }
  } = useForm<FormValues>({ resolver: zodResolver(registerSchema) });

  // Drives the progress bar decoration at the top of the form card — a
  // purely visual touch lifted from the original design.
  const watchedFields = useWatch({ control });
  const progress = useMemo(() => {
    const fields = ['fullname', 'email', 'password', 'confirmPassword'] as const;
    const filled = fields.filter((f) => Boolean(watchedFields?.[f])).length;
    return (filled / fields.length) * 100;
  }, [watchedFields]);

  const onRegisterSubmit = handleSubmit(async (values) => {
    setLoading(true);
    try {
      // Backend hiện chỉ nhận email + password (fullname chưa được BE hỗ trợ lưu)
      await authApi.register({ email: values.email, password: values.password });
      setEmail(values.email);
      setStep('verify');
      toast.success('Mã OTP đã được gửi đến email của bạn.');
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Đã có lỗi xảy ra, vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  });

  const onVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) return;
    setLoading(true);
    try {
      await authApi.verifyRegisterOtp(email, otp);
      toast.success('Xác thực thành công! Bạn có thể đăng nhập ngay.');
      navigate('/login');
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Mã OTP không đúng hoặc đã hết hạn.');
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[-5%] top-[-10%] size-[500px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] size-[400px] rounded-full bg-secondary/20 blur-[80px]" />
      </div>

      <main className="relative z-10 flex flex-grow items-center justify-center px-4 py-16">
        <div className="flex w-full max-w-[1100px] flex-col items-center gap-10 md:flex-row">
          <div className="hidden w-1/2 flex-col gap-6 md:flex">
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                Sẵn sàng cho tương lai
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                Trải nghiệm <span className="text-primary">đỉnh cao công nghệ.</span>
              </h1>
              <p className="max-w-md text-muted-foreground">
                Tham gia cùng hàng nghìn khách hàng đang tin dùng TechZone cho mọi nhu cầu công nghệ
                điện thoại, laptop và phụ kiện.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-border/30 bg-card/70 p-4">
                <MaterialIcon name="speed" filled className="mb-2 text-primary" />
                <h3 className="text-sm font-bold text-foreground">Hiệu Năng Vượt Trội</h3>
                <p className="mt-1 text-xs text-muted-foreground">Phần cứng tối ưu cho tốc độ và độ tin cậy.</p>
              </div>
              <div className="rounded-xl border border-border/30 bg-card/70 p-4">
                <MaterialIcon name="security" filled className="mb-2 text-primary" />
                <h3 className="text-sm font-bold text-foreground">Bảo Mật Phần Cứng</h3>
                <p className="mt-1 text-xs text-muted-foreground">Mã hóa cấp độ quân sự trên mọi thiết bị.</p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-md md:w-1/2">
            <div className="relative space-y-6 overflow-hidden rounded-xl border border-border/30 bg-card p-8 shadow-xl">
              {step === 'register' && (
                <div className="absolute left-0 top-0 h-1 w-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {step === 'verify' ? (
                <>
                  <div className="space-y-1 text-center">
                    <h2 className="text-2xl font-semibold text-foreground">Xác nhận mã OTP</h2>
                    <p className="text-sm text-muted-foreground">
                      Nhập mã 6 số đã được gửi đến <span className="font-medium text-foreground">{email}</span>
                    </p>
                  </div>
                  <form className="space-y-5" onSubmit={onVerifySubmit}>
                    <OtpInput value={otp} onChange={setOtp} />
                    <Button className="w-full" type="submit" disabled={otp.length !== 6 || loading}>
                      {loading && <Loader2 className="size-4 animate-spin" />}
                      Xác nhận
                    </Button>
                    <button
                      type="button"
                      onClick={() => { setStep('register'); setOtp(''); }}
                      className="block w-full text-center text-sm text-muted-foreground transition hover:text-foreground"
                    >
                      Quay lại đăng ký
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-semibold text-foreground">Tạo tài khoản</h2>
                    <p className="text-sm text-muted-foreground">Bắt đầu hành trình của bạn với TechZone ngay hôm nay.</p>
                  </div>

                  <form className="space-y-4" onSubmit={onRegisterSubmit}>
                    <div className="space-y-1.5">
                      <Label htmlFor="fullname">Họ và Tên</Label>
                      <div className="relative">
                        <MaterialIcon
                          name="person"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground"
                        />
                        <Input id="fullname" className="pl-10" placeholder="Nguyễn Văn A" {...register('fullname')} />
                      </div>
                      {errors.fullname && <p className="text-xs text-destructive">{errors.fullname.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <MaterialIcon
                          name="mail"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground"
                        />
                        <Input id="email" className="pl-10" placeholder="name@techzone.vn" {...register('email')} />
                      </div>
                      {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="password">Mật khẩu</Label>
                      <div className="relative">
                        <MaterialIcon
                          name="lock"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground"
                        />
                        <Input
                          id="password"
                          className="pl-10 pr-10"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          {...register('password')}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                        >
                          <MaterialIcon name={showPassword ? 'visibility_off' : 'visibility'} className="text-base" />
                        </button>
                      </div>
                      {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
                      <div className="relative">
                        <MaterialIcon
                          name="security"
                          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-muted-foreground"
                        />
                        <Input
                          id="confirmPassword"
                          className="pl-10"
                          type="password"
                          placeholder="••••••••"
                          {...register('confirmPassword')}
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
                      )}
                    </div>

                    <div className="flex items-start gap-2 pt-1">
                      <input
                        id="terms"
                        type="checkbox"
                        className="mt-1 size-4 rounded border-border text-primary focus:ring-primary/20"
                        {...register('terms')}
                      />
                      <label htmlFor="terms" className="text-xs leading-relaxed text-muted-foreground">
                        Tôi đồng ý với <a className="text-primary hover:underline" href="#">Điều khoản dịch vụ</a> và{' '}
                        <a className="text-primary hover:underline" href="#">Chính sách bảo mật</a>.
                      </label>
                    </div>
                    {errors.terms && <p className="text-xs text-destructive">{errors.terms.message}</p>}

                    <Button
                      type="submit"
                      disabled={loading}
                      className="flex w-full items-center justify-center gap-2 py-6 font-bold shadow-md"
                    >
                      {loading && <Loader2 className="size-4 animate-spin" />}
                      Tạo tài khoản
                      <MaterialIcon name="arrow_forward" className="text-lg" />
                    </Button>
                  </form>

                  <p className="text-center text-sm text-muted-foreground">
                    Đã có tài khoản?{' '}
                    <Link to="/login" className="font-bold text-primary hover:underline">
                      Đăng nhập
                    </Link>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
