"use client";

import { useChainId, useReadContracts } from "wagmi";
import {
  lotteryContractAddresses,
  lotteryContractConfig,
} from "@/features/lotteries/contracts/lottery-contract-config";

export const useReadLotteryContracts = () => {
  const chainId = useChainId();
  const address = lotteryContractAddresses[chainId];

  const q = useReadContracts({
    contracts: [
      { address, ...lotteryContractConfig, functionName: "getEntranceFee" },
      { address, ...lotteryContractConfig, functionName: "getRecentWinner" },
      { address, ...lotteryContractConfig, functionName: "getRaffleState" },
      { address, ...lotteryContractConfig, functionName: "getNumberOfPlayers" },
      { address, ...lotteryContractConfig, functionName: "getLastTimeStamp" },
      { address, ...lotteryContractConfig, functionName: "getInterval" },
    ],
    query: {
      enabled: Boolean(address),
    },
  });

  return q;
};
