import { useQueryClient } from "@tanstack/react-query";
import { useChainId, useWriteContract } from "wagmi";
import { useReadLotteryDetails } from "@/features/lotteries/api/use-read-lottery-details";
import {
  lotteryContractAddresses,
  lotteryContractConfig,
} from "@/features/lotteries/contracts/lottery-contract-config";

export const useEnterRaffle = () => {
  const queryClient = useQueryClient();
  const chainId = useChainId();
  const address = lotteryContractAddresses[chainId];
  const { data, queryKey } = useReadLotteryDetails();

  const w = useWriteContract();

  const enterRaffle = async () => {
    if (!address) {
      throw new Error("No lottery contract address for this chain");
    }

    const entranceFee = data?.[0].result;
    if (entranceFee === undefined) {
      throw new Error("Unable to read entrance fee from contract");
    }

    await w.mutateAsync({
      address,
      abi: lotteryContractConfig.abi,
      functionName: "enterRaffle",
      value: entranceFee,
    });
    await queryClient.invalidateQueries({ queryKey });
  };

  return {
    ...w,
    mutateAsync: enterRaffle,
  };
};
