"use client";

import "@rainbow-me/rainbowkit/styles.css";

import { createConfig, http, WagmiProvider } from "wagmi";
import { injected } from "wagmi/connectors";
import { mainnet, polygon, optimism, arbitrum, base } from "wagmi/chains";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import {
  darkTheme,
  getDefaultConfig,
  RainbowKitProvider,
} from "@rainbow-me/rainbowkit";

const queryClient = new QueryClient();

const chains = [mainnet, polygon, optimism, arbitrum, base] as const;
const transports = {
  [mainnet.id]: http(),
  [polygon.id]: http(),
  [optimism.id]: http(),
  [arbitrum.id]: http(),
  [base.id]: http(),
};
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;
const wagmiConfig = projectId
  ? getDefaultConfig({
      appName: "Web3 Example App",
      projectId,
      chains,
      transports,
      ssr: true,
    })
  : createConfig({ chains, transports, connectors: [injected()], ssr: true });

export const Providers = (props: { children: React.ReactNode }) => {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider
            theme={darkTheme({
              accentColor: "#00ff00",
              accentColorForeground: "black",
              borderRadius: "medium",
            })}
          >
            {props.children}
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </ThemeProvider>
  );
};
