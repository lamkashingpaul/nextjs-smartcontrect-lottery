import { useConnect, useConnectors } from "wagmi";

export const NotConnectedCard = () => {
  const { mutate: connect, status, error } = useConnect();
  const connectors = useConnectors();
  const isConnecting = status === "pending";

  return (
    <div className="card-hover flex-1 animate-fade-in rounded-2xl bg-white p-6 shadow-xl">
      <div className="mb-4">
        <h2 className="font-semibold text-2xl text-gray-900">
          Wallet Connection
        </h2>
        <p className="mt-1 text-gray-600 text-sm">
          Connect your wallet to interact with the lottery
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-3">
          {connectors.map((connector) => (
            <button
              type="button"
              key={connector.uid}
              onClick={() => connect({ connector })}
              disabled={isConnecting}
              className="flex items-center gap-2 rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-medium text-sm text-white shadow-lg transition-all duration-200 hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isConnecting ? "Connecting..." : `Connect ${connector.name}`}
            </button>
          ))}
        </div>
        {error && (
          <div className="mt-3 rounded-lg bg-red-50 p-3 text-red-800 text-sm">
            <strong>Connection Error:</strong> {error.message}
          </div>
        )}
      </div>
    </div>
  );
};
