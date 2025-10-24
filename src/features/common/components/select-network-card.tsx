import { useChainId, useChains, useSwitchChain } from "wagmi";

export const SelectNetworkCard = () => {
  const switchChain = useSwitchChain();
  const chains = useChains();
  const currentChainId = useChainId();

  return (
    <div className="card-hover flex-1 animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
      <div className="mb-4">
        <h2 className="font-semibold text-2xl text-gray-900">Select Network</h2>
        <p className="mt-1 text-gray-600 text-sm">
          Choose the blockchain network for your lottery
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {chains.map((chain) => {
          const isActive = currentChainId === chain.id;
          return (
            <button
              type="button"
              key={chain.id}
              onClick={() => switchChain.mutate({ chainId: chain.id })}
              disabled={switchChain.isPending}
              className={`rounded-lg px-6 py-3 font-medium text-sm transition-all duration-200 ${
                isActive
                  ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {isActive && "✓ "}
              {chain.name}
            </button>
          );
        })}
      </div>
      {switchChain.isPending && (
        <div className="mt-4 text-center text-indigo-600 text-sm">
          Switching network...
        </div>
      )}
    </div>
  );
};
