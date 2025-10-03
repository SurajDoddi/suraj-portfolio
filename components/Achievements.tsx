import { achievements } from "@/lib/data";
import { Trophy, Star } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Achievements</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className="glass rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-[1.03] group"
              style={{
                opacity: 0,
                animation: `fade-in 0.6s ease-out forwards ${index * 100}ms`,
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl group-hover:scale-110 transition-transform">
                  {index === 0 ? (
                    <Star className="w-6 h-6 text-white" />
                  ) : (
                    <Trophy className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-purple-400 mb-1">
                    {achievement.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {achievement.title}
                  </h3>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
