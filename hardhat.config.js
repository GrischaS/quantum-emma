const path = require("path");

require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const { subtask } = require("hardhat/config");
const {
  TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD,
} = require("hardhat/builtin-tasks/task-names");

subtask(TASK_COMPILE_SOLIDITY_GET_SOLC_BUILD).setAction(
  async ({ solcVersion }, _environment, runSuper) => {
    if (solcVersion !== "0.8.26") return runSuper();

    const solc = require("solc");
    return {
      compilerPath: require.resolve("solc/soljson.js"),
      isSolcJs: true,
      version: solcVersion,
      longVersion: solc.version(),
    };
  }
);

function deploymentAccounts() {
  const key = process.env.DEPLOYER_PRIVATE_KEY?.trim();
  if (!key) return [];

  if (!/^0x[0-9a-fA-F]{64}$/.test(key) || /^0x0{64}$/i.test(key)) {
    throw new Error(
      "DEPLOYER_PRIVATE_KEY must be a non-zero 32-byte hex key prefixed with 0x"
    );
  }

  return [key];
}

const accounts = deploymentAccounts();
const alchemyKey = process.env.ALCHEMY_API_KEY || "";
const etherscanKey = process.env.ETHERSCAN_API_KEY || "";

/** @type import("hardhat/config").HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.26",
    settings: {
      optimizer: { enabled: true, runs: 200 },
      viaIR: true,
    },
  },
  networks: {
    hardhat: {
      chainId: 31337,
      gas: "auto",
      allowUnlimitedContractSize: false,
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
    },
    sepolia: {
      url: alchemyKey
        ? `https://eth-sepolia.g.alchemy.com/v2/${alchemyKey}`
        : "https://rpc.sepolia.org",
      accounts,
      chainId: 11155111,
      gasPrice: "auto",
      gas: 5000000,
      timeout: 120000,
    },
    mainnet: {
      url: alchemyKey
        ? `https://eth-mainnet.g.alchemy.com/v2/${alchemyKey}`
        : "https://eth.llamarpc.com",
      accounts,
      chainId: 1,
      gasPrice: "auto",
      timeout: 180000,
    },
    polygon: {
      url: alchemyKey
        ? `https://polygon-mainnet.g.alchemy.com/v2/${alchemyKey}`
        : "https://polygon-rpc.com",
      accounts,
      chainId: 137,
    },
    base: {
      url: "https://mainnet.base.org",
      accounts,
      chainId: 8453,
    },
  },
  etherscan: {
    apiKey: {
      mainnet: etherscanKey,
      sepolia: etherscanKey,
      polygon: process.env.POLYGONSCAN_API_KEY || "",
    },
  },
  gasReporter: {
    enabled: process.env.REPORT_GAS === "true",
    currency: "USD",
    coinmarketcap: process.env.COINMARKETCAP_API_KEY || "",
    outputFile: "gas-report.txt",
    noColors: true,
  },
  paths: {
    sources: "./contracts",
    tests: "./contracts/test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 120000,
  },
};
