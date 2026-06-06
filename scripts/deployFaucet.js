// ============================================================================
// DEPLOY SCRIPT FOR ZYD FAUCET
// ============================================================================
// This script deploys the ZydFaucet contract to Sepolia testnet
// ============================================================================

const hre = require("hardhat");

async function main() {
  console.log("\n============================================");
  console.log("DEPLOYING ZYD FAUCET TO SEPOLIA");
  console.log("============================================\n");

  // Get the deployer's wallet
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying from address:", deployer.address);
  
  // Check deployer's ETH balance
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Deployer ETH balance:", hre.ethers.formatEther(balance), "ETH");
  
  if (balance === 0n) {
    console.log("\n❌ ERROR: You need Sepolia ETH to deploy!");
    console.log("Get test ETH from: https://sepoliafaucet.com/");
    process.exit(1);
  }

  // ============================================================================
  // CONFIGURATION
  // ============================================================================
  // Your deployed ZYD token address on Sepolia
  const ZYD_TOKEN_ADDRESS = "0x4B1670D26Ce613BB8516FAD8BF0D4ACD234089E6";
  
  // The trusted signer will be the deployer's address (your wallet)
  const TRUSTED_SIGNER = deployer.address;
  
  console.log("\nConfiguration:");
  console.log("- ZYD Token Address:", ZYD_TOKEN_ADDRESS);
  console.log("- Trusted Signer:", TRUSTED_SIGNER);

  // Validate address format
  if (!ZYD_TOKEN_ADDRESS.startsWith("0x") || ZYD_TOKEN_ADDRESS.length !== 42) {
    console.log("\n❌ ERROR: Invalid ZYD token address format!");
    process.exit(1);
  }

  // ============================================================================
  // DEPLOY FAUCET CONTRACT
  // ============================================================================
  console.log("\n📝 Deploying ZydFaucet contract...");
  
  const ZydFaucet = await hre.ethers.getContractFactory("ZydFaucet");
  const faucet = await ZydFaucet.deploy(ZYD_TOKEN_ADDRESS, TRUSTED_SIGNER);
  
  await faucet.waitForDeployment();
  
  const faucetAddress = await faucet.getAddress();
  
  console.log("\n✅ ZydFaucet deployed successfully!");
  console.log("Faucet Address:", faucetAddress);

  // ============================================================================
  // SUMMARY
  // ============================================================================
  console.log("\n============================================");
  console.log("DEPLOYMENT COMPLETE!");
  console.log("============================================");
  console.log("\n📋 Contract Details:");
  console.log("- Faucet Address:", faucetAddress);
  console.log("- ZYD Token:", ZYD_TOKEN_ADDRESS);
  console.log("- Trusted Signer:", TRUSTED_SIGNER);
  console.log("- Network: Sepolia");
  
  console.log("\n🔗 View on Etherscan:");
  console.log(`https://sepolia.etherscan.io/address/${faucetAddress}`);
  
  console.log("\n📝 NEXT STEPS:");
  console.log("1. Save the faucet address:", faucetAddress);
  console.log("2. Fund the faucet with ZYD tokens");
  console.log("\n💰 To fund with 900 ZYD, run:");
  console.log(`npx hardhat run scripts/fundFaucet.js --network sepolia`);
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Deployment failed!");
    console.error(error);
    process.exit(1);
  });
