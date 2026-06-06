# ZYD Faucet Setup Guide

## What This Does

The ZydFaucet contract releases real ZYD tokens to students who prove they answered a quiz correctly using cryptographic signatures.

---

## How It Works (Step by Step)

### 1. **Smart Contract Architecture**
- **ZydFaucet.sol**: The faucet contract that holds and distributes ZYD tokens
- **EIP-712 Signatures**: Cryptographic proof that you (the teacher) verified a student passed the quiz
- **Trusted Signer**: Your wallet address that creates signatures
- **Nonce System**: Each signature can only be used once to prevent replay attacks

### 2. **The Flow**
1. Student completes quiz on your website/app
2. Your backend verifies the quiz answers
3. If correct, your backend creates an EIP-712 signature with the student's wallet address
4. Student submits this signature to the faucet contract
5. Contract verifies the signature came from you (trusted signer)
6. Contract sends tokens to the student

---

## Deployment Steps

### Step 1: Clean and Compile

```cmd
npx hardhat clean
npx hardhat compile
```

**What this does**: Removes old compiled files and compiles both ZeyadCoin and ZydFaucet contracts.

---

### Step 2: Update Deploy Script

1. Open `scripts/deployFaucet.js`
2. Replace `[ZYD CONTRACT ADDRESS]` with your actual ZYD token address on Sepolia
3. The script will automatically use your wallet as the trusted signer

---

### Step 3: Deploy to Sepolia

```cmd
npx hardhat run scripts/deployFaucet.js --network sepolia
```

**What this does**: Deploys the ZydFaucet contract to Sepolia testnet and outputs the faucet address.

**Save the faucet address from the output!**

---

### Step 4: Fund the Faucet

1. Open `scripts/fundFaucet.js`
2. Replace `[ZYD CONTRACT ADDRESS]` with your ZYD token address
3. Replace `[FAUCET CONTRACT ADDRESS]` with the faucet address from Step 3
4. (Optional) Change `AMOUNT_TO_FUND` from "900" to whatever amount you want

```cmd
npx hardhat run scripts/fundFaucet.js --network sepolia
```

**What this does**: Transfers 900 ZYD tokens from your wallet into the faucet contract.

---

## Verification

After deployment and funding, verify on Etherscan:

1. Go to `https://sepolia.etherscan.io/address/[YOUR_FAUCET_ADDRESS]`
2. Check that the contract code is deployed
3. Go to the ZYD token page: `https://sepolia.etherscan.io/address/[YOUR_ZYD_ADDRESS]`
4. Click "Token Tracker" → "Holders"
5. Verify the faucet address appears with 900 ZYD

---

## What Each Contract Does

### **ZydFaucet.sol**

**State Variables**:
- `zydToken`: Reference to your ZYD token contract
- `trustedSigner`: Your wallet address (creates quiz signatures)
- `usedNonces`: Prevents reusing the same signature twice

**Key Functions**:

1. **`claim(amount, nonce, deadline, signature)`**
   - Called by students to claim their tokens
   - Verifies the signature is valid and from the trusted signer
   - Checks the signature hasn't expired (deadline)
   - Checks the nonce hasn't been used before
   - Transfers tokens to the student

2. **`withdrawTokens(amount)`** (owner only)
   - Allows you to withdraw leftover tokens from the faucet
   - Useful if you want to reclaim unused tokens

3. **`updateTrustedSigner(newSigner)`** (owner only)
   - Changes the wallet address that can create signatures
   - Useful if you want to use a different wallet

4. **`getBalance()`**
   - Returns how many ZYD tokens are left in the faucet

---

## EIP-712 Signature Explained

### What is EIP-712?
A standard for creating structured, typed signatures that wallets can display in a human-readable format.

### The Signature Structure
```
Domain: ZydFaucet v1 on chain 11155111 (Sepolia)
Message:
  - recipient: 0x1234... (student's wallet)
  - amount: 10000000000000000000 (10 ZYD)
  - nonce: 42 (unique ID)
  - deadline: 1735689600 (expires Dec 31, 2024)
```

### Why Use This?
- **Security**: Students can't fake signatures without your private key
- **Verifiable**: Anyone can verify the signature came from you
- **Expirable**: Signatures can have time limits
- **Non-replayable**: Each nonce can only be used once

---

## Next Steps (Creating Signatures)

After deployment, you'll need a backend/script to create signatures. Here's what it needs to do:

1. Use ethers.js or web3.js to sign EIP-712 messages
2. Structure: `{ recipient, amount, nonce, deadline }`
3. Sign with your private key (trusted signer)
4. Send the signature to the student
5. Student calls `faucet.claim(amount, nonce, deadline, signature)`

**Important**: Keep track of nonce values to ensure each is unique!

---

## Security Notes

1. **Private Key Security**: The trusted signer's private key must be kept secure. If compromised, anyone can drain the faucet.
2. **Nonce Management**: Each nonce must be unique. Reusing nonces will fail.
3. **Deadline Management**: Set reasonable deadlines (e.g., 1 hour) to limit signature validity.
4. **Amount Limits**: Consider limiting the max amount per claim in your backend logic.

---

## Common Issues

### "Signature expired"
- The `deadline` parameter has passed. Create a new signature with a future deadline.

### "Nonce already used"
- This nonce was already claimed. Use a new unique nonce.

### "Invalid signature"
- The signature doesn't match the trusted signer
- Check that you're signing with the correct private key
- Verify the message structure matches exactly

### "Transfer failed"
- The faucet doesn't have enough tokens
- Run the fund script again or use `withdrawTokens` to check balance

---

## Contract Addresses

After deployment, save these addresses:

- **ZYD Token**: `[YOUR_ZYD_ADDRESS_HERE]`
- **ZydFaucet**: `[YOUR_FAUCET_ADDRESS_HERE]`
- **Trusted Signer**: `[YOUR_WALLET_ADDRESS_HERE]`
- **Network**: Sepolia (Chain ID: 11155111)

---

## For Your Students

When explaining to students:

1. **"A faucet is a smart contract that holds tokens and gives them out under certain conditions."**
2. **"You get a signature from me after passing the quiz, which proves you earned the tokens."**
3. **"The signature is like a ticket - you can only use it once, and it expires."**
4. **"The blockchain verifies my signature automatically, so I don't have to manually send tokens."**
5. **"This is how many Web3 apps work - you earn credentials (signatures) that unlock rewards."**

---

## Commands Reference

```cmd
# Clean and compile
npx hardhat clean
npx hardhat compile

# Deploy faucet
npx hardhat run scripts/deployFaucet.js --network sepolia

# Fund faucet with tokens
npx hardhat run scripts/fundFaucet.js --network sepolia

# Interact with faucet (console)
npx hardhat console --network sepolia
```
