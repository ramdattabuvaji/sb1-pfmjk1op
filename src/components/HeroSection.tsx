import { Play, ChevronDown } from 'lucide-react';

interface MovieCard {
  platform: string;
  image: string;
}

export default function HeroSection() {

  const movieCards: MovieCard[] = [
    {
      platform: 'Trending On Netflix',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&h=900&fit=crop'
    },
    {
      platform: 'Trending On JioHotstar',
      image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=600&h=900&fit=crop'
    },
    {
      platform: 'Trending On Prime Video',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=900&fit=crop'
    }
  ];

  return (
    <div className="relative bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] pt-32 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {movieCards.map((card, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,0,0,0.3)] cursor-pointer"
            >
              <div className="aspect-[2/3] relative">
                <img
                  src={card.image}
                  alt={card.platform}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-semibold">{card.platform}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Make your own watchlist
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF0000] to-[#E50914]">
              for movies & TV shows
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-8">
            Discover trending content across all your streaming platforms
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-4xl mx-auto bg-[#1a1a1a] p-8 rounded-2xl border border-gray-800 shadow-2xl">
          <div className="flex-1 w-full">
            <div className="relative">
              <select className="w-full bg-[#0a0a0a] text-white px-6 py-4 rounded-xl border border-gray-700 hover:border-[#FF0000] transition-all duration-300 appearance-none cursor-pointer focus:outline-none focus:border-[#FF0000] focus:ring-2 focus:ring-[#FF0000]/20">
                <option>Select Genre e.g. Mystry Thriller</option>
                <option>Action</option>
                <option>Comedy</option>
                <option>Drama</option>
                <option>Horror</option>
                <option>Romance</option>
                <option>Sci-Fi</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="relative">
              <select className="w-full bg-[#0a0a0a] text-white px-6 py-4 rounded-xl border border-gray-700 hover:border-[#FF0000] transition-all duration-300 appearance-none cursor-pointer focus:outline-none focus:border-[#FF0000] focus:ring-2 focus:ring-[#FF0000]/20">
                <option>Select Language e.g. Hindi</option>
                <option>English</option>
                <option>Tamil</option>
                <option>Telugu</option>
                <option>Malayalam</option>
                <option>Kannada</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <button className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center hover:bg-[#E50914] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(255,0,0,0.5)] shrink-0">
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
