import React from "react";
import { Users, TrendingUp, Globe, Star } from "lucide-react";

const Community: React.FC = () => {
  const stats = [
    { value: "2.5M+", label: "Active Users", icon: Users },
    { value: "50M+", label: "Live Daily", icon: TrendingUp },
    { value: "150+", label: "Countries", icon: Globe },
    { value: "4.9/5", label: "User Rating", icon: Star },
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-slate-800 to-indigo-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Floating connection lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
            style={{
              width: `${100 + Math.random() * 200}px`,
              height: "2px",
              left: `${Math.random() * 80}%`,
              top: `${Math.random() * 80}%`,
              transform: `rotate(${Math.random() * 180}deg)`,
              animation: `float ${4 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}

        {/* Floating nodes */}
        {[...Array(12)].map((_, i) => (
          <div
            key={`node-${i}`}
            className={`absolute rounded-full ${
              i % 3 === 0
                ? "w-4 h-4 bg-blue-400/40"
                : i % 3 === 1
                ? "w-3 h-3 bg-purple-400/40"
                : "w-5 h-5 bg-pink-400/30"
            }`}
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              animation: `float ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent mb-6">
            Join Our Flock
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Be part of GossipBird Live — where every moment goes live, every
            voice is heard, and every connection counts.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center group hover:scale-110 transition-transform duration-300"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm flex items-center justify-center group-hover:from-blue-500/40 group-hover:to-purple-500/40 transition-all duration-300">
                  <Icon className="w-10 h-10 text-blue-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                  {stat.value}
                </div>
                <div className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Community Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-4xl font-bold text-white mb-6">
              Where Conversations
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                {" "}
                Soar
              </span>
            </h3>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Step into the vibrant world of GossipBird Live — where every voice
              finds a stage and every moment sparks a connection. Whether you’re
              streaming, chatting, or playing, you’re part of a community that
              thrives on real interactions.
            </p>
            <div className="space-y-4">
              <div className="flex items-center text-slate-300">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-4"></div>
                Instant Global Connections
              </div>
              <div className="flex items-center text-slate-300">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-4"></div>
                Smart Content Discovery
              </div>
              <div className="flex items-center text-slate-300">
                <div className="w-2 h-2 bg-pink-400 rounded-full mr-4"></div>
                Cross-cultural connection building
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-slate-600/30 p-8 hover:scale-105 transition-transform duration-500">
              <div className="h-full flex flex-col justify-center items-center text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">
                  Ready to Fly?
                </h4>
                <p className="text-slate-300 mb-6">
                  Join millions of users sharing their stories
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-110">
                  Join Now
                </button>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce delay-300"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-pink-400 rounded-full animate-bounce delay-700"></div>
            <div className="absolute top-1/2 -left-8 w-4 h-4 bg-blue-400 rounded-full animate-bounce delay-500"></div>
            <div className="absolute -top-2 left-1/2 w-5 h-5 bg-purple-400 rounded-full animate-bounce delay-900"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
