import * as crypto from "crypto";

export function unsaltedHash(input: string): string {
  return crypto.createHash("sha256").update(input).digest("hex");
}
