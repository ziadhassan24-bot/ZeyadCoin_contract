// ============================================================================
// FUND FAUCET SCRIPT
// ============================================================================
// This script transfers ZYD tokens from your wallet to the faucet contract
// ============================================================================

const hre = require("hardhat");

async function main() {
  console.log("\n============================================");
  console.log("FUNDING ZYD FAUCET");
  console.log("============================================\n");

  // Get your wallet
  const [deployer] = await hre.ethers.getSigners();
  console.log("Funding from address:", deployer.address);

  // ============================================================================
  // CONFIGURATION - UPDATED WITH REAL ADDRESSES
  // ============================================================================
  const ZYD_TOKEN_ADDRESS = "0x4B1670D26Ce613BB8516FAD8BF0D4ACD234089E6";
  const FAUCET_ADDRESS = "0x55B7B0dAA9424bfd1328135cffCa244D1bE8C748";
  const AMOUNT_TO_FUND = "900"; // 900 ZYD tokens

  // Validate address format
  if (!ZYD_TOKEN_ADDRESS.startsWith("0x") || ZYD_TOKEN_ADDRESS.length !== 42 ||
      !FAUCET_ADDRESS.startsWith("0x") || FAUCET_ADDRESS.length !== 42) {
    console.log("\n❌ ERROR: Invalid address format!");
    process.exit(1);
  }

  console.log("\nConfiguration:");
  console.log("- ZYD Token:", ZYD_TOKEN_ADDRESS);
  console.log("- Faucet Address:", FAUCET_ADDRESS);
  console.log("- Amount to fund:", AMOUNT_TO_FUND, "ZYD");

  // ============================================================================
  // CONNECT TO ZYD TOKEN CONTRACT
  // ============================================================================
  const zydToken = await hre.ethers.getContractAt("Zeyad", ZYD_TOKEN_ADDRESS);
  
  // Check your balance
  const balance = await zydToken.balanceOf(deployer.address);
  console.log("\nYour ZYD balance:", hre.ethers.formatUnits(balance, 18), "ZYD");
  
  // Convert amount to wei (18 decimals)
  const amountInWei = hre.ethers.parseUnits(AMOUNT_TO_FUND, 18);
  
  if (balance < amountInWei) {
    console.log("\n❌ ERROR: Insufficient ZYD balance!");
    console.log("You need", AMOUNT_TO_FUND, "ZYD but only have", hre.ethers.formatUnits(balance, 18), "ZYD");
    process.exit(1);
  }

  // ============================================================================
  // TRANSFER TOKENS TO FAUCET
  // ============================================================================
  console.log("\n💸 Transferring", AMOUNT_TO_FUND, "ZYD to faucet...");
  
  const tx = await zydToken.transfer(FAUCET_ADDRESS, amountInWei);
  console.log("Transaction hash:", tx.hash);
  
  console.log("⏳ Waiting for confirmation...");
  await tx.wait();
  
  console.log("✅ Transfer confirmed!");

  // ============================================================================
  // VERIFY FAUCET BALANCE
  // ============================================================================
  const faucetBalance = await zydToken.balanceOf(FAUCET_ADDRESS);
  console.log("\n💰 Faucet now holds:", hre.ethers.formatUnits(faucetBalance, 18), "ZYD");
  
  const yourNewBalance = await zydToken.balanceOf(deployer.address);
  console.log("Your remaining balance:", hre.ethers.formatUnits(yourNewBalance, 18), "ZYD");

  // ============================================================================
  // SUMMARY
  // ============================================================================
  console.log("\n============================================");
  console.log("FUNDING COMPLETE!");
  console.log("============================================");
  console.log("\n🔗 View on Etherscan:");
  console.log(`https://sepolia.etherscan.io/tx/${tx.hash}`);
  console.log("\n✅ The faucet is now ready to distribute tokens!");
  console.log("\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Funding failed!");
    console.error(error);
    process.exit(1);
  });
