"use client";

import { useConnection } from "wagmi";
import { ZERO_ADDRESS } from "@/features/common/constants";
import { useReadLotteryContracts } from "@/features/lotteries/api/use-read-lottery-contracts";

export const LotteryContractDetails = () => {
  const { isConnected } = useConnection();
  const { data, isLoading, isError, error, isEnabled } =
    useReadLotteryContracts();

  if (!isConnected) {
    return <NotConnectedView />;
  }

  if (!isEnabled) {
    return <NotEnabledView />;
  }

  if (isLoading) {
    return <LoadingView />;
  }

  if (isError || !data) {
    return <ErrorView error={error} />;
  }

  const [
    entranceFee,
    recentWinner,
    raffleState,
    numberOfPlayers,
    lastTimeStamp,
    interval,
  ] = data.map((result) => result.result);

  const entranceFeeInEth = Number(entranceFee) / 1e18;
  const isRaffleOpen = Number(raffleState) === 0;
  const numPlayers = Number(numberOfPlayers);
  const intervalSeconds = Number(interval);
  const lastTimestampSeconds = Number(lastTimeStamp);

  const formatAddress = (address: string) => {
    if (!address || address === ZERO_ADDRESS) {
      return "No winner yet";
    }
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTimeRemaining = () => {
    const now = Math.floor(Date.now() / 1000);
    const nextDrawTime = lastTimestampSeconds + intervalSeconds;
    const timeRemaining = nextDrawTime - now;

    if (timeRemaining <= 0) {
      return "Drawing soon...";
    }

    const hours = Math.floor(timeRemaining / 3600);
    const minutes = Math.floor((timeRemaining % 3600) / 60);
    const seconds = timeRemaining % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  };

  return (
    <div className="card-hover h-full animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
      <div className="mb-6 flex items-center gap-2">
        <div className="rounded-lg bg-purple-100 p-2">
          <svg
            className="h-6 w-6 text-purple-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <title>Lottery Contract</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h2 className="font-semibold text-gray-900 text-xl">Lottery Details</h2>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl bg-linear-to-br from-purple-50 via-indigo-50 to-purple-50 p-6 shadow-inner">
          <p className="mb-2 font-medium text-gray-600 text-sm uppercase tracking-wide">
            Entrance Fee
          </p>
          <div className="flex items-baseline gap-2">
            <p className="bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text font-bold text-4xl text-transparent">
              {entranceFeeInEth.toFixed(4)}
            </p>
            <p className="font-semibold text-gray-600 text-xl">ETH</p>
          </div>
        </div>

        <div className="rounded-xl border-2 border-gray-100 bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`h-3 w-3 rounded-full ${
                  isRaffleOpen ? "animate-pulse bg-green-500" : "bg-yellow-500"
                }`}
              />
              <span className="font-medium text-gray-700 text-sm">Status</span>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-semibold text-xs ${
                isRaffleOpen
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {isRaffleOpen ? "🟢 Open" : "🔄 Calculating"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-linear-to-br from-blue-50 to-cyan-50 p-4">
            <div className="mb-1 flex items-center gap-1">
              <span className="text-xl">👥</span>
              <p className="font-medium text-gray-600 text-xs uppercase tracking-wide">
                Players
              </p>
            </div>
            <p className="font-bold text-2xl text-blue-600">{numPlayers}</p>
          </div>

          <div className="rounded-lg bg-linear-to-br from-orange-50 to-amber-50 p-4">
            <div className="mb-1 flex items-center gap-1">
              <span className="text-xl">⏰</span>
              <p className="font-medium text-gray-600 text-xs uppercase tracking-wide">
                Next Draw
              </p>
            </div>
            <p className="font-bold text-orange-600 text-xl">
              {formatTimeRemaining()}
            </p>
          </div>
        </div>

        <div className="rounded-lg border-2 border-purple-100 bg-purple-50/50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-lg">🏆</span>
            <p className="font-medium text-purple-700 text-sm uppercase tracking-wide">
              Recent Winner
            </p>
          </div>
          <p className="font-mono text-gray-700 text-sm">
            {formatAddress(recentWinner?.toString() || "")}
          </p>
        </div>

        <button
          type="button"
          disabled={!isRaffleOpen}
          className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
        >
          {isRaffleOpen ? "🎫 Enter Lottery" : "⏳ Draw in Progress"}
        </button>
      </div>
    </div>
  );
};

const NotConnectedView = () => (
  <div className="card-hover h-full animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-purple-100 p-2">
          <svg
            className="h-6 w-6 text-purple-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <title>Lottery Contract</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h2 className="font-semibold text-gray-900 text-xl">Lottery Details</h2>
      </div>
      <div className="flex grow items-center justify-center rounded-lg bg-gray-50 p-4">
        <div className="text-center">
          <div className="mb-2 text-4xl">🎫</div>
          <p className="text-gray-600 text-sm">
            Connect your wallet to view lottery details
          </p>
        </div>
      </div>
    </div>
  </div>
);

const NotEnabledView = () => (
  <div className="card-hover h-full animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
    <div className="mb-4 flex items-center gap-2">
      <div className="rounded-lg bg-red-100 p-2">
        <svg
          className="h-6 w-6 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <title>Error</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="font-semibold text-gray-900 text-xl">Lottery Details</h2>
    </div>
    <div className="rounded-lg bg-red-50 p-4">
      <p className="font-medium text-red-800 text-sm">
        Lottery contract address is not defined for the current network
      </p>
    </div>
  </div>
);

const LoadingView = () => (
  <div className="card-hover h-full animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
    <div className="mb-4 flex items-center gap-2">
      <div className="rounded-lg bg-purple-100 p-2">
        <svg
          className="h-6 w-6 text-purple-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <title>Lottery Contract</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      </div>
      <h2 className="font-semibold text-gray-900 text-xl">Lottery Details</h2>
    </div>
    <div className="flex grow items-center justify-center rounded-lg bg-gray-50 p-4">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-purple-600 border-b-2"></div>
        <p className="text-gray-600">Loading lottery information...</p>
      </div>
    </div>
  </div>
);

const ErrorView = ({ error }: { error: Error | null }) => (
  <div className="card-hover h-full animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
    <div className="mb-4 flex items-center gap-2">
      <div className="rounded-lg bg-red-100 p-2">
        <svg
          className="h-6 w-6 text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <title>Error</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="font-semibold text-gray-900 text-xl">Lottery Details</h2>
    </div>
    <div className="rounded-lg bg-red-50 p-4">
      <p className="font-medium text-red-800 text-sm">
        Error loading contract data
      </p>
      <p className="mt-1 text-red-600 text-xs">
        {error?.message || "Unknown error occurred"}
      </p>
    </div>
  </div>
);
