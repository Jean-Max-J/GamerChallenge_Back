import "dotenv/config";

interface ServerConfig {
  protocol: string;
  host: string;
  port: number;
  cors: {
    allowedDomains: string[];
    credentials: boolean;
  };
  logLevel: string;
  isProd: boolean;
}

interface DatabaseConfig {
  dialect: string;
  storage: string;
  database: string;
  username: string;
  password: string;
}

interface AuthConfig {
  accessToken: {
    type: string;
    algorithm: string;
    secret: string;
    expiresInMS: number;
    audience: string;
    issuer: string;
  };
  refreshToken: {
    expiresInMS: number;
  };
  crypto: {
    scrypt: {
      saltLength: number;
      hashLength: number;
      cost: number;
      blockSize: number;
      parallelization: number;
      maxmem: number;
    };
    unsaltedHashAlgorithm: string;
  };
  cookies: {
    sameSite: string;
    secure: boolean;
  };
  preventCSRF: boolean;
}

interface AppConfig {
  server: ServerConfig;
  database: DatabaseConfig;
  auth: AuthConfig;
}

const server: ServerConfig = {
  protocol: process.env.PROTOCOL || "http",
  host: process.env.HOST || "localhost",
  port: parseInt(process.env.PORT || "3000", 10),
  cors: {
    allowedDomains: (process.env.CORS_ALLOWED_DOMAINS?.split(",") || ["http://localhost:5173", "http://127.0.0.1:5173"]),
    credentials: process.env.CORS_CREDENTIALS === "true"
  },
  logLevel: process.env.LOG_LEVEL || "DEBUG",
  isProd: process.env.NODE_ENV === "production"
};

const database: DatabaseConfig = {
  dialect: "postgres",
  storage: "", // inutilisé pour Postgres
  database: process.env.DATABASE_NAME || "gamerchallenges",
  username: process.env.DATABASE_USER || "postgres",
  password: process.env.DATABASE_PASSWORD || "postgres"
};

const auth: AuthConfig = {
  accessToken: {
    type: process.env.ACCESS_TOKEN_TYPE || "Bearer",
    algorithm: process.env.ACCESS_TOKEN_ALGORITHM || "HS256",
    secret: process.env.ACCESS_TOKEN_SECRET || "Acc3ssTok3nS3c3t!",
    expiresInMS: parseInt(process.env.ACCESS_TOKEN_EXPIRES_IN_MS || `${15 * 60 * 1000}`, 10),
    audience: process.env.ACCESS_TOKEN_AUDIENCE || "my_backend_api",
    issuer: process.env.ACCESS_TOKEN_ISSUER || "my_authentication_server"
  },
  refreshToken: {
    expiresInMS: parseInt(process.env.REFRESH_TOKEN_EXPIRES_IN_MS || `${30 * 24 * 60 * 60 * 1000}`, 10)
  },
  crypto: {
    scrypt: {
      saltLength: parseInt(process.env.SCRYPT_SALT_LENGTH || "16", 10),
      hashLength: parseInt(process.env.SCRYPT_HASH_LENGTH || "64", 10),
      cost: parseInt(process.env.SCRYPT_COST || `${Math.pow(2, 17)}`, 10),
      blockSize: parseInt(process.env.SCRYPT_BLOCK_SIZE || "8", 10),
      parallelization: parseInt(process.env.SCRYPT_PARALLELIZATION || "1", 10),
      maxmem: parseInt(process.env.SCRYPT_MAXMEM || "134220800", 10)
    },
    unsaltedHashAlgorithm: process.env.FAST_HASH_ALGORITHM || "sha256"
  },
  cookies: {
    sameSite: process.env.COOKIES_SAME_SITE || "None",
    secure: process.env.COOKIES_SECURE === "true"
  },
  preventCSRF: process.env.PREVENT_CSRF === "true"
};

const config: AppConfig = {
  auth,
  database,
  server
};

export default config;
