/**
 * Example: Poseidon Hash
 *
 * Demonstrates how to use Umbra's Poseidon hash wrapper
 * backed by Stellar Protocol 25's native precompile.
 */

import { poseidonHash } from "../src";

async function main() {
  // Hash two field elements
  const a = BigInt("123456789");
  const b = BigInt("987654321");

  const hash = poseidonHash([a, b]);
  console.log("Poseidon hash:", hash.toString());

  // Hash a single value (useful for leaf nodes in Merkle trees)
  const leaf = poseidonHash([BigInt("42")]);
  console.log("Leaf hash:", leaf.toString());
}

main().catch(console.error);
