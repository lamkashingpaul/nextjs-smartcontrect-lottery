import { ChainSelectionSection } from "@/features/common/components/chain-selection-section";
import { ConnectionDetails } from "@/features/common/components/connection-details";
import { MainHeader } from "@/features/common/components/main-header";
import { LotteryContractDetails } from "@/features/lotteries/components/lottery-contract-details";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <MainHeader />
      <ChainSelectionSection />
      <ConnectionDetails />
      <LotteryContractDetails />
    </div>
  );
}
