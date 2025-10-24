"use client";

import {
  type UseReadContractParameters,
  useChainId,
  useReadContract,
} from "wagmi";
import {
  type LotteryContractConfig,
  lotteryContractAddresses,
  lotteryContractConfig,
} from "@/features/lotteries/contracts/lottery-contract-config";

type LotteryContractConfigAbi = LotteryContractConfig["abi"];
type Query = UseReadContractParameters<LotteryContractConfigAbi>["query"];

export const useReadLotteryContract = (query?: Query) => {
  const chainId = useChainId();
  const address = lotteryContractAddresses[chainId];

  const q = useReadContract({
    address,
    ...lotteryContractConfig,
    functionName: "getEntranceFee",
    ...query,
  });

  return q;
};
