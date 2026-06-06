# 🔧 Troubleshooting Guide - Zeyad Token Project

## Installation Issues

### ❌ Problem: "npm: command not found" or "node: command not found"

**Cause:** Node.js is not installed or not in your PATH.

**Solution:**
1. Download Node.js from https://nodejs.org (LTS version)
2. Run the installer
3. **Important:** Check "Add to PATH" during installation
4. Close and reopen your terminal
5. Verify: `node --version` and `npm --version`

---

### ❌ Problem: "npm install" fails with permission errors

**On Windows:**
```bash
# Run terminal as Administrator
# Or try:
npm install --legacy-peer-deps
```

**On Mac/Linux:**
```bash
# Don't use sudo! Instead:
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
npm install
```

---

### ❌ Problem: "Cannot find module '@nomicfoundation/hardhat-toolbox'"

**Cause:** Dependencies not installed.

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json  # Mac/Linux
rmdir /s node_modules & del package-lock.json  # Windows

# Reinstall
npm install
```

---

## Compilation Issues

### ❌ Problem: "Error HH606: The project cannot be compiled"

**Cause:** Syntax error in Solidity code.

**Solution:**
1. Read the error message carefully - it shows the line number
2. Check for:
   - Missing semicolons `;`
   - Mismatched brackets `{}`
   - Typos in function names
3. Compare your code with the original
4. Run `npx hardhat clean` then `npx hardhat compile`

---

### ❌ Problem: "Source file requires different compiler version"

**Cause:** Solidity version mismatch.

**Solution:**
Check `hardhat.config.js`:
```javascript
solidity: {
  version: "0.8.24",  // Must match pragma in .sol file
}
```

And `ZeyadCoin.sol`:
```solidity
pragma solidity ^0.8.24;  // Must be compatible
```

---

## Network & Connection Issues

### ❌ Problem: "Error: connect ECONNREFUSED 127.0.0.1:8545"

**Cause:** Hardhat node is not running.

**Solution:**
1. Open a new terminal
2. Run: `npx hardhat node`
3. Keep it running
4. In another terminal, run your command with `--network localhost`

---

### ❌ Problem: "Error: could not detect network"

**Cause:** Wrong network specified or node not running.

**Solution:**
```bash
# Make sure to specify the network
npx hardhat run scripts/deploy.js --network localhost

# NOT just:
npx hardhat run scripts/deploy.js  # This uses in-memory network
```

---

### ❌ Problem: "Invalid nonce. Expected X but got Y"

**Cause:** Transaction order got messed up (usually after restarting node).

**Solution:**
1. Stop the Hardhat node (Ctrl+C)
2. Start it again: `npx hardhat node`
3. Redeploy your contract
4. If using MetaMask: Settings > Advanced > Reset Account

---

## Deployment Issues

### ❌ Problem: "Contract not found" or "No contract deployed at address"

**Cause:** Using wrong contract address or deployed to different network.

**Solution:**
1. Make sure Hardhat node is running
2. Deploy the contract: `npx hardhat run scripts/deploy.js --network localhost`
3. Copy the EXACT contract address from the output
4. Use that address in console:
   ```javascript
   const token = await ethers.getContractAt("Zeyad", "YOUR_ACTUAL_ADDRESS")
   ```

---

### ❌ Problem: "Error: insufficient funds for intrinsic transaction cost"

**Cause:** Account has no ETH (shouldn't happen on local network).

**Solution:**
- On local network: Restart the node (accounts reset with 10,000 ETH each)
- On testnet: Get test ETH from a faucet

---

## Console & Interaction Issues

### ❌ Problem: "TypeError: token.transfer is not a function"

**Cause:** Token variable not properly initialized.

**Solution:**
```javascript
// Make sure you did this first:
const token = await ethers.getContractAt("Zeyad", "CONTRACT_ADDRESS")

// NOT:
const token = "CONTRACT_ADDRESS"  // Wrong!
```

---

### ❌ Problem: "Error: call revert exception"

**Cause:** Transaction failed (e.g., insufficient balance, not approved).

**Solution:**
1. Check the specific error message
2. Common causes:
   - Trying to transfer more tokens than you have
   - Trying to transferFrom without approval
   - Using wrong address

```javascript
// Always check balance first
const bal = await token.balanceOf(owner.address)
console.log("Balance:", ethers.formatUnits(bal, 18))

// Then transfer less than balance
await token.transfer(student1.address, ethers.parseUnits("100", 18))
```

---

### ❌ Problem: Transferred tokens but balance shows weird number

**Cause:** Forgot to multiply by 10^18 or divide when displaying.

**Solution:**
```javascript
// WRONG - sends 100 wei (0.0000000000000001 ZYD)
await token.transfer(student1.address, 100)

// RIGHT - sends 100 ZYD
await token.transfer(student1.address, ethers.parseUnits("100", 18))

// WRONG - displays wei
const bal = await token.balanceOf(student1.address)
console.log(bal)  // Shows: 100000000000000000000

