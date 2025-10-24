import { useConnection, useDisconnect } from "wagmi";

export const ConnectedCard = () => {
  const connection = useConnection();
  const { mutate: disconnect } = useDisconnect();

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

      <div className="space-y-4">
        <div className="rounded-lg bg-linear-to-r from-green-50 to-emerald-50 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 animate-pulse rounded-full bg-green-500" />
              <span className="font-medium text-gray-900">Connected</span>
            </div>
            <div className="text-gray-600 text-sm">
              {connection.connector?.name}
            </div>
          </div>
          {connection.addresses && connection.addresses.length > 0 && (
            <div className="mt-2 font-mono text-gray-700 text-sm">
              {connection.addresses[0].slice(0, 6)}...
              {connection.addresses[0].slice(-4)}
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={() => disconnect()}
          className="w-full rounded-lg border-2 border-red-200 bg-white px-6 py-3 font-medium text-red-600 text-sm transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:shadow-md"
        >
          Disconnect Wallet
        </button>
      </div>
    </div>
  );
};
