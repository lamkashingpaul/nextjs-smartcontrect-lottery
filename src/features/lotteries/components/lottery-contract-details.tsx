"use client";

import { useConnection } from "wagmi";
import { useReadLotteryContract } from "@/features/lotteries/api/use-read-lottery-contract";

export const LotteryContractDetails = () => {
  const { isConnected } = useConnection();
  const {
    data: entranceFee,
    isLoading,
    isError,
    error,
    isEnabled,
  } = useReadLotteryContract({
    enabled: isConnected,
  });

  if (!isConnected) {
    return (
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
            <h2 className="font-semibold text-gray-900 text-xl">
              Lottery Details
            </h2>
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
  }

  if (!isEnabled) {
    return (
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
          <h2 className="font-semibold text-gray-900 text-xl">
            Lottery Details
          </h2>
        </div>
        <div className="rounded-lg bg-red-50 p-4">
          <p className="font-medium text-red-800 text-sm">
            Lottery contract address is not defined for the current network
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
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
          <h2 className="font-semibold text-gray-900 text-xl">
            Lottery Details
          </h2>
        </div>
        <div className="flex grow items-center justify-center rounded-lg bg-gray-50 p-4">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-purple-600 border-b-2"></div>
            <p className="text-gray-600">Loading lottery information...</p>
          </div>
        </div>
      </div>
    );
  }

  if (isError || entranceFee === undefined) {
    return (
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
          <h2 className="font-semibold text-gray-900 text-xl">
            Lottery Details
          </h2>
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
  }

  const entranceFeeInEth = Number(entranceFee) / 1e18;

  return (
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
      <div className="space-y-4">
        <div className="rounded-lg bg-linear-to-br from-purple-50 to-indigo-50 p-6">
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
        <button
          type="button"
          className="w-full rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
        >
          🎫 Enter Lottery
        </button>
      </div>
    </div>
  );
};