// RIGHT - displays ZYD
console.log(ethers.formatUnits(bal, 18))  // Shows: 100.0
```

---

### ❌ Problem: "Error: invalid address"

**Cause:** Typo in address or using wrong format.

**Solution:**
```javascript
// Addresses must:
// - Start with 0x
// - Be 42 characters long (0x + 40 hex characters)
// - Use valid hex characters (0-9, a-f)

// WRONG
"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb9226"  // Too short

// RIGHT
"0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"  // 42 characters
```

---

## Testing Issues

### ❌ Problem: Tests fail with "AssertionError: Expected X to equal Y"

**Cause:** Contract behavior doesn't match test expectations.

**Solution:**
1. Read the test name to understand what it's checking
2. Read the error message to see what was expected vs actual
3. Check if you modified the contract
4. Make sure contract is compiled: `npx hardhat compile`
5. Run tests again: `npx hardhat test`

---

### ❌ Problem: "Error: VM Exception while processing transaction: reverted with reason string 'ERC20InsufficientBalance'"

**Cause:** This is actually CORRECT behavior! The test is checking that transfers fail when you don't have enough tokens.

**Solution:**
This is not an error - it's a test passing! Look for:
```
✓ Should fail if sender has insufficient balance
```

---

## Common Beginner Mistakes

### ❌ Mistake 1: Not starting the node

```bash
# WRONG - trying to deploy without node running
npx hardhat run scripts/deploy.js --network localhost
# Error: ECONNREFUSED

# RIGHT - start node first
# Terminal 1:
npx hardhat node

# Terminal 2:
npx hardhat run scripts/deploy.js --network localhost
```

---

### ❌ Mistake 2: Using wrong network

```bash
# If you deployed to localhost, you must use localhost in console
npx hardhat console --network localhost

# NOT:
npx hardhat console  # This uses a different network!
```

---

### ❌ Mistake 3: Forgetting to compile after changes

```bash
# After editing ZeyadCoin.sol:
npx hardhat compile  # Must compile!
npx hardhat test     # Then test
```

---

### ❌ Mistake 4: Not using .connect() for different accounts

```javascript
// WRONG - owner is always the caller
await token.transfer(student2.address, ethers.parseUnits("10", 18))  // Owner sends

// RIGHT - student1 is the caller
await token.connect(student1).transfer(student2.address, ethers.parseUnits("10", 18))  // Student1 sends
```

---

### ❌ Mistake 5: Reusing old contract address after restarting node

```javascript
// When you restart the node, contracts are GONE
// You must:
// 1. Redeploy the contract
// 2. Use the NEW address

// Don't reuse old addresses!
```

---

## Windows-Specific Issues

### ❌ Problem: "execution of scripts is disabled on this system"

**Cause:** PowerShell execution policy.

**Solution:**
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Or use Command Prompt (cmd) instead of PowerShell
```

---

### ❌ Problem: Path with spaces causes issues

**Cause:** Folder path has spaces (e.g., "My Documents").

**Solution:**
```bash
# Use quotes around paths
cd "C:\Users\zyado\OneDrive\Desktop\cryoto"

# Or move project to path without spaces
C:\projects\cryoto
```

---

## Mac/Linux-Specific Issues

### ❌ Problem: "Permission denied" when running npm

**Solution:**
```bash
# Don't use sudo! Instead:
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

---

### ❌ Problem: "command not found: npx"

**Solution:**
```bash
# Reinstall Node.js using nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install --lts
nvm use --lts
```

---

## Still Stuck?

### Debugging Checklist

- [ ] Node.js installed? (`node --version`)
- [ ] Dependencies installed? (`npm install`)
- [ ] Contract compiled? (`npx hardhat compile`)
- [ ] Hardhat node running? (separate terminal)
- [ ] Using correct network? (`--network localhost`)
- [ ] Using correct contract address?
- [ ] Using `ethers.parseUnits()` for amounts?
- [ ] Using `.connect()` for different accounts?

### Get More Help

1. **Read the error message carefully** - it usually tells you what's wrong!

2. **Check the code comments** - they explain how everything works

3. **Run tests** - they show you how the contract should be used:
   ```bash
   npx hardhat test --verbose
   ```

4. **Start fresh**:
   ```bash
   # Stop everything (Ctrl+C)
   npx hardhat clean
   rm -rf node_modules package-lock.json
   npm install
   npx hardhat compile
   npx hardhat test
   ```

5. **Search online**:
   - Copy the error message
   - Search on Google
   - Check Hardhat documentation: https://hardhat.org/docs

6. **Ask for help**:
   - Show the EXACT error message
   - Show what command you ran
   - Show your code if you modified it

---

## Emergency Reset

If everything is broken and you want to start over:

```bash
# 1. Stop all running processes (Ctrl+C in all terminals)

# 2. Clean everything
npx hardhat clean
rm -rf node_modules package-lock.json artifacts cache

# 3. Reinstall
npm install

# 4. Compile
npx hardhat compile

# 5. Test
npx hardhat test

# 6. If tests pass, you're good to go!
```

---

**Remember:** Every developer encounters errors. They're not failures - they're learning opportunities! Read the error messages, try to understand what went wrong, and don't give up. You've got this! 💪
