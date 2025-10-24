import { MainHeader } from "@/features/common/components/main-header";
import { WalletAndChainSection } from "@/features/common/components/wallet-and-chain-section";
import { LotteryContractDetails } from "@/features/lotteries/components/lottery-contract-details";

export default function Home() {
  return (
    <div className="min-h-screen">
      <MainHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <WalletAndChainSection />
          <LotteryContractDetails />
        </div>
      </main>
    </div>
  );
}
