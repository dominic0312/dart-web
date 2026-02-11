import { MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-900/50 py-10 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          {/* Logo */}
          <div className="flex items-center gap-3 text-xl font-bold">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <span className="gradient-text">飞镖出行</span>
          </div>
          
          {/* 链接 */}
          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm text-slate-500">
            <a href="#" className="hover:text-purple-400 transition-colors">
              隐私政策
            </a>
            <a href="#" className="hover:text-purple-400 transition-colors">
              用户协议
            </a>
          </div>
          
          {/* 版权 */}
          <div className="text-xs text-slate-600">
            © 2024 飞镖出行 · 扎个飞镖，出发
          </div>
        </div>
      </div>
    </footer>
  );
}
