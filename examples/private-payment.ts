/**
 * Example: Private Payment Flow
 *
 * Shows how to use Umbra to build a private payment where
 * the transfer amount is hidden but provably valid on Stellar.
 *
 * This is a conceptual example — circuit files are not included.
 */

import { poseidonHash, buildProof, verifyProof } from "../src";

async function main() {
  const sender = BigInt("111111111");
  const recipient = BigInt("222222222");
  const amount = BigInt("1000"); // hidden from public ledger
  const secret = BigInt("999999999"); // private blinding factor

  // Compute commitment: H(amount, secret)
  const commitment = poseidonHash([amount, secret]);
  console.log("Payment commitment:", commitment.toString());

  // Build ZK proof that you know (amount, secret) for this commitment
  const proof = await buildProof("./circuits/payment.wasm", {
    amount,
    secret,
    commitment,
    sender,
    recipient,
  });

  // Verify the proof against the on-chain Umbra verifier contract
  const isValid = await verifyProof(proof, {
    contractId: process.env.UMBRA_VERIFIER_CONTRACT_ID!,
    network: "testnet",
  });

  console.log("Proof valid:", isValid);
}

main().catch(console.error);
