"use client";

import { useConnection } from "wagmi";

export const ConnectionDetails = () => {
  const { isConnected, address, chain } = useConnection();

  if (!isConnected) {
    return (
      <div className="rounded-md bg-white p-4 shadow-md">
        <h2 className="mb-2 font-semibold text-xl">Connection Details</h2>
        <p className="text-gray-700">Not connected</p>
      </div>
    );
  }

  return (
    <div className="rounded-md bg-white p-4 shadow-md">
      <h2 className="mb-2 font-semibold text-xl">Connection Details</h2>
      <p className="text-gray-700">Address: {address}</p>
      <p className="text-gray-700">
        Chain: {chain?.name} (ID: {chain?.id})
      </p>
    </div>
  );
};
