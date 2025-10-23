"use client";

import { useChains, useSwitchChain } from "wagmi";

export const ChainSelectionSection = () => {
  const switchChain = useSwitchChain();
  const chains = useChains();

  return (
    <div>
      {chains.map((chain) => (
        <button
          type="button"
          key={chain.id}
          onClick={() => switchChain.mutate({ chainId: chain.id })}
        >
          {chain.name}
        </button>
      ))}
    </div>
  );
};
