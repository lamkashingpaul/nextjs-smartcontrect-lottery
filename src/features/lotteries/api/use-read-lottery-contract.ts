import { type UseReadContractParameters, useReadContract } from "wagmi";
import {
  type LotteryContractConfig,
  lotteryContractConfig,
} from "@/features/lotteries/contracts/lottery-contract-config";

type LotteryContractConfigAbi = LotteryContractConfig["abi"];
type Query = UseReadContractParameters<LotteryContractConfigAbi>["query"];

export const useReadLotteryContract = (query?: Query) => {
  const q = useReadContract({
    ...lotteryContractConfig,
    functionName: "getEntranceFee",
    ...query,
  });

  return q;
};
