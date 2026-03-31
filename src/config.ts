export const CONFIG = {
  EXCHANGE: "KAMINO_SWAP_V2" as const,
  SOURCE: "kamino-swap-v2" as const,
  TYPE: "DEX" as const,
  CHAIN: "solana" as const,
  PORT: parseInt(process.env.PORT || "10003", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-KAMINO-SWAP-V2",
  API_URL: "https://api.kamino.finance/swap/v1/pools",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
