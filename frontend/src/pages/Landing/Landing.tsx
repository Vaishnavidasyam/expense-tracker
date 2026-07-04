import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Zap,
  PieChart,
  CheckCircle2,
  Globe,
  Smartphone,
  ChevronRight,
  Target,
  Layout,
  Star,
} from "lucide-react";

import ThemeToggle from "../../components/ui/ThemeToggle";
import logo from "../../assets/images/budget.png";

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-primary/30 overflow-x-hidden font-sans transition-colors duration-500">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-border transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div
              className="flex items-center gap-3 group cursor-pointer"
              onClick={() => navigate("/")}
            >
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:rotate-6 transition-all duration-300 overflow-hidden">
                <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                SpendWise
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8 font-bold text-text-secondary">
              <a
                href="#features"
                className="hover:text-primary transition-colors text-sm"
              >
                Features
              </a>
              <a
                href="#security"
                className="hover:text-primary transition-colors text-sm"
              >
                Security
              </a>
              <ThemeToggle />
              <div className="h-6 w-[1px] bg-border" />
              <Link
                to="/login"
                className="hover:text-primary transition-colors text-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all shadow-lg shadow-primary/20 active:scale-95 flex items-center gap-2 group text-sm font-bold"
              >
                Register
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mobile View */}
            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />
              <Link to="/login" className="text-primary font-bold text-sm">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black mb-8 shadow-sm"
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="uppercase tracking-widest">
                The #1 Rated Finance App for 2026
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 leading-[1] text-text-primary"
            >
              Master Your Money
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary">
                With Confidence.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
            >
              SpendWise is the ultimate premium finance platform. Get bank-grade
              security, AI-powered insights, and beautiful analytics to grow
              your wealth effortlessly.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-24"
            >
              <Link
                to="/register"
                className="w-full sm:w-auto px-10 py-5 bg-primary text-white rounded-3xl font-black text-xl hover:bg-primary-hover transition-all shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 group active:scale-95"
              >
                Get Started{" "}
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-bg-primary">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-text-primary leading-tight">
              Built for the future of finance
            </h2>
            <p className="text-xl text-text-secondary font-medium leading-relaxed">
              Everything you need to manage, track, and grow your money in one
              beautiful interface.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8 text-amber-500" />,
                title: "AI Insights",
                desc: "Predictive analytics that help you identify spending leaks and save more each month.",
              },
              {
                icon: <Shield className="w-8 h-8 text-primary" />,
                title: "Bank-grade Security",
                desc: "Your data is encrypted with 256-bit AES protocols. We prioritize your privacy above all.",
              },
              {
                icon: <PieChart className="w-8 h-8 text-secondary" />,
                title: "Advanced Analytics",
                desc: "Beautifully visualized breakdowns of every penny you spend, categorized automatically.",
              },
              {
                icon: <Smartphone className="w-8 h-8 text-blue-500" />,
                title: "Seamless Sync",
                desc: "Real-time synchronization across all your devices. Access your data anytime, anywhere.",
              },
              {
                icon: <Target className="w-8 h-8 text-rose-500" />,
                title: "Goal Management",
                desc: "Set and track financial goals with automated milestones and smart notifications.",
              },
              {
                icon: <Layout className="w-8 h-8 text-emerald-600" />,
                title: "Premium UI",
                desc: "A cluttered-free, award-winning interface designed for clarity and ease of use.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="p-10 rounded-[2.5rem] border border-border bg-surface/30 hover:bg-surface hover:shadow-2xl hover:shadow-primary/10 transition-all group"
              >
                <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-text-primary">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed text-lg font-medium">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section
        id="security"
        className="py-24 bg-bg-secondary transition-colors duration-500"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <img
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
                  alt="Financial Security"
                  className="relative w-full h-auto rounded-[3rem] shadow-2xl border-8 border-surface filter brightness-[0.95] dark:brightness-[0.8] transition-all duration-500"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-10 order-1 lg:order-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-text-primary mb-6">
                  Your data is safe.
                  <br />
                  <span className="text-primary">Period.</span>
                </h2>
                <p className="text-xl text-text-secondary font-medium leading-relaxed">
                  We employ the latest security technologies to ensure your
                  financial information is protected. We are fully compliant
                  with global financial regulations.
                </p>
              </div>
              <div className="space-y-6">
                {[
                  "End-to-end 256-bit AES encryption",
                  "Regular third-party security audits",
                  "Biometric authentication on mobile",
                  "Zero-knowledge architecture",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 text-lg font-bold text-text-primary"
                  >
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <CheckCircle2 size={16} strokeWidth={3} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-border bg-surface transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 overflow-hidden">
                <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-text-primary">
                SpendWise
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-10 text-text-secondary font-bold">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contact
              </a>
            </div>

            <div className="flex items-center gap-6 text-text-secondary font-bold">
              <Globe className="w-5 h-5" />
              <span className="text-sm uppercase tracking-widest">
                English (US)
              </span>
            </div>
          </div>
          <div className="mt-12 text-center text-text-secondary font-medium text-sm">
            © 2026 SpendWise Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
