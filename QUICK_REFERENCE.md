# 🚀 Quick Reference Guide - Zeyad Token

## Essential Commands

### Setup (Run Once)
```bash
npm install              # Install dependencies
npx hardhat compile      # Compile contract
```

### Testing
```bash
npx hardhat test         # Run all tests
npx hardhat test --grep "transfer"  # Run specific test
```

### Local Deployment
```bash
# Terminal 1: Start blockchain
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Terminal 3: Interact
npx hardhat console --network localhost
```

---

## Console Commands Cheat Sheet

### Setup in Console
```javascript
// Get accounts
const [owner, student1, student2, student3] = await ethers.getSigners()

// Connect to deployed token (replace with YOUR address!)
const token = await ethers.getContractAt("Zeyad", "0x5FbDB2315678afecb367f032d93F642f64180aa3")
```

### Read Token Info
```javascript
await token.name()                          // "Zeyad"
await token.symbol()                        // "ZYD"
await token.decimals()                      // 18
await token.totalSupply()                   // 20000000000000000000000
```

### Check Balances
```javascript
// Get balance (returns in wei - smallest unit)
const bal = await token.balanceOf(owner.address)

// Convert to readable format
console.log(ethers.formatUnits(bal, 18), "ZYD")
```

### Transfer Tokens
```javascript
// Owner sends 100 ZYD to student1
await token.transfer(student1.address, ethers.parseUnits("100", 18))

// Student1 sends 30 ZYD to student2
await token.connect(student1).transfer(student2.address, ethers.parseUnits("30", 18))
```

### Approve & TransferFrom
```javascript
// Student1 approves student2 to spend 50 ZYD
await token.connect(student1).approve(student2.address, ethers.parseUnits("50", 18))

// Check allowance
await token.allowance(student1.address, student2.address)

// Student2 transfers FROM student1 TO student3
await token.connect(student2).transferFrom(
  student1.address,
  student3.address,
  ethers.parseUnits("20", 18)
)
```

---

## Important Addresses (Hardhat Default Accounts)

```
Account #0 (Owner):
0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

Account #1 (Student 1):
0x70997970C51812dc3A010C7d01b50e0d17dc79C8

Account #2 (Student 2):
0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC

Account #3 (Student 3):
0x90F79bf6EB2c4f870365E785982E1f101E93b906
```

---

## Common Patterns

### Pattern 1: Send tokens to multiple students
```javascript
const students = [student1, student2, student3]
const amount = ethers.parseUnits("100", 18)

for (let student of students) {
  await token.transfer(student.address, amount)
  console.log(`Sent 100 ZYD to ${student.address}`)
}
```

### Pattern 2: Check all balances
```javascript
const accounts = [owner, student1, student2, student3]

for (let account of accounts) {
  const bal = await token.balanceOf(account.address)
  console.log(`${account.address}: ${ethers.formatUnits(bal, 18)} ZYD`)
}
```

### Pattern 3: Verify total supply after transfers
```javascript
const total = await token.totalSupply()
console.log("Total Supply:", ethers.formatUnits(total, 18), "ZYD")
// Should always be 20000.0 ZYD (transfers don't change total supply!)
```

---

## Unit Conversion Quick Reference

| Human Readable | Wei (Smallest Unit) | How to Convert |
|----------------|---------------------|----------------|
| 1 ZYD | 1000000000000000000 | `ethers.parseUnits("1", 18)` |
| 10 ZYD | 10000000000000000000 | `ethers.parseUnits("10", 18)` |
| 100 ZYD | 100000000000000000000 | `ethers.parseUnits("100", 18)` |
| 0.5 ZYD | 500000000000000000 | `ethers.parseUnits("0.5", 18)` |

**To convert back:**
```javascript
const wei = 1000000000000000000n
const readable = ethers.formatUnits(wei, 18)  // "1.0"
```

---

## Error Messages & Quick Fixes

