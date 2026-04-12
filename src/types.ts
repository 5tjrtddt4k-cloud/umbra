// Shared types for the Umbra SDK

/** A point on the BN254 elliptic curve, represented as [x, y] coordinates */
export type Bn254Point = [bigint, bigint];

/** A zero-knowledge proof as raw bytes */
export type ZkProof = Uint8Array;

/** Options for proof verification against a deployed Soroban contract */
export interface VerifyOptions {
  /** The Soroban contract ID of the on-chain verifier */
  contractId: string;
  /** Stellar network: "testnet" or "mainnet" */
  network: "testnet" | "mainnet";
  /** Optional custom RPC endpoint */
  rpcUrl?: string;
}

/** A data feed entry returned from an oracle query */
export interface ProofInputs {
  [key: string]: bigint;
}
