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
  } = useReadLotteryContract({
    enabled: isConnected,
  });

  if (!isConnected) {
    return (
      <div className="rounded-md bg-white p-4 shadow-md">
        <h2 className="mb-2 font-semibold text-xl">Lottery Contract Details</h2>
        <p className="text-gray-700">
          Please connect your wallet to view the lottery contract details.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="rounded-md bg-white p-4 shadow-md">
        <h2 className="mb-2 font-semibold text-xl">Lottery Contract Details</h2>
        <p className="text-gray-700">Loading entrance fee...</p>
      </div>
    );
  }

  if (isError || entranceFee === undefined) {
    return (
      <div className="rounded-md bg-white p-4 shadow-md">
        <h2 className="mb-2 font-semibold text-xl">Lottery Contract Details</h2>
        <p className="text-red-600">
          Error loading entrance fee: {error?.message || "Unknown error"}
        </p>
      </div>
    );
  }

  const entranceFeeInEth = Number(entranceFee) / 1e18;

  return (
    <div className="rounded-md bg-white p-4 shadow-md">
      <h2 className="mb-2 font-semibold text-xl">Lottery Contract Details</h2>
      <p className="text-gray-700">Entrance Fee: {entranceFeeInEth} ETH</p>
    </div>
  );
};