| Error | Meaning | Fix |
|-------|---------|-----|
| `ERC20InsufficientBalance` | Not enough tokens | Check balance first |
| `ECONNREFUSED 127.0.0.1:8545` | Node not running | Run `npx hardhat node` |
| `Invalid nonce` | Transaction order issue | Restart node |
| `Cannot find module` | Dependencies not installed | Run `npm install` |
| `Contract not deployed` | Wrong address | Use correct contract address |

---

## Testing Scenarios

### Scenario 1: Basic Transfer
```javascript
// 1. Check initial balance
const initialBal = await token.balanceOf(owner.address)
console.log("Initial:", ethers.formatUnits(initialBal, 18))

// 2. Transfer
await token.transfer(student1.address, ethers.parseUnits("100", 18))

// 3. Verify balances changed
const ownerBal = await token.balanceOf(owner.address)
const studentBal = await token.balanceOf(student1.address)
console.log("Owner:", ethers.formatUnits(ownerBal, 18))
console.log("Student:", ethers.formatUnits(studentBal, 18))
```

### Scenario 2: Chain of Transfers
```javascript
// Owner -> Student1 -> Student2 -> Student3
await token.transfer(student1.address, ethers.parseUnits("1000", 18))
await token.connect(student1).transfer(student2.address, ethers.parseUnits("500", 18))
await token.connect(student2).transfer(student3.address, ethers.parseUnits("200", 18))

// Check final balances
console.log("Student1:", ethers.formatUnits(await token.balanceOf(student1.address), 18)) // 500
console.log("Student2:", ethers.formatUnits(await token.balanceOf(student2.address), 18)) // 300
console.log("Student3:", ethers.formatUnits(await token.balanceOf(student3.address), 18)) // 200
```

### Scenario 3: Approval System
```javascript
// Student1 has 500 ZYD
// Student1 approves Student2 to spend 200 ZYD
await token.connect(student1).approve(student2.address, ethers.parseUnits("200", 18))

// Student2 can now spend Student1's tokens (up to 200 ZYD)
await token.connect(student2).transferFrom(
  student1.address,
  student3.address,
  ethers.parseUnits("100", 18)
)

// Check remaining allowance
const remaining = await token.allowance(student1.address, student2.address)
console.log("Remaining allowance:", ethers.formatUnits(remaining, 18)) // 100 ZYD
```

---

## Pro Tips

### Tip 1: Save your contract address
```javascript
// After deploying, save the address
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"

// Use it later
const token = await ethers.getContractAt("Zeyad", contractAddress)
```

### Tip 2: Use variables for amounts
```javascript
const ONE_TOKEN = ethers.parseUnits("1", 18)
const TEN_TOKENS = ethers.parseUnits("10", 18)
const HUNDRED_TOKENS = ethers.parseUnits("100", 18)

await token.transfer(student1.address, HUNDRED_TOKENS)
```

### Tip 3: Wait for transactions
```javascript
// Wait for transaction to be mined
const tx = await token.transfer(student1.address, ethers.parseUnits("100", 18))
await tx.wait()
console.log("Transaction confirmed!")
```

### Tip 4: Get transaction receipt
```javascript
const tx = await token.transfer(student1.address, ethers.parseUnits("100", 18))
const receipt = await tx.wait()
console.log("Gas used:", receipt.gasUsed.toString())
console.log("Block number:", receipt.blockNumber)
```

---

## Keyboard Shortcuts in Console

- `Ctrl + C` - Exit console
- `Ctrl + L` - Clear screen
- `Up Arrow` - Previous command
- `Tab` - Auto-complete

---

## Remember

✅ Always use `ethers.parseUnits()` when sending amounts  
✅ Always use `ethers.formatUnits()` when displaying amounts  
✅ Use `.connect(account)` to change who's calling the function  
✅ Check balances before transferring  
✅ Keep the Hardhat node running in a separate terminal  

---

**Print this page and keep it next to your computer while learning!** 📄
