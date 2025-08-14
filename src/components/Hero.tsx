import React from 'react';
import { ArrowDown, BirdIcon, DownloadIcon, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-6">
            <MessageCircle className="w-4 h-4 mr-2" />
            Join the Conversation Revolution
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-6 animate-slide-up">
          Gossip Bird Live App
        </h1>
        
        <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up delay-200">
          Gossip Bird is a live streaming where users can broadcast, watch, and connect through voice, video, and games.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up delay-400">
          <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105">
            <span className="flex items-center">
              Download Now
              <DownloadIcon className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </span>
          </button>
          
          <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
            Watch Live
          </button>
        </div>

        <div className="animate-bounce">
          <BirdIcon className="w-6 h-6 mx-auto text-white/60" />
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-float ${
              i % 4 === 0 ? 'w-3 h-3 bg-blue-400/30' :
              i % 4 === 1 ? 'w-2 h-2 bg-purple-400/25' :
              i % 4 === 2 ? 'w-4 h-4 bg-pink-400/20' :
              'w-2 h-2 bg-white/20'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;