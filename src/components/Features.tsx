import React from 'react';
import { MessageCircle, Users, Zap, Shield, Heart, Sparkles } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "24×7 Live Streaming",
      description: "Broadcast your moments anytime and connect with viewers across the globe.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: Users,
      title: "Interactive Voice & Video Chat",
      description: "Enjoy seamless, high-quality conversations with friends and new people.",
      gradient: "from-purple-500 to-pink-400"
    },
    {
      icon: Zap,
      title: "Global Connection Filters",
      description: "Choose your preferred region and connect with people from anywhere in the world.",
      gradient: "from-yellow-500 to-orange-400"
    },
    {
      icon: Shield,
      title: "Virtual Gifts & Rewards",
      description: "Send and receive fun, interactive gifts to make every interaction memorable.",
      gradient: "from-green-500 to-teal-400"
    },
    {
      icon: Heart,
      title: "Live Games & Shows",
      description: "Participate in exciting games and watch entertaining live events in real time.",
      gradient: "from-red-500 to-pink-400"
    },
    {
      icon: Sparkles,
      title: "Secure & Safe Platform",
      description: "Your privacy and safety come first with our advanced security measures.",
      gradient: "from-indigo-500 to-purple-400"
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent)] pointer-events-none"></div>
      
      {/* Animated geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute opacity-20 ${
              i % 3 === 0 ? 'w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-400 rotate-45' :
              i % 3 === 1 ? 'w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full' :
              'w-10 h-2 bg-gradient-to-r from-yellow-500 to-orange-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              transform: `rotate(${Math.random() * 360}deg)`
            }}
          ></div>
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            Revolutionary Features
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
           Experience a whole new way to connect, share, and engage — all in one app.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm border border-slate-600/20 hover:border-slate-500/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.gradient} p-3 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur"></div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;