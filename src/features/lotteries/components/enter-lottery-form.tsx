import { useWaitForTransactionReceipt } from "wagmi";
import { useEnterRaffle } from "@/features/lotteries/api/use-enter-raffle";

type EnterLotteryFormProps = {
  isRaffleOpen: boolean;
  entranceFee: bigint;
};

export const EnterLotteryForm = (props: EnterLotteryFormProps) => {
  const { isRaffleOpen } = props;
  const {
    data: hash,
    error,
    isPending,
    mutateAsync: enterRaffle,
  } = useEnterRaffle();
  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  const handleEnterRaffle = async () => {
    try {
      await enterRaffle();
    } catch (e) {
      console.error("Error entering raffle:", e);
    }
  };

  if (!isRaffleOpen) {
    return (
      <button
        type="button"
        disabled={true}
        className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
      >
        ⏳ Draw in Progress
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        disabled={isPending}
        onClick={handleEnterRaffle}
        className="w-full rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
      >
        🎫 Enter Lottery
      </button>
      {hash ? (
        <p className="mt-4 text-gray-300 text-sm">
          Transaction submitted. Hash: {hash}
        </p>
      ) : null}
      {isConfirming ? (
        <p className="mt-4 text-gray-300 text-sm">
          Waiting for confirmation...
        </p>
      ) : null}
      {isConfirmed ? (
        <p className="mt-4 text-green-400 text-sm">
          Transaction confirmed! You have entered the lottery.
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 text-red-400 text-sm">
          Error entering lottery: {error.message}
        </p>
      ) : null}
    </>
  );
};
