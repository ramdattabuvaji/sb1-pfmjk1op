import { LayoutGrid, SearchCheck, BookmarkCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface USP {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function USPSection() {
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

  const usps: USP[] = [
    {
      icon: <LayoutGrid className="w-12 h-12" />,
      title: 'One Place',
      description: 'Get Personalised Recommendations through all streaming platforms'
    },
    {
      icon: <SearchCheck className="w-12 h-12" />,
      title: 'One Search',
      description: 'Never Go Back & Forth between streaming platforms and IMDB'
    },
    {
      icon: <BookmarkCheck className="w-12 h-12" />,
      title: 'One Watchlist',
      description: 'Create a single watchlist as per genre, language and Ratings'
    }
  ];

  return (
    <div ref={sectionRef} className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
          Why Choose <span className="text-[#FF0000]">Moovi.ai?</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {usps.map((usp, index) => (
            <div
              key={index}
              className={`bg-[#1a1a1a] p-8 rounded-2xl border-2 border-gray-800 hover:border-[#FF0000] transition-all duration-500 hover:transform hover:scale-105 hover:shadow-[0_0_40px_rgba(255,0,0,0.2)] group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              <div className="text-[#FF0000] mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {usp.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">{usp.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
