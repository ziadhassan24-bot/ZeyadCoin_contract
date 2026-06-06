// ============================================================================
// HARDHAT CONFIGURATION FILE
// ============================================================================
// This file configures Hardhat - the development environment for Ethereum
// Think of it like settings for your blockchain development workspace
// ============================================================================

require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // Load environment variables from .env file

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  // ==========================================================================
  // SOLIDITY COMPILER SETTINGS
  // ==========================================================================
  solidity: {
    version: "0.8.25",  // Which Solidity version to use
    settings: {
      optimizer: {
        enabled: true,  // Optimize the compiled code to use less gas
        runs: 200,      // How many times the code will run (affects optimization)
      },
      evmVersion: "cancun",  // Target the Cancun EVM version for mcopy support
    },
  },

  // ==========================================================================
  // NETWORK CONFIGURATIONS
  // ==========================================================================
  // Networks are different blockchains you can deploy to
  
  networks: {
    // ----------------------------------------------------------------------
    // HARDHAT NETWORK (Default)
    // ----------------------------------------------------------------------
    // This is an in-memory blockchain that runs when you use "npx hardhat test"
    // It's super fast because it doesn't actually write to disk
    // Perfect for testing!
    hardhat: {
      chainId: 31337,  // A unique ID for this network
      // Hardhat provides 20 accounts with 10,000 ETH each for testing
    },

    // ----------------------------------------------------------------------
    // LOCALHOST NETWORK
    // ----------------------------------------------------------------------
    // This connects to a Hardhat node running in another terminal
    // Use this when you want a persistent local blockchain
    // Start it with: npx hardhat node
    localhost: {
      url: "http://127.0.0.1:8545",  // Where the local node is running
      chainId: 31337,                 // Same chain ID as hardhat network
      // This network persists until you stop the node
      // Good for testing with MetaMask or other wallets
    },

    // ----------------------------------------------------------------------
    // SEPOLIA TESTNET (Ethereum Test Network)
    // ----------------------------------------------------------------------
    // Sepolia is a test network that mimics Ethereum mainnet
    // Get free test ETH from: https://sepoliafaucet.com/
    sepolia: {
      url: `https://eth-sepolia.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 11155111,
    },

    // ----------------------------------------------------------------------
    // ETHEREUM MAINNET (Real Network - Use with Caution!)
    // ----------------------------------------------------------------------
    // Uncomment this ONLY when you're ready to deploy to real Ethereum
    // This costs REAL money and is PERMANENT!
    /*
    mainnet: {
      url: `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`,
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 1,
    },
    */
  },

  // ==========================================================================
  // PATH CONFIGURATIONS
  // ==========================================================================
  // Where Hardhat looks for files (usually you don't need to change these)
  paths: {
    sources: "./contracts",      // Where your .sol files are
    tests: "./test",             // Where your test files are
    cache: "./cache",            // Compiled contract cache
    artifacts: "./artifacts",    // Compiled contract output
  },

  // ==========================================================================
  // ETHERSCAN VERIFICATION (Optional)
  // ==========================================================================
  // Uncomment to verify contracts on Etherscan after deployment
  /*
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
  },
  */
};

// ============================================================================
// STUDENT NOTES
// ============================================================================
/*
WHAT IS HARDHAT?
----------------
Hardhat is a development environment for Ethereum. It helps you:
- Write smart contracts in Solidity
- Test your contracts
- Deploy to local or real networks
- Debug when things go wrong
- Interact with deployed contracts

WHAT IS A NETWORK?
------------------
A network is a blockchain where your contract lives. Types:
1. Local (hardhat/localhost) - For testing, free, fast
2. Testnet (Sepolia, Goerli) - For testing, free ETH, public
3. Mainnet (Ethereum) - Real money, real users, expensive

UNDERSTANDING CHAIN IDs:
------------------------
- 1 = Ethereum Mainnet
- 11155111 = Sepolia Testnet
- 31337 = Hardhat Local Network
Each network has a unique ID so wallets know which one you're using.

WHAT IS ALCHEMY?
----------------
Alchemy is a service that provides access to Ethereum networks.
Instead of running your own Ethereum node (which takes days to sync),
you use Alchemy's infrastructure to connect to the network.

DEPLOYING TO SEPOLIA TESTNET:
------------------------------
1. Get test ETH from faucet: https://sepoliafaucet.com/
2. Make sure .env file has your ALCHEMY_API_KEY and PRIVATE_KEY
3. Deploy: npx hardhat run scripts/deploy.js --network sepolia
4. View on Etherscan: https://sepolia.etherscan.io/

SECURITY WARNING:
-----------------
NEVER put your private key directly in this file!
NEVER commit .env file to git!
NEVER use test private keys on mainnet!
NEVER share your private keys with anyone!

The private key you provided is Hardhat's default test account.
It's safe to use for local testing and Sepolia testnet, but:
- Everyone knows this key
- NEVER use it on mainnet
- NEVER send real ETH to this address

COMMON HARDHAT COMMANDS:
------------------------
npx hardhat compile                              - Compile your contracts
npx hardhat test                                 - Run all tests
npx hardhat node                                 - Start local blockchain
npx hardhat run scripts/deploy.js --network sepolia  - Deploy to Sepolia
npx hardhat console --network sepolia            - Interactive console
npx hardhat clean                                - Delete compiled files

TROUBLESHOOTING:
----------------
Error: "Cannot find module 'dotenv'"
Fix: Run "npm install dotenv"

Error: "Invalid API Key"
Fix: Check your ALCHEMY_API_KEY in .env file

Error: "Insufficient funds"
Fix: Get test ETH from Sepolia faucet

Error: "Invalid nonce"
Fix: Reset your MetaMask account (Settings > Advanced > Reset Account)
*/
