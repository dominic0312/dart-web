'use client';

import { Button } from './UI/Button';
import { Download, Package, Smartphone, Rocket, Sparkles } from 'lucide-react';

export function DownloadSection() {
  return (
    <section className="py-20 sm:py-32 relative overflow-hidden">
      {/* 背景效果 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="gradient-border overflow-hidden rounded-3xl p-8 sm:p-12 md:p-16">
          {/* 背景渐变 */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-purple-900/50 to-slate-900/95"></div>
          
          <div className="relative flex flex-col items-center text-center">
            {/* 图标 */}
            <div className="mb-8 inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl glass-card">
              <Rocket className="h-10 w-10 sm:h-12 sm:w-12 text-purple-400" />
            </div>
            
            {/* 标题 */}
            <h2 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="gradient-text">别等了，出发吧</span>
            </h2>
            
            {/* 感性描述 */}
            <p className="mb-10 max-w-xl text-lg sm:text-xl text-slate-400">
              明天的事明天再说<br/>
              今天，先让飞镖带你去个有意思的地方
            </p>
            
            {/* 下载按钮 */}
            <Button 
              size="lg"
              className="group mb-8"
              onClick={() => window.open('#', '_blank')}
            >
              <Sparkles className="h-6 w-6" />
              立刻启程
              <Rocket className="h-6 w-6 transition-transform group-hover:-translate-y-1" />
            </Button>
            
            {/* 简短信息 */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              {[
                { icon: Sparkles, text: '免费' },
                { icon: Sparkles, text: '无广告' },
                { icon: Sparkles, text: '立刻可用' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-purple-400" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
