// Utility helpers for the Umbra SDK

/** Convert a hex string to a bigint */
export function hexToBigInt(hex: string): bigint {
  return BigInt("0x" + hex.replace(/^0x/, ""));
}

/** Convert a bigint to a 32-byte big-endian hex string */
export function bigIntToHex(n: bigint): string {
  return n.toString(16).padStart(64, "0");
}

/** Convert a bigint to a 32-byte Uint8Array (big-endian) */
export function bigIntToBytes(n: bigint): Uint8Array {
  const hex = bigIntToHex(n);
  const bytes = new Uint8Array(32);
  for (let i = 0; i < 32; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

/** Convert a Uint8Array to a bigint */
export function bytesToBigInt(bytes: Uint8Array): bigint {
  return hexToBigInt(Buffer.from(bytes).toString("hex"));
}

/** Assert that a value is a valid BN254 field element (0 <= n < p) */
const BN254_FIELD_PRIME = BigInt(
  "21888242871839275222246405745257275088548364400416034343698204186575808495617"
);

export function assertFieldElement(n: bigint, label = "value"): void {
  if (n < BigInt(0) || n >= BN254_FIELD_PRIME) {
    throw new RangeError(`${label} must be a valid BN254 field element`);
  }
}
