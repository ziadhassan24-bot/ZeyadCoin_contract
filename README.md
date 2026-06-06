# 🎓 Zeyad Token (ZYD) - Student Learning Project

A beginner-friendly ERC-20 token project for students learning Solidity, Hardhat, and blockchain development.

---

## 📋 Project Overview

| Property       | Value           |
|----------------|-----------------|
| Token Name     | Zeyad           |
| Symbol         | ZYD             |
| Total Supply   | 20,000 ZYD      |
| Decimals       | 18 (standard)   |
| Standard       | ERC-20          |
| Purpose        | Student Learning|

**What can students do?**
- ✅ Send tokens to each other
- ✅ Check their token balance
- ✅ Approve others to spend their tokens
- ✅ Learn how blockchain and smart contracts work!

---

## 🎯 Learning Objectives

By completing this project, you will learn:

1. **Solidity Basics**
   - How to write a smart contract
   - Understanding ERC-20 token standard
   - Using OpenZeppelin libraries

2. **Hardhat Development**
   - Setting up a blockchain development environment
   - Compiling and deploying contracts
   - Writing and running tests

3. **Blockchain Concepts**
   - What is a token?
   - How do transfers work?
   - Understanding gas and transactions
   - Using a local blockchain for testing

---

## 📁 Project Structure

```
cryoto/
├── contracts/
│   └── ZeyadCoin.sol          ← Your ERC-20 token contract (heavily commented!)
├── scripts/
│   └── deploy.js              ← Deployment script with explanations
├── test/
│   └── ZeyadCoin.test.js      ← Automated tests with learning notes
├── hardhat.config.js          ← Hardhat configuration (explained)
├── package.json               ← Project dependencies
└── README.md                  ← This file!
```

---

## 🚀 Getting Started

### Prerequisites

You need **ONE** of these installed:

**Option A: Node.js (Recommended for beginners)**
- Download from: https://nodejs.org
- Choose the LTS version (e.g., 20.x)
- Includes npm (package manager)

**Option B: Docker**
- Download from: https://docker.com/get-started/
- Good if you already use Docker

---

## 📦 Installation & Setup

### Option A: Using Node.js (Easiest)

#### Step 1: Install Dependencies

Open a terminal in this folder and run:

```bash
npm install
```

This downloads:
- Hardhat (development environment)
- OpenZeppelin contracts (secure ERC-20 code)
- Testing tools (Chai, Ethers.js)

**What if it fails?**
- Make sure Node.js is installed: `node --version`
- Make sure you're in the right folder
- Try deleting `node_modules` and running `npm install` again

#### Step 2: Compile the Contract

```bash
npx hardhat compile
```

This converts your Solidity code into bytecode that can run on Ethereum.

**Expected output:**
```
Compiled 1 Solidity file successfully
```

#### Step 3: Run Tests

```bash
npx hardhat test
```

This runs automated tests to verify everything works correctly.

**Expected output:**
```
  Zeyad Token - Student Learning Tests
    📋 Deployment
      ✓ Should have correct name and symbol
      ✓ Should have 18 decimals (ERC20 standard)
      ✓ Should mint 20,000 ZYD tokens to the owner
      ✓ Should give students zero tokens initially
    💸 Transfers Between Students
      ✓ Owner can transfer tokens to a student
      ✓ Student can transfer tokens to another student
      ... (more tests)

  15 passing (2s)
```

---

### Option B: Using Docker

#### Step 1: Run Container

```bash
docker run -it --rm -v "%cd%":/app -w /app -p 8545:8545 node:24-slim sh
```

#### Step 2: Inside Container

```bash
npm install
npx hardhat compile
npx hardhat test
```

---

## 🎮 Deploying & Interacting with Your Token

### Step 1: Start a Local Blockchain

Open **Terminal 1** and run:

```bash
npx hardhat node
```

**What you'll see:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
... (18 more accounts)
```

**Important:** Keep this terminal running! It's your local blockchain.

---

### Step 2: Deploy the Token

Open **Terminal 2** and run:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

**What you'll see:**
```
🚀 Starting Zeyad Token Deployment...
============================================================
📍 Deploying contract with account: 0xf39Fd...
💰 Deployer balance: 10000.0 ETH
============================================================

📦 Loading Zeyad contract factory...
⏳ Deploying contract to blockchain...
✅ Contract deployed successfully!

============================================================
🎉 ZEYAD TOKEN DEPLOYED SUCCESSFULLY!
============================================================

