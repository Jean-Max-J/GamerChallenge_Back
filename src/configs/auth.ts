/*im port "dotenv/config";

const server = {
  protocol: "http",
  host:"localhost",
  port: 3000,
  cors: {
    allowedDomains: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true
  },
  logLevel: "DEBUG",
  isProd: false
};

const auth = {
  accessToken: {
    type:"Bearer",
    algorithm: "HS256",
    secret:"Acc3ssTok3nS3c3t!",
    expiresInMS: 15 * 60 * 1000, // 15 minutes
    audience: "my_backend_api", // Audience claim of the JWT
    issuer: "my_authentication_server" // Issuer claim of the JWT
  },
  refreshToken: {
    expiresInMS: 30 * 24 * 60 * 60 * 1000 // ~ 1 month
  },
  crypto: {
    scrypt: {
      saltLength:  16, // 16-bytes salt
      hashLength: 64, // 64 characters hash
      cost: Math.pow(2, 17), // amount of CPU/memory used
      blockSize: 8, // 1024 bytes memory blocks
      parallelization: 1, // nb of concurrent threads
      maxmem: 134220800 // maximum memory used by the algorithm. Slightly above 128MB (ie, 128 * blockSize * cost * parallelization = 134,217,728 bytes)
    },
    unsaltedHashAlgorithm: process.env.FAST_HASH_ALGORITHM || "sha256"
  },
  cookies: {
    sameSite: "None",
    secure: true // needed with "Same-Site": "None" cookies
  },
  preventCSRF: false,
};

export default {
    auth,
    server
} */