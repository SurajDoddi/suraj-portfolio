"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, Award, Code } from "lucide-react";

const stats = [
  {
    icon: Code,
    value: 1000000,
    suffix: "+",
    label: "Records Processed",
    description: "Enterprise-scale data pipelines",
  },
  {
    icon: TrendingUp,
    value: 92,
    suffix: "%",
    label: "ML Accuracy",
    description: "Sentiment classification model",
  },
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "Users Impacted",
    description: "Across multiple projects",
  },
  {
    icon: Award,
    value: 45,
    suffix: "%",
    label: "Performance Boost",
    description: "Data processing optimization",
  },
];

function useCountUp(end: number, duration: number = 2000, isVisible: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuad = (t: number) => t * (2 - t);
      const currentCount = Math.floor(startValue + (end - startValue) * easeOutQuad(progress));

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, isVisible]);

  return count;
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 bg-gradient-to-br from-primary-600 via-purple-600 to-pink-600 animate-gradient"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Impact by Numbers</h2>
          <p className="text-white/90 text-lg">Measurable results that matter</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} isVisible={isVisible} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  isVisible,
  delay,
}: {
  stat: typeof stats[0];
  isVisible: boolean;
  delay: number;
}) {
  const count = useCountUp(stat.value, 2000, isVisible);
  const Icon = stat.icon;

  return (
    <div
      className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center transform transition-all hover:scale-105 hover:bg-white/20"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `all 0.6s ease-out ${delay}ms`,
      }}
    >
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-white/20 rounded-lg">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="text-5xl font-bold text-white mb-2">
        {count.toLocaleString()}
        {stat.suffix}
      </div>
      <div className="text-xl font-semibold text-white mb-2">{stat.label}</div>
      <div className="text-sm text-white/80">{stat.description}</div>
    </div>
  );
}


