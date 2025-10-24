export const MainHeader = () => {
  return (
    <header className="bg-white/95 shadow-lg backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text font-bold text-4xl text-transparent">
              🎰 Lottery DApp
            </h1>
            <p className="mt-2 text-gray-600 text-sm">
              Decentralized lottery powered by smart contracts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 animate-pulse rounded-full bg-green-500"></div>
            <span className="text-gray-600 text-sm">Live</span>
          </div>
        </div>
      </div>
    </header>
  );
};
