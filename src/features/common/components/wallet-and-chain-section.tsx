"use client";

import { useConnection } from "wagmi";
import { ConnectedCard } from "@/features/common/components/connected-card";
import { NotConnectedCard } from "@/features/common/components/not-connected-card";
import { SelectNetworkCard } from "@/features/common/components/select-network-card";

export const WalletAndChainSection = () => {
  const connection = useConnection();
  const isConnected = connection.status === "connected";

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      {isConnected ? <ConnectedCard /> : <NotConnectedCard />}
      {isConnected ? <SelectNetworkCard /> : null}
    </div>
  );
};
