import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';

interface Movie {
  rank: number;
  title: string;
  image: string;
}

export default function TopMovies() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const movies: Movie[] = [
    {
      rank: 1,
      title: 'Frankenstein',
      image: 'https://images.unsplash.com/photo-1574267432644-f610f5510adf?w=600&h=900&fit=crop'
    },
    {
      rank: 2,
      title: 'Kantara',
      image: 'https://images.unsplash.com/photo-1571847476716-e468689a9e85?w=600&h=900&fit=crop'
    },
    {
      rank: 3,
      title: 'Badlands',
      image: 'https://images.unsplash.com/photo-1568876694728-451bbf694b83?w=600&h=900&fit=crop'
    },
    {
      rank: 4,
      title: 'The Story of O',
      image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=600&h=900&fit=crop'
    },
    {
      rank: 5,
      title: 'Baramulla',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=900&fit=crop'
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft +
        (direction === 'left' ? -scrollAmount : scrollAmount);

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });

      setTimeout(() => {
        if (scrollContainerRef.current) {
          setCanScrollLeft(scrollContainerRef.current.scrollLeft > 0);
          setCanScrollRight(
            scrollContainerRef.current.scrollLeft <
              scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth
          );
        }
      }, 300);
    }
  };

  return (
    <div className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Browse new, popular and upcoming movies & TV shows
        </h2>
        <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">
          Top 10 movies this week
        </h3>
        <p className="text-lg text-gray-400 mb-12">
          Check out this week's most popular movies and find out where to watch them
        </p>

        <div className="relative group">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/80 hover:bg-[#FF0000] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
          )}

          <div
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto overflow-y-visible scrollbar-hide snap-x snap-mandatory py-16 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {movies.map((movie) => (
              <div
                key={movie.rank}
                className="flex-none w-72 snap-start group/card cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(255,0,0,0.7)]">
                  <div className="aspect-[2/3] relative">
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                    <div className="absolute top-4 left-4">
                      <div className="text-8xl font-black text-white/20 leading-none">
                        {movie.rank}
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="text-6xl font-black text-[#FF0000] mb-2 leading-none">
                        {movie.rank}
                      </div>
                      <h4 className="text-xl font-semibold text-white">{movie.title}</h4>
                    </div>

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center transform scale-0 group-hover/card:scale-100 transition-transform duration-300">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-black/80 hover:bg-[#FF0000] rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
