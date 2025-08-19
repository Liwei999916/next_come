"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => router.push("/dashboard"), 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 to-yellow-300 flex relative overflow-hidden">
      {/* 背景融合渐变层 */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/70 via-transparent to-blue-500/70 z-0"></div>

      {/* TW字母logo区域 */}
      <div className="w-1/2 flex items-center justify-center relative z-10">
        <div className="relative text-center">
          <div className="text-9xl font-bold tracking-tighter animate-float">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
              T
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500 ml-4">
              W
            </span>
          </div>
          <p className="mt-4 text-xl text-white font-medium">
            The Future Platform
          </p>
        </div>
      </div>

      {/* 登录表单区域 */}
      <div className="w-1/2 flex items-center justify-center p-12 relative z-10">
        <div className="w-full max-w-md backdrop-blur-xl bg-white/20 rounded-2xl p-10 border-2 border-white/30 shadow-xl transition-all duration-500 hover:shadow-2xl hover:bg-white/30 group relative overflow-hidden">
          {/* 流动光效边框 */}
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 pointer-events-none transition-all duration-700 animate-border-pulse"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700 animate-glow-flow"></div>
          </div>

          {/* 原有内容保持不变 */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-10 border border-white/10 shadow-2xl relative overflow-hidden">
            {/* 科技感边框效果 */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 rounded-2xl pointer-events-none transition-all duration-700">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
            </div>

            {/* 发光效果层 */}
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/0 group-hover:bg-cyan-400/10 pointer-events-none transition-all duration-700"></div>

            {/* 表单内容保持不变 */}
            <h2 className="text-3xl font-bold text-white mb-2">欢迎回来</h2>
            <p className="text-white/80 mb-8">请登录您的账户</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  电子邮箱
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/30 border-2 border-white/40 rounded-lg text-white placeholder-white/60 focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  密码
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all ${
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                }`}
              >
                {isLoading ? "登录中..." : "登 录"}
              </button>
            </form>

            {/* 链接颜色调整 */}
            <div className="mt-6 text-center text-sm text-white/80">
              <a href="#" className="hover:text-yellow-300 transition-colors">
                忘记密码?
              </a>
              <span className="mx-2">•</span>
              <a href="#" className="hover:text-green-300 transition-colors">
                注册新账户
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 添加全局动画样式 */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(-12deg);
          }
          50% {
            transform: translateY(-20px) rotate(-12deg);
          }
        }
        @keyframes border-pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(34, 211, 238, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(34, 211, 238, 0);
          }
        }
        @keyframes glow-flow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-border-pulse {
          animation: border-pulse 2s infinite;
        }
        .animate-glow-flow {
          background-size: 200% 200%;
          animation: glow-flow 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
