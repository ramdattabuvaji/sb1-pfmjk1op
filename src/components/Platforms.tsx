interface Platform {
  name: string;
  logoUrl?: string;
}

export default function Platforms() {
  const platforms: Platform[] = [
    { name: 'Netflix', logoUrl:'https://nasanmedical.com/demos/moovi/assets/netflix.png' },
    { name: 'Prime Video', logoUrl: 'https://nasanmedical.com/demos/moovi/assets/prime.png' },
    { name: 'JioHotstar', logoUrl: 'https://nasanmedical.com/demos/moovi/assets/hotstar.png' },
    { name: 'SonyLIV', logoUrl: 'https://nasanmedical.com/demos/moovi/assets/liv.png' },
    { name: 'Zee5', logoUrl: 'https://nasanmedical.com/demos/moovi/assets/z5.png' },
    { name: 'Apple TV+', logoUrl: 'https://nasanmedical.com/demos/moovi/assets/appletv.png' }
  ];

  return (
    <div className="py-20 bg-[#000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[40px] font-semibold text-center text-white mb-16">
          Other Streaming Platforms
        </h2>

        <div className="overflow-x-auto pb-4 scrollbar-hide snap-x">
          <div className="flex gap-5 justify-center min-w-max px-4">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[250px] h-[133px] bg-[#000000] rounded-[12px] border border-[rgba(255,255,255,0.1)] flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out hover:scale-[1.08] hover:-translate-y-2 hover:border-[#FF0000] hover:shadow-[0_8px_24px_rgba(255,0,0,0.3)] shadow-[0_4px_12px_rgba(0,0,0,0.5)] snap-start"
                style={{
                  backgroundImage: platform.logoUrl ? `url(${platform.logoUrl})` : 'none',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                {!platform.logoUrl && (
                  <span className="text-white text-lg font-medium">{platform.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
          scroll-behavior: smooth;
        }
        .snap-x {
          scroll-snap-type: x mandatory;
        }
        .snap-start {
          scroll-snap-align: start;
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .scrollbar-hide > div {
            justify-content: flex-start;
          }
        }
        @media (max-width: 767px) {
          .scrollbar-hide > div {
            justify-content: flex-start;
          }
        }
        @media (min-width: 1024px) {
          .scrollbar-hide > div {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}
