/**
 * Example: BN254 Curve Operations
 *
 * Demonstrates point addition and scalar multiplication
 * on the BN254 elliptic curve using Stellar Protocol 25 precompiles.
 */

import { bn254 } from "../src";
import type { Bn254Point } from "../src/types";

async function main() {
  // BN254 generator point G
  const G: Bn254Point = [
    BigInt("1"),
    BigInt("2"),
  ];

  // Scalar multiplication: compute 5 * G
  const fiveG = bn254.scalarMul(G, BigInt("5"));
  console.log("5 * G:", fiveG);

  // Point addition: G + G = 2G
  const twoG = bn254.add(G, G);
  console.log("G + G (2G):", twoG);
}

main().catch(console.error);
