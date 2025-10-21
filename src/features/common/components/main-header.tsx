"use client";

import { useEffect, useRef, useState } from "react";
import { useConnect, useConnection, useConnectors, useDisconnect } from "wagmi";

export const MainHeader = () => {
  const connection = useConnection();
  const { mutate: connect, status, error } = useConnect();
  const connectors = useConnectors();
  const { mutate: disconnect } = useDisconnect();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <>
      <header className="flex w-full items-center justify-between bg-gray-800 p-4 text-white">
        <h1 className="font-bold text-2xl">Smart Contract Lottery</h1>
        <div>
          {connection.status === "connected" ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 rounded bg-blue-600 px-4 py-2 hover:bg-blue-700"
              >
                <span>{formatAddress(connection.address || "")}</span>
                <svg
                  className={`h-4 w-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <title>Toggle Dropdown</title>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 z-10 mt-2 w-64 rounded-lg bg-gray-700 shadow-lg">
                  <div className="p-4">
                    <div className="mb-3">
                      <p className="mb-1 text-gray-400 text-xs">
                        Connected Address
                      </p>
                      <p className="break-all font-mono text-sm">
                        {connection.address}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        disconnect();
                        setIsDropdownOpen(false);
                      }}
                      className="w-full rounded bg-red-600 px-4 py-2 hover:bg-red-700"
                    >
                      Disconnect
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              {connectors.map((connector) => (
                <button
                  type="button"
                  key={connector.uid}
                  onClick={() => connect({ connector })}
                  className="rounded bg-blue-600 px-4 py-2 hover:bg-blue-700 disabled:opacity-50"
                >
                  Connect with {connector.name}
                </button>
              ))}
              {status === "pending" && <span>Connecting...</span>}
            </div>
          )}
        </div>
      </header>

      {error && (
        <div className="w-full border-red-500 border-l-4 bg-red-50 p-4">
          <div className="flex items-center">
            <svg
              className="mr-3 h-5 w-5 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <title>Error</title>
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            <div>
              <h3 className="font-semibold text-red-800 text-sm">
                Connection Error
              </h3>
              <p className="text-red-700 text-sm">{error.message}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
