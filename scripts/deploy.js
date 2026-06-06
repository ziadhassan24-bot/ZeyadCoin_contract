// ============================================================================
// DEPLOYMENT SCRIPT
// ============================================================================
// This file deploys your Zeyad token contract to the blockchain.
// It runs when you execute: npx hardhat run scripts/deploy.js
// ============================================================================

const { ethers } = require("hardhat");

/**
 * Main deployment function
 * This is an "async" function, which means it can wait for blockchain operations
 */
async function main() {
  console.log("\n🚀 Starting Zeyad Token Deployment...\n");
  console.log("=".repeat(60));

  // ==========================================================================
  // STEP 1: Get the deployer account
  // ==========================================================================
  // Hardhat provides test accounts with fake ETH for local testing
  // getSigners() returns an array of accounts: [account0, account1, account2, ...]
  // We use "destructuring" to get just the first account
  
  const [deployer] = await ethers.getSigners();
  
  console.log("📍 Deploying contract with account:", deployer.address);
  
  // Check how much ETH the deployer has (for paying gas fees)
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("💰 Deployer balance:", ethers.formatEther(balance), "ETH");
  
  console.log("=".repeat(60));

  // ==========================================================================
  // STEP 2: Get the contract factory
  // ==========================================================================
  // A "factory" is like a blueprint for creating contract instances
  // It knows how to deploy your contract to the blockchain
  
  console.log("\n📦 Loading Zeyad contract factory...");
  const Zeyad = await ethers.getContractFactory("Zeyad");
  
  // ==========================================================================
  // STEP 3: Deploy the contract
  // ==========================================================================
  // This actually sends a transaction to create the contract on the blockchain
  // The constructor runs here, minting all 20,000 tokens to the deployer
  
  console.log("⏳ Deploying contract to blockchain...");
  const zeyad = await Zeyad.deploy();
  
  // Wait for the deployment transaction to be confirmed
  // This ensures the contract is actually on the blockchain before we continue
  await zeyad.waitForDeployment();
  
  console.log("✅ Contract deployed successfully!");

  // ==========================================================================
  // STEP 4: Get contract information
  // ==========================================================================
  // Now let's read information from the deployed contract
  
  const contractAddress = await zeyad.getAddress();
  const totalSupply = await zeyad.totalSupply();
  const name = await zeyad.name();
  const symbol = await zeyad.symbol();
  const decimals = await zeyad.decimals();
  const deployerBalance = await zeyad.balanceOf(deployer.address);

  // ==========================================================================
  // STEP 5: Display deployment information
  // ==========================================================================
  console.log("\n" + "=".repeat(60));
  console.log("🎉 ZEYAD TOKEN DEPLOYED SUCCESSFULLY!");
  console.log("=".repeat(60));
  console.log("");
  console.log("📋 CONTRACT DETAILS:");
  console.log("   Contract Address  :", contractAddress);
  console.log("   Token Name        :", name);
  console.log("   Symbol            :", symbol);
  console.log("   Decimals          :", decimals);
  console.log("   Total Supply      :", ethers.formatUnits(totalSupply, decimals), symbol);
  console.log("");
  console.log("👤 DEPLOYER INFO:");
  console.log("   Address           :", deployer.address);
  console.log("   Token Balance     :", ethers.formatUnits(deployerBalance, decimals), symbol);
  console.log("");
  console.log("=".repeat(60));
  console.log("");
  
  // ==========================================================================
  // STEP 6: Show next steps for students
  // ==========================================================================
  console.log("📚 NEXT STEPS FOR STUDENTS:");
  console.log("");
  console.log("1️⃣  Open Hardhat console:");
  console.log("   npx hardhat console --network localhost");
  console.log("");
  console.log("2️⃣  Attach to your deployed contract:");
  console.log(`   const token = await ethers.getContractAt("Zeyad", "${contractAddress}")`);
  console.log("");
  console.log("3️⃣  Get test accounts:");
  console.log("   const [owner, student1, student2] = await ethers.getSigners()");
  console.log("");
  console.log("4️⃣  Check your balance:");
  console.log("   const bal = await token.balanceOf(owner.address)");
  console.log("   console.log(ethers.formatUnits(bal, 18))");
  console.log("");
  console.log("5️⃣  Send tokens to a student:");
  console.log('   await token.transfer(student1.address, ethers.parseUnits("100", 18))');
  console.log("");
  console.log("6️⃣  Check student's balance:");
  console.log("   const bal2 = await token.balanceOf(student1.address)");
  console.log("   console.log(ethers.formatUnits(bal2, 18))");
  console.log("");
  console.log("=".repeat(60));
  console.log("");
}

// ============================================================================
// ERROR HANDLING
// ============================================================================
// This catches any errors during deployment and shows them clearly

main()
  .then(() => {
    console.log("✅ Deployment script completed successfully!\n");
    process.exit(0); // Exit with success code
  })
  .catch((error) => {
    console.error("\n❌ DEPLOYMENT FAILED!");
    console.error("=".repeat(60));
    console.error("Error:", error.message);
    console.error("=".repeat(60));
    console.error("\n💡 COMMON ISSUES:");
    console.error("   - Make sure Hardhat node is running (npx hardhat node)");
    console.error("   - Check that you compiled the contract (npx hardhat compile)");
    console.error("   - Verify your hardhat.config.js is correct");
    console.error("");
    process.exit(1); // Exit with error code
  });

// ============================================================================
// STUDENT NOTES
// ============================================================================
/*
WHAT THIS SCRIPT DOES:
----------------------
1. Gets a deployer account (your wallet)
2. Deploys the Zeyad token contract
3. Waits for deployment to complete
4. Reads contract information
5. Displays everything in a nice format
6. Shows you what to do next

HOW TO RUN THIS SCRIPT:
-----------------------
Terminal 1: Start local blockchain
  npx hardhat node

Terminal 2: Deploy the contract
  npx hardhat run scripts/deploy.js --network localhost

WHAT HAPPENS WHEN YOU DEPLOY:
------------------------------
1. A transaction is sent to the blockchain
2. The Zeyad contract constructor runs
3. 20,000 ZYD tokens are minted to your address
4. The contract is now live and has an address
5. Anyone can interact with it using that address

UNDERSTANDING THE OUTPUT:
-------------------------
- Contract Address: Where your token lives on the blockchain
- Token Name: "Zeyad" (what wallets will display)
- Symbol: "ZYD" (the ticker symbol)
- Total Supply: 20,000 ZYD (all tokens that exist)
- Deployer Balance: 20,000 ZYD (you got all the tokens!)

WHY USE --network localhost?
-----------------------------
- "localhost" means your local Hardhat node
- It's free (fake ETH, fake transactions)
- Perfect for learning and testing
- No real money involved!

LATER: DEPLOYING TO REAL NETWORKS
----------------------------------
For testnets (Sepolia, Goerli) or mainnet:
1. Get real testnet ETH from a faucet
2. Add your private key to hardhat.config.js (NEVER share it!)
3. Add the network configuration
4. Run: npx hardhat run scripts/deploy.js --network sepolia

But for learning, always use localhost first!
*/
