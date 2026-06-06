# 🌐 Deploy Zeyad Token to Sepolia Testnet

This guide shows you how to deploy your token to a **real Ethereum test network** (Sepolia).

---

## ⚠️ CRITICAL SECURITY WARNING

**The private key you shared is Hardhat's default test account!**

```
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
```

**This key is PUBLIC and known by everyone!**

### ✅ Safe to use for:
- Local Hardhat testing
- Sepolia testnet (with small amounts of test ETH)
- Learning and experimentation

### ❌ NEVER use for:
- Ethereum mainnet
- Any real funds
- Production applications

**For real deployments, create a NEW wallet in MetaMask and use that private key!**

---

## 📋 Prerequisites

- [x] Node.js installed ✓
- [x] Project dependencies installed (`npm install`) ✓
- [x] Contract compiled (`npx hardhat compile`) ✓
- [x] `.env` file created with your keys ✓
- [ ] Sepolia test ETH (we'll get this next)

---

## 🚰 Step 1: Get Sepolia Test ETH

You need test ETH to pay for gas fees when deploying.

### Option A: Alchemy Faucet (Recommended)
1. Go to: https://www.alchemy.com/faucets/ethereum-sepolia
2. Enter your address: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
3. Complete the captcha
4. Wait for test ETH (usually instant)

### Option B: Sepolia PoW Faucet
1. Go to: https://sepolia-faucet.pk910.de/
2. Enter your address
3. Mine for test ETH (takes a few minutes)

### Option C: Google Cloud Faucet
1. Go to: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
2. Sign in with Google
3. Request test ETH

### Verify You Received ETH
Check your balance on Etherscan:
https://sepolia.etherscan.io/address/0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

You should see at least 0.1 ETH (enough for several deployments).

---

## 🚀 Step 2: Deploy to Sepolia

Once you have test ETH, deploy your contract:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Expected Output:
```
🚀 Starting Zeyad Token Deployment...
============================================================
📍 Deploying contract with account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
💰 Deployer balance: 0.5 ETH
============================================================

📦 Loading Zeyad contract factory...
⏳ Deploying contract to blockchain...
✅ Contract deployed successfully!

============================================================
🎉 ZEYAD TOKEN DEPLOYED SUCCESSFULLY!
============================================================

📋 CONTRACT DETAILS:
   Contract Address  : 0x1234567890abcdef1234567890abcdef12345678
   Token Name        : Zeyad
   Symbol            : ZYD
   Decimals          : 18
   Total Supply      : 20000.0 ZYD

👤 DEPLOYER INFO:
   Address           : 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
   Token Balance     : 20000.0 ZYD
============================================================
```

**📝 IMPORTANT:** Copy the **Contract Address** - you'll need it!

---

## 🔍 Step 3: Verify on Etherscan

1. Go to Sepolia Etherscan: https://sepolia.etherscan.io/
2. Paste your contract address in the search bar
3. You should see:
   - Contract creation transaction
   - Your token balance
   - Transaction history

---

## 🦊 Step 4: Add Token to MetaMask

### Install MetaMask (if you haven't)
1. Go to: https://metamask.io/
2. Install the browser extension
3. Create or import a wallet

### Switch to Sepolia Network
1. Open MetaMask
2. Click the network dropdown (top left)
3. Enable "Show test networks" in settings
4. Select "Sepolia test network"

### Import Your Test Account
1. Click the account icon (top right)
2. Select "Import Account"
3. Paste your private key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
4. Click "Import"

**⚠️ Remember: This is a TEST account. Never use it for real funds!**

### Add Your Token
1. In MetaMask, click "Import tokens"
2. Paste your contract address
3. Token symbol (ZYD) and decimals (18) should auto-fill
4. Click "Add Custom Token"
5. You should see 20,000 ZYD in your wallet! 🎉

---

## 💸 Step 5: Send Tokens

Now you can send tokens to anyone!

### Using MetaMask
1. Click "Send" in MetaMask
2. Select ZYD token
3. Enter recipient address
4. Enter amount (e.g., 100 ZYD)
5. Confirm transaction
6. Wait for confirmation (~15 seconds)

### Using Hardhat Console
```bash
npx hardhat console --network sepolia
```

```javascript
// Connect to your deployed token
const token = await ethers.getContractAt("Zeyad", "YOUR_CONTRACT_ADDRESS")

// Get accounts
const [owner] = await ethers.getSigners()

// Send 100 ZYD to someone
await token.transfer("0xRECIPIENT_ADDRESS", ethers.parseUnits("100", 18))

// Check balance
const bal = await token.balanceOf("0xRECIPIENT_ADDRESS")
console.log(ethers.formatUnits(bal, 18), "ZYD")
```

---

## 📊 Step 6: View on Etherscan

Every transaction is public and visible on Etherscan!

### View Your Token
```
https://sepolia.etherscan.io/token/YOUR_CONTRACT_ADDRESS
```

You can see:
- Total supply
- Number of holders
- All transfers
- Contract code

### View Your Transactions
```
https://sepolia.etherscan.io/address/0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
```

You can see:
- All your transactions
- Token balances
- Transaction history
- Gas fees paid

---

## 🎓 Understanding What Just Happened

### You Deployed to a REAL Blockchain!
- Your contract is now on Sepolia (a public Ethereum test network)
- Anyone can see it on Etherscan
- Anyone can interact with it
- It will exist forever (or until Sepolia is deprecated)

### This is Almost Like Mainnet
- Same process as deploying to real Ethereum
- Same tools (Hardhat, MetaMask, Etherscan)
- Same gas fees (but with free test ETH)
- Only difference: test ETH has no value

### What You Learned
- How to get test ETH from faucets
- How to deploy to a public network
- How to verify contracts on Etherscan
- How to add custom tokens to MetaMask
- How to send tokens using a wallet
- How blockchain explorers work

---

## 🐛 Troubleshooting

### Error: "Insufficient funds"
**Cause:** Not enough test ETH for gas fees.
**Fix:** Get more test ETH from a faucet.

### Error: "Invalid API key"
**Cause:** Wrong Alchemy API key in `.env` file.
**Fix:** Check your `.env` file and make sure the key is correct.

### Error: "Nonce too high"
**Cause:** Transaction order got messed up.
**Fix:** Reset your MetaMask account (Settings > Advanced > Reset Account).

### Error: "Network request failed"
**Cause:** Network connection issue or Alchemy service down.
**Fix:** Check your internet connection, try again in a few minutes.

### Transaction Pending Forever
**Cause:** Gas price too low or network congestion.
**Fix:** Wait longer (up to 5 minutes) or increase gas price.

---

## 💰 Gas Costs

Deploying to Sepolia costs gas (paid in test ETH):

| Operation | Approximate Cost |
|-----------|------------------|
| Deploy Contract | 0.001 - 0.005 ETH |
| Transfer Tokens | 0.0001 - 0.0005 ETH |
| Approve | 0.0001 - 0.0003 ETH |

**On mainnet, these would cost REAL money!**
- At $3,000/ETH, deploying costs $3-$15
- Always test on Sepolia first!

---

## 🎯 Next Steps

### Share Your Token!
- Send the contract address to friends
- They can add it to MetaMask
- Send them some ZYD tokens
- Watch transactions on Etherscan

### Verify Your Contract (Advanced)
Make your contract code public on Etherscan:
```bash
npx hardhat verify --network sepolia YOUR_CONTRACT_ADDRESS
```

### Deploy to Mainnet (When Ready)
1. **Create a NEW wallet** (never use test keys!)
2. **Get REAL ETH** (costs money!)
3. **Triple-check everything**
4. Change network to `mainnet` in deploy command
5. **This is permanent and costs real money!**

---

## 🔒 Security Reminders

### ✅ DO:
- Use test networks for learning
- Keep private keys in `.env` file
- Add `.env` to `.gitignore`
- Use hardware wallets for mainnet
- Test thoroughly before mainnet

### ❌ DON'T:
- Share private keys publicly
- Commit `.env` to git
- Use test keys on mainnet
- Deploy to mainnet without testing
- Store large amounts on test keys

---

## 🎉 Congratulations!

You just deployed a real ERC-20 token to a public blockchain!

Your token:
- ✅ Lives on Sepolia testnet
- ✅ Is visible on Etherscan
- ✅ Works with MetaMask
- ✅ Can be sent to anyone
- ✅ Follows ERC-20 standard
- ✅ Is a real smart contract!

**You're now a blockchain developer!** 🚀

---

## 📚 Learn More

- [Sepolia Testnet Info](https://sepolia.dev/)
- [Etherscan Documentation](https://docs.etherscan.io/)
- [MetaMask Guide](https://metamask.io/faqs/)
- [Alchemy Documentation](https://docs.alchemy.com/)
- [Hardhat Network Guide](https://hardhat.org/hardhat-network/)

---

**Remember:** This is a learning project. The private key you're using is public and should NEVER be used for real funds. When you're ready for mainnet, create a new wallet and keep that key absolutely secret!