📋 CONTRACT DETAILS:
   Contract Address  : 0x5FbDB2315678afecb367f032d93F642f64180aa3
   Token Name        : Zeyad
   Symbol            : ZYD
   Decimals          : 18
   Total Supply      : 20000.0 ZYD

👤 DEPLOYER INFO:
   Address           : 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
   Token Balance     : 20000.0 ZYD
```

**📝 IMPORTANT:** Copy the **Contract Address** - you'll need it!

---

### Step 3: Interact with Your Token

Open **Terminal 3** (or use Terminal 2) and run:

```bash
npx hardhat console --network localhost
```

Now you're in an interactive JavaScript console connected to your local blockchain!

#### Get Test Accounts

```javascript
const [owner, student1, student2, student3] = await ethers.getSigners()

console.log("Owner:", owner.address)
console.log("Student 1:", student1.address)
console.log("Student 2:", student2.address)
```

#### Connect to Your Deployed Token

```javascript
// Replace with YOUR contract address from Step 2!
const token = await ethers.getContractAt("Zeyad", "0x5FbDB2315678afecb367f032d93F642f64180aa3")
```

#### Check Token Info

```javascript
await token.name()        // Returns: "Zeyad"
await token.symbol()      // Returns: "ZYD"
await token.totalSupply() // Returns: 20000000000000000000000 (20,000 * 10^18)
```

#### Check Your Balance

```javascript
const balance = await token.balanceOf(owner.address)
console.log("Balance:", ethers.formatUnits(balance, 18), "ZYD")
// Output: Balance: 20000.0 ZYD
```

#### Send Tokens to a Student

```javascript
// Send 100 ZYD to student1
await token.transfer(student1.address, ethers.parseUnits("100", 18))

// Check student1's balance
const bal = await token.balanceOf(student1.address)
console.log("Student 1 balance:", ethers.formatUnits(bal, 18), "ZYD")
// Output: Student 1 balance: 100.0 ZYD
```

#### Student Sends to Another Student

```javascript
// Student1 sends 30 ZYD to student2
await token.connect(student1).transfer(student2.address, ethers.parseUnits("30", 18))

// Check balances
const bal1 = await token.balanceOf(student1.address)
const bal2 = await token.balanceOf(student2.address)

console.log("Student 1:", ethers.formatUnits(bal1, 18), "ZYD") // 70.0 ZYD
console.log("Student 2:", ethers.formatUnits(bal2, 18), "ZYD") // 30.0 ZYD
```

#### Approve and TransferFrom (Advanced)

```javascript
// Student1 approves student2 to spend 50 ZYD
await token.connect(student1).approve(student2.address, ethers.parseUnits("50", 18))

// Student2 transfers FROM student1 TO student3
await token.connect(student2).transferFrom(
  student1.address,
  student3.address,
  ethers.parseUnits("20", 18)
)

// Check student3's balance
const bal3 = await token.balanceOf(student3.address)
console.log("Student 3:", ethers.formatUnits(bal3, 18), "ZYD") // 20.0 ZYD
```

---

## 🎓 Understanding Key Concepts

### What is 10^18?

Tokens have **decimals** (like dollars have cents). With 18 decimals:
- 1 ZYD = 1,000,000,000,000,000,000 smallest units
- This allows for very precise amounts (like 0.000000000000000001 ZYD)

**Always use these helpers:**
- `ethers.parseUnits("100", 18)` - Convert 100 ZYD to smallest units
- `ethers.formatUnits(balance, 18)` - Convert smallest units to readable ZYD

### What is msg.sender?

`msg.sender` is whoever is calling the function RIGHT NOW.
- When you deploy: `msg.sender` = your address
- When student1 calls transfer: `msg.sender` = student1's address

### What is .connect()?

`.connect(account)` changes who is calling the function:
- `token.transfer(...)` - Owner calls it
- `token.connect(student1).transfer(...)` - Student1 calls it

---

## 🐛 Common Beginner Mistakes & Fixes

### ❌ Mistake 1: Forgetting to multiply by 10^18

```javascript
// WRONG - sends 100 wei (0.0000000000000001 ZYD)
await token.transfer(student1.address, 100)

// RIGHT - sends 100 ZYD
await token.transfer(student1.address, ethers.parseUnits("100", 18))
```

### ❌ Mistake 2: Trying to send more than you have

```javascript
// Check balance first!
const balance = await token.balanceOf(owner.address)
console.log(ethers.formatUnits(balance, 18))

// Then transfer less than your balance
```

### ❌ Mistake 3: Wrong network

```javascript
// Make sure you're on localhost network
npx hardhat console --network localhost  // ✅ Correct
npx hardhat console                      // ❌ Wrong (uses hardhat network)
```

### ❌ Mistake 4: Node not running

```
Error: connect ECONNREFUSED 127.0.0.1:8545
```

**Fix:** Start the node first: `npx hardhat node`

### ❌ Mistake 5: Wrong contract address

```javascript
// Use the address from YOUR deployment, not the example!
const token = await ethers.getContractAt("Zeyad", "YOUR_ADDRESS_HERE")
```

---

## 📚 Learning Resources

### Understanding ERC-20
- [ERC-20 Token Standard](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/)
- [OpenZeppelin ERC-20 Docs](https://docs.openzeppelin.com/contracts/erc20)

### Solidity Tutorials
- [Solidity by Example](https://solidity-by-example.org/)
- [CryptoZombies](https://cryptozombies.io/) - Interactive tutorial

### Hardhat Documentation
- [Hardhat Getting Started](https://hardhat.org/getting-started/)
- [Hardhat Tutorial](https://hardhat.org/tutorial)

### Ethers.js (for interacting with contracts)
- [Ethers.js Documentation](https://docs.ethers.org/)

---

## 🔒 Security Notes for Students

### ⚠️ NEVER share your private keys!
- Private keys = full access to your wallet
- Anyone with your key can steal your funds
- Use test accounts for learning

### ⚠️ Always test locally first!
- Use Hardhat's local network (free, safe)
- Then try testnets (Sepolia, Goerli)
- Only deploy to mainnet when you're 100% sure

### ⚠️ Smart contracts are permanent!
- Once deployed, you can't change the code
- Test thoroughly before deploying
- Use audited code (like OpenZeppelin)

### ⚠️ Gas costs real money on mainnet!
- Every transaction costs gas (paid in ETH)
- Complex operations cost more gas
- Always estimate gas before deploying

---

## 🎯 Next Steps for Advanced Students

Once you're comfortable with the basics, try:

1. **Add More Features**
   - Add a `mint()` function (owner only)
   - Add a `burn()` function to destroy tokens
   - Add a pause mechanism for emergencies

2. **Deploy to a Testnet**
   - Get test ETH from a faucet
   - Deploy to Sepolia or Goerli
   - Verify your contract on Etherscan

3. **Build a Frontend**
   - Create a React app
   - Connect with MetaMask
   - Let users transfer tokens via a UI

4. **Learn More Standards**
   - ERC-721 (NFTs)
   - ERC-1155 (Multi-token)
   - ERC-4626 (Tokenized Vaults)

---

## 🆘 Getting Help

### If something doesn't work:

1. **Read the error message carefully**
   - It usually tells you what's wrong!

2. **Check the common mistakes section above**

3. **Make sure you followed all steps in order**
   - Install dependencies
   - Compile
   - Start node
   - Deploy
   - Then interact

4. **Try cleaning and recompiling**
   ```bash
   npx hardhat clean
   npx hardhat compile
   ```

5. **Restart the Hardhat node**
   - Stop it (Ctrl+C)
   - Start it again: `npx hardhat node`

---

## 📝 Assignment Ideas for Teachers

### Beginner Level
1. Deploy the token and send tokens to 3 classmates
2. Check everyone's balance and verify the total supply is still 20,000
3. Write down what each function does in your own words

### Intermediate Level
1. Modify the contract to have 50,000 total supply instead of 20,000
2. Add a `burn()` function that lets anyone destroy their own tokens
3. Write a new test case for the burn function

### Advanced Level
1. Add a `mint()` function that only the owner can call
2. Add events and emit them when tokens are transferred
3. Deploy to Sepolia testnet and verify on Etherscan
4. Create a simple web interface using React and ethers.js

---

## 📄 License

MIT License - Free to use for learning and education!

---

## 🙏 Acknowledgments

- **OpenZeppelin** - For secure, audited smart contract libraries
- **Hardhat** - For the amazing development environment
- **Ethereum Community** - For building this incredible technology

---

## 📞 Support

If you're a student using this project and need help:
1. Read the comments in the code files (they're very detailed!)
2. Check the "Common Mistakes" section above
3. Ask your teacher or classmates
4. Search for the error message online

Happy learning! 🚀

---

**Remember:** Everyone starts as a beginner. Take your time, read the comments in the code, and don't be afraid to experiment. You can't break anything on a local blockchain - that's what it's for!
