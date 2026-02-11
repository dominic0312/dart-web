'use client';

import { Button } from './UI/Button';
import { Smartphone, MapPin, Zap, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-950"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(102,126,234,0.1)_0%,transparent_70%)]"></div>
      
      {/* 网格背景 */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(102,126,234,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(102,126,234,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex flex-col items-center text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Logo 区域 */}
          <div className="mb-10 animate-float">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl gradient-border flex items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/30">
                <MapPin className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
              </div>
            </div>
          </div>

          {/* 标题 - 更感性的文案 */}
          <h1 className="mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="gradient-text">扎个飞镖</span>
          </h1>
          
          <p className="mb-8 max-w-xl text-lg sm:text-xl text-slate-400">
            告诉我明天去哪玩
          </p>

          {/* 刺激感性的标签 */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              { icon: Zap, text: '说走就走' },
              { icon: MapPin, text: '未知才刺激' },
              { icon: Zap, text: '一键出发' },
              { icon: MapPin, text: '打破常规' },
            ].map((item, index) => (
              <div 
                key={index}
                className="glass-card rounded-full px-5 py-2 text-sm sm:text-base flex items-center gap-2 text-purple-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="h-4 w-4" />
                {item.text}
              </div>
            ))}
          </div>

          {/* 下载按钮 */}
          <a 
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-xl shadow-lg hover:bg-primary-700 transition-all duration-200 hover:shadow-xl animate-pulse-glow"
          >
            <Smartphone className="h-5 w-5" />
            下载 Android App
          </a>

          {/* 副标题 */}
          <p className="mt-10 text-sm sm:text-base text-slate-500 max-w-md">
            别让生活把你困在一个地方<br/>
            飞镖一扎，精彩即刻启程
          </p>
        </div>
      </div>

      {/* 底部装饰 */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent"></div>
    </section>
  );
}
