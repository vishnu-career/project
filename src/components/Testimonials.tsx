import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Content Creator",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "GossipBird transformed how I connect with my audience. The AI insights help me create more engaging content that truly resonates.",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "Community Manager",
      avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The privacy-first approach and smart conversation features make this the only platform I trust for building genuine communities.",
      rating: 5
    },
    {
      name: "Emily Watson",
      role: "Digital Nomad",
      avatar: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "I've found amazing connections worldwide through GossipBird. It's like having a local community wherever I travel.",
      rating: 5
    }
  ];

  return (
    <section className="py-32 bg-gradient-to-b from-indigo-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(168,85,247,0.1),transparent)] pointer-events-none"></div>
      
      {/* Floating testimonial elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`absolute ${
              i % 4 === 0 ? 'text-4xl' : i % 4 === 1 ? 'text-2xl' : i % 4 === 2 ? 'text-3xl' : 'text-xl'
            } opacity-10 text-white font-bold`}
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              animation: `float ${4 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              transform: `rotate(${(Math.random() - 0.5) * 30}deg)`
            }}
          >
            {['★', '♥', '✨', '💬', '🌟'][i % 5]}
          </div>
        ))}
        
        {/* Quote marks */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`quote-${i}`}
            className="absolute text-6xl opacity-5 text-purple-400 font-serif"
            style={{
              left: `${Math.random() * 85}%`,
              top: `${Math.random() * 85}%`,
              animation: `float ${5 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            {i % 2 === 0 ? '"' : '"'}
          </div>
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
            Voices from Our Flock
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover why millions of users choose GossipBird to connect, share, and grow their communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-700/40 backdrop-blur-sm border border-slate-600/20 hover:border-purple-500/40 transition-all duration-500 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <Quote className="w-8 h-8 text-purple-400 mb-6" />
                
                <p className="text-slate-300 text-lg leading-relaxed mb-8 group-hover:text-slate-200 transition-colors duration-300">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-purple-400/20 group-hover:ring-purple-400/40 transition-all duration-300"
                  />
                  <div>
                    <div className="font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                      {testimonial.name}
                    </div>
                    <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
            Share Your Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;