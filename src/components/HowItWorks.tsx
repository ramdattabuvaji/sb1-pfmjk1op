import { User, Sparkles, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Step {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function HowItWorks() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const steps: Step[] = [
    {
      number: '01',
      icon: <User className="w-10 h-10" />,
      title: 'Create Your Profile',
      description: 'Set your preferences for genres, languages, and streaming platforms'
    },
    {
      number: '02',
      icon: <Sparkles className="w-10 h-10" />,
      title: 'Get AI Recommendations',
      description: 'Our AI analyzes your taste and suggests perfect matches'
    },
    {
      number: '03',
      icon: <Play className="w-10 h-10" />,
      title: 'Watch Across Platforms',
      description: 'See where to watch and start streaming instantly'
    }
  ];

  return (
    <div ref={sectionRef} className="relative py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          How It Works
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
          Get personalized movie recommendations in three simple steps
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transition: 'all 0.6s ease-out',
                transitionDelay: `${index * 200}ms`
              }}
            >
              <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-gray-800 hover:border-[#FF0000] transition-all duration-300 hover:transform hover:scale-105 relative z-10">
                <div className="absolute -top-6 left-8 text-6xl font-bold text-[#FF0000] opacity-20">
                  {step.number}
                </div>

                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#FF0000] to-[#E50914] rounded-full flex items-center justify-center mb-6 text-white shadow-lg">
                    {step.icon}
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
