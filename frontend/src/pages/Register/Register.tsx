import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Mail,
  Lock,
  User,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Shield,
  Globe,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import ThemeToggle from "../../components/ui/ThemeToggle";
import logo from "../../assets/images/budget.png";

const Register: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ name: string; email: string; gender: 'male' | 'female' | 'other'; password?: string }>();
  const { register: signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<{
    name: string;
    email: string;
    gender: 'male' | 'female' | 'other';
    password?: string;
  }> = async (data) => {
    setLoading(true);
    setError(null);
    try {
      await signUp(data.name, data.email, data.gender);
      // AuthProvider will set the user and trigger the useEffect redirect
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex font-sans overflow-hidden transition-colors duration-500">
      <div className="fixed right-5 top-5 z-50 rounded-full bg-surface/80 p-1.5 backdrop-blur-xl border border-border shadow-premium">
        <ThemeToggle />
      </div>

      {/* Left Side: Visual/Content */}
      <div className="hidden lg:flex w-1/2 premium-gradient relative overflow-hidden items-center justify-center p-20">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none text-white">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M0 0 L100 0 L100 100 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="relative z-10 text-white max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-10 overflow-hidden">
              <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-5xl font-black mb-8 leading-tight text-white">
              Join The Future Of Finance Tracking.
            </h1>
            <p className="text-white/80 text-xl font-medium leading-relaxed mb-12">
              Create your account in seconds and join over 10,000 users who
              trust SpendWise for their financial clarity.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: <CheckCircle2 className="w-6 h-6" />,
                  text: "Unlimited accounts and goals",
                },
                {
                  icon: <Shield className="w-6 h-6" />,
                  text: "Secure data synchronization",
                },
                {
                  icon: <BarChart3 className="w-6 h-6" />,
                  text: "AI-powered budget forecasting",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 text-white font-bold"
                >
                  <div className="p-2 bg-white/10 rounded-xl">{item.icon}</div>
                  {item.text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating Abstract Shapes */}
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute top-[10%] right-[-5%] w-[30%] h-[30%] bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-surface lg:rounded-l-[4rem] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.05)] relative z-10 transition-colors duration-500">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full"
        >
          <div className="text-center mb-12">
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-2.5 mb-8"
            >
              <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 overflow-hidden">
                <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                SpendWise
              </span>
            </Link>
            <h2 className="text-4xl font-black text-text-primary mb-3 tracking-tight">
              Create Account
            </h2>
            <p className="text-text-secondary font-bold text-lg">
              Enter your details to access your account
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 p-4 bg-danger/10 border border-danger/20 text-danger rounded-2xl text-sm font-bold flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-danger animate-pulse"></div>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-black text-text-secondary mb-2.5 ml-1">
                Full Name
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                <input
                  {...register("name", { required: "Full name is required" })}
                  type="text"
                  autoComplete="name"
                  className="w-full pl-12 pr-5 py-4 bg-bg-secondary border-2 border-border rounded-2xl focus:outline-none focus:border-primary focus:bg-surface transition-all font-bold placeholder:text-text-secondary/50 text-text-primary"
                  placeholder="John Doe"
                />
              </div>
              {errors.name && (
                <p className="mt-2 text-xs text-danger font-bold ml-1">
                  {errors.name.message as string}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-black text-text-secondary mb-2.5 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  autoComplete="email"
                  className="w-full pl-12 pr-5 py-4 bg-bg-secondary border-2 border-border rounded-2xl focus:outline-none focus:border-primary focus:bg-surface transition-all font-bold placeholder:text-text-secondary/50 text-text-primary"
                  placeholder="name@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-xs text-danger font-bold ml-1">
                  {errors.email.message as string}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-black text-text-secondary mb-2.5 ml-1">
                Gender
              </label>
              <div className="flex gap-4">
                {[
                  { id: 'female', label: 'Female' },
                  { id: 'male', label: 'Male' },
                  { id: 'other', label: 'Other' }
                ].map((g) => (
                  <label key={g.id} className="flex-1">
                    <input
                      {...register("gender", { required: "Gender is required" })}
                      type="radio"
                      value={g.id}
                      className="sr-only peer"
                    />
                    <div className="w-full text-center py-3 bg-bg-secondary border-2 border-border rounded-xl cursor-pointer peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-all font-bold text-sm text-text-secondary">
                      {g.label}
                    </div>
                  </label>
                ))}
              </div>
              {errors.gender && (
                <p className="mt-2 text-xs text-danger font-bold ml-1">
                  {errors.gender.message as string}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-black text-text-secondary mb-2.5 ml-1">
                Password
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                <input
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  type="password"
                  autoComplete="new-password"
                  className="w-full pl-12 pr-5 py-4 bg-bg-secondary border-2 border-border rounded-2xl focus:outline-none focus:border-primary focus:bg-surface transition-all font-bold placeholder:text-text-secondary/50 text-text-primary"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="mt-2 text-xs text-danger font-bold ml-1">
                  {errors.password.message as string}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 py-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="w-5 h-5 mt-0.5 rounded-lg border-2 border-border text-primary focus:ring-primary transition-all cursor-pointer bg-bg-secondary"
              />
              <label
                htmlFor="terms"
                className="text-sm font-bold text-text-secondary cursor-pointer"
              >
                I agree to the{" "}
                <a href="#" className="text-primary hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-primary hover:underline">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-primary text-white rounded-[2rem] font-black text-xl hover:bg-primary-hover transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 group active:scale-95 disabled:opacity-70 disabled:pointer-events-none"
            >
              {loading ? (
                <Loader2 className="w-7 h-7 animate-spin" />
              ) : (
                <>
                  Get Started{" "}
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10">
            <div className="relative mb-8 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-border"></div>
              </div>
              <span className="relative px-6 bg-surface text-sm font-black text-text-secondary uppercase tracking-widest">
                Or Sign Up With
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 py-4 border-2 border-border rounded-2xl hover:bg-bg-secondary transition-all font-black text-text-primary active:scale-95">
                <img
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  className="w-5 h-5"
                />{" "}
                Google
              </button>
              <button className="flex items-center justify-center gap-3 py-4 border-2 border-border rounded-2xl hover:bg-bg-secondary transition-all font-black text-text-primary active:scale-95">
                <Globe className="w-5 h-5 text-text-secondary" /> Web
              </button>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-text-secondary font-bold">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary hover:text-primary-hover transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
