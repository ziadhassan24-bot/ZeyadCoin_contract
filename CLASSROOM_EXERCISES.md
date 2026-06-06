# 🎓 Classroom Exercises - Zeyad Token

## For Teachers

This document contains hands-on exercises for students learning blockchain development with the Zeyad Token project. Exercises are organized by difficulty level.

---

## 📝 Exercise 1: First Deployment (Beginner)

**Objective:** Successfully deploy the Zeyad token to a local blockchain.

**Steps:**
1. Install dependencies: `npm install`
2. Compile the contract: `npx hardhat compile`
3. Run tests: `npx hardhat test`
4. Start local blockchain: `npx hardhat node`
5. Deploy contract: `npx hardhat run scripts/deploy.js --network localhost`

**Deliverable:**
- Screenshot of successful deployment showing:
  - Contract address
  - Total supply (20,000 ZYD)
  - Your address with 20,000 ZYD balance

**Learning Outcomes:**
- Understand the deployment process
- Learn about local blockchain networks
- See how tokens are created

---

## 💸 Exercise 2: Token Distribution (Beginner)

**Objective:** Distribute tokens to classmates and verify balances.

**Scenario:** You're the teacher with all 20,000 ZYD tokens. Distribute them to 5 students.

**Tasks:**
1. Open Hardhat console: `npx hardhat console --network localhost`
2. Get 5 test accounts
3. Send 1,000 ZYD to each student
4. Verify each student received exactly 1,000 ZYD
5. Verify your remaining balance is 15,000 ZYD
6. Verify total supply is still 20,000 ZYD

**Code Template:**
```javascript
const [teacher, s1, s2, s3, s4, s5] = await ethers.getSigners()
const token = await ethers.getContractAt("Zeyad", "CONTRACT_ADDRESS")

// Your code here
```

**Deliverable:**
- Console output showing all 6 balances
- Calculation proving total = 20,000 ZYD

**Learning Outcomes:**
- Practice using transfer function
- Understand balance tracking
- Learn that total supply doesn't change

---

## 🔄 Exercise 3: Student-to-Student Transfers (Beginner)

**Objective:** Transfer tokens between students without teacher involvement.

**Scenario:** 
- Student1 has 1,000 ZYD
- Student1 wants to pay Student2 300 ZYD for tutoring
- Student2 wants to pay Student3 100 ZYD for notes

**Tasks:**
1. Student1 transfers 300 ZYD to Student2
2. Student2 transfers 100 ZYD to Student3
3. Calculate and verify final balances:
   - Student1: ?
   - Student2: ?
   - Student3: ?

**Code Template:**
```javascript
// Student1 sends to Student2
await token.connect(student1).transfer(student2.address, ethers.parseUnits("300", 18))

// Your code here for Student2 -> Student3
```

**Deliverable:**
- Final balances for all 3 students
- Explanation of how balances changed

**Learning Outcomes:**
- Use .connect() to change caller
- Track balance changes through multiple transfers
- Understand peer-to-peer transactions

---

## 🧮 Exercise 4: Balance Verification (Intermediate)

**Objective:** Write a script to check balances of multiple accounts.

**Tasks:**
Create a script `scripts/checkBalances.js` that:
1. Connects to the deployed token
2. Gets 10 test accounts
3. Checks balance of each account
4. Displays in a formatted table
5. Shows total of all balances
6. Verifies total equals 20,000 ZYD

**Expected Output:**
```
Account Balances:
==========================================
0xf39F...2266: 15,000.00 ZYD
0x7099...79C8:  1,000.00 ZYD
0x3C44...93BC:  1,000.00 ZYD
...
==========================================
Total: 20,000.00 ZYD ✓
```

**Deliverable:**
- Complete `checkBalances.js` script
- Screenshot of output

**Learning Outcomes:**
- Write deployment scripts
- Loop through accounts
- Format output for readability
- Verify invariants (total supply)

---

## 🔐 Exercise 5: Approval System (Intermediate)

**Objective:** Understand and use the ERC-20 approval mechanism.

**Scenario:**
- Student1 has 1,000 ZYD
- Student1 wants to let Student2 spend up to 500 ZYD on their behalf
- Student2 will buy lunch for both (200 ZYD) and send to Cafeteria

**Tasks:**
1. Student1 approves Student2 for 500 ZYD
2. Check the allowance
3. Student2 transfers 200 ZYD FROM Student1 TO Cafeteria
4. Check remaining allowance (should be 300 ZYD)
5. Check all balances

**Code Template:**
```javascript
// Step 1: Approve
await token.connect(student1).approve(student2.address, ethers.parseUnits("500", 18))

// Step 2: Check allowance
const allowance = await token.allowance(student1.address, student2.address)
console.log("Allowance:", ethers.formatUnits(allowance, 18))

// Your code here for transferFrom
```

**Questions to Answer:**
1. Why use approve + transferFrom instead of just transfer?
2. What happens if Student2 tries to spend 600 ZYD?
3. Can Student2 transfer the approved tokens to themselves?

**Deliverable:**
- Working code
- Answers to questions
- Final balances and remaining allowance

**Learning Outcomes:**
- Understand allowance mechanism
- Learn about delegated transfers
- See real-world use case (DEX, payment processors)

---

## 🧪 Exercise 6: Write Your Own Test (Intermediate)

**Objective:** Write a test case for a new scenario.

**Task:**
Add a new test to `test/ZeyadCoin.test.js` that verifies:
- Owner sends 1,000 ZYD to Student1
- Student1 sends 400 ZYD to Student2
- Student2 sends 100 ZYD to Student3
- All final balances are correct
- Total supply is still 20,000 ZYD

**Test Template:**
```javascript
it("Should handle a chain of 3 transfers correctly", async function () {
  // Your test code here
  
  // Use expect() to verify balances
  expect(await zeyad.balanceOf(student1.address)).to.equal(ethers.parseUnits("600", 18))
  // Add more assertions
});
```

**Deliverable:**
- Complete test code
- Screenshot showing test passing

**Learning Outcomes:**
- Write automated tests
- Use Chai assertions
- Understand test structure
- Practice TDD (Test-Driven Development)

---

## 🚀 Exercise 7: Modify the Contract (Advanced)

**Objective:** Add a new feature to the token contract.

**Task:**
Add a `burn()` function that allows anyone to destroy their own tokens.

**Requirements:**
1. Function should be called `burn`
2. Takes one parameter: `amount` (how many tokens to burn)
3. Only burns caller's tokens (can't burn someone else's)
4. Decreases total supply
5. Emits a `Transfer` event to address(0)

**Code Template:**
```solidity
/**
 * @dev Burns (destroys) tokens from the caller's account
 * @param amount The amount of tokens to burn
 */
function burn(uint256 amount) public {
    // Your code here
    // Hint: Use _burn() from OpenZeppelin's ERC20
}
```

**Testing:**
Write a test that:
1. Gives Student1 1,000 ZYD
2. Student1 burns 300 ZYD
3. Verifies Student1 has 700 ZYD
4. Verifies total supply decreased by 300

**Deliverable:**
- Modified `ZeyadCoin.sol`
- New test case
- Proof that tests pass

**Learning Outcomes:**
- Modify smart contracts
- Understand token burning
- Write functions with access control
- Test new features

---

## 🎨 Exercise 8: Change Token Properties (Advanced)

**Objective:** Create your own token with different properties.

**Task:**
Create a new token contract with:
- Your name as the token name
- Your initials as the symbol
- 100,000 total supply
- Keep all other functionality the same

**Steps:**
1. Copy `ZeyadCoin.sol` to `YourNameCoin.sol`
2. Modify the contract name, token name, symbol, and supply
3. Update `deploy.js` to deploy your token
4. Update tests for new values
5. Deploy and test

**Deliverable:**
- New contract file
- Updated deployment script
- Updated tests (all passing)
- Screenshot of deployment

**Learning Outcomes:**
- Understand contract structure
- Practice modifying code
- Learn about token parameters
- Build confidence in customization

---

## 🌐 Exercise 9: Deploy to Testnet (Advanced)

**Objective:** Deploy your token to a real Ethereum testnet.

**Prerequisites:**
- MetaMask wallet installed
- Sepolia testnet ETH (from faucet)

**Tasks:**
1. Get Sepolia ETH from faucet: https://sepoliafaucet.com/
2. Export your private key from MetaMask (NEVER share it!)
3. Create `.env` file with your private key
4. Update `hardhat.config.js` with Sepolia network
5. Deploy to Sepolia
6. Verify contract on Etherscan
7. Send tokens using MetaMask

**Config Template:**
```javascript
// hardhat.config.js
require('dotenv').config()

module.exports = {
  networks: {
    sepolia: {
      url: `https://sepolia.infura.io/v3/${process.env.INFURA_KEY}`,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
}
```

**Deliverable:**
- Etherscan link to your deployed contract
- Screenshot of token in MetaMask
- Transaction hash of a transfer

**Learning Outcomes:**
- Deploy to real network
- Use MetaMask with custom tokens
- Understand gas costs
- See your token on a block explorer

---

## 💻 Exercise 10: Build a Simple Frontend (Advanced)

**Objective:** Create a web interface for your token.

**Task:**
Build a simple HTML page that:
1. Connects to MetaMask
2. Shows user's ZYD balance
3. Has a form to send tokens
4. Displays transaction status

**Tech Stack:**
- HTML/CSS/JavaScript
- ethers.js library
- MetaMask

**Features:**
- "Connect Wallet" button
- Display connected address
- Display ZYD balance
- Input field for recipient address
- Input field for amount
- "Send Tokens" button
- Transaction status messages

**Starter Code:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>Zeyad Token</title>
  <script src="https://cdn.ethers.io/lib/ethers-5.7.2.umd.min.js"></script>
</head>
<body>
  <h1>Zeyad Token (ZYD)</h1>
  <button id="connectButton">Connect Wallet</button>
  <div id="accountInfo"></div>
  <!-- Your code here -->
</body>
</html>
```

**Deliverable:**
- Complete HTML file
- Screenshots of working interface
- Video demo of sending tokens

**Learning Outcomes:**
- Connect web apps to blockchain
- Use ethers.js in browser
- Integrate with MetaMask
- Build user interfaces for dApps

---

## 🏆 Final Project: Token Economy Simulation

**Objective:** Simulate a classroom economy using your token.

**Scenario:**
Create a mini-economy where:
- Teacher is the "central bank" with all tokens
- Students earn tokens for homework, participation, etc.
- Students can spend tokens on privileges (skip homework, extra time, etc.)
- Students can trade tokens with each other

**Requirements:**
1. Deploy token to local network
2. Create accounts for teacher + 10 students
3. Distribute initial tokens (teacher keeps 50%)
4. Simulate 10 transactions:
   - Teacher rewards students
   - Students trade with each other
   - Students "spend" tokens (send to teacher)
5. Track all transactions
6. Generate final report

**Report Should Include:**
- Initial distribution
- All transactions with descriptions
- Final balances
- Total tokens in circulation
- Insights about the economy

**Bonus:**
- Create a leaderboard (richest students)
- Calculate average balance
- Show transaction history
- Visualize token flow

**Deliverable:**
- Complete transaction log
- Final report (PDF or Markdown)
- Code for simulation
- Presentation (5 minutes)

**Learning Outcomes:**
- Apply blockchain to real-world scenario
- Understand token economics
- Practice scripting and automation
- Present technical work

---

## 📊 Grading Rubric (For Teachers)

### Beginner Exercises (1-3)
- **Completion:** 40%
- **Correct Output:** 40%
- **Documentation:** 20%

### Intermediate Exercises (4-6)
- **Completion:** 30%
- **Correct Output:** 30%
- **Code Quality:** 20%
- **Understanding (answers to questions):** 20%

### Advanced Exercises (7-10)
- **Completion:** 25%
- **Correct Output:** 25%
- **Code Quality:** 20%
- **Creativity/Innovation:** 15%
- **Documentation:** 15%

---

## 💡 Tips for Teachers

### Classroom Setup
1. Have students install Node.js before class
2. Provide a USB drive with `node_modules` pre-installed (saves time)
3. Use a projector to demonstrate first deployment
4. Pair students for peer learning

### Common Student Struggles
- Forgetting to multiply by 10^18
- Not understanding .connect()
- Confusion between networks
- Not reading error messages

### Suggested Timeline
- **Week 1:** Exercises 1-3 (Basics)
- **Week 2:** Exercises 4-6 (Intermediate)
- **Week 3:** Exercises 7-8 (Advanced)
- **Week 4:** Exercises 9-10 (Real-world)
- **Week 5:** Final Project

### Assessment Ideas
- Code review sessions
- Peer testing (students test each other's code)
- Lightning talks (5-min presentations)
- Portfolio project (document all exercises)

---

## 🎯 Extension Ideas

For students who finish early:

1. **Add Minting:** Let owner create new tokens
2. **Add Pausing:** Emergency stop functionality
3. **Add Roles:** Different user types (admin, student, teacher)
4. **Token Vesting:** Lock tokens for a time period
5. **Staking:** Earn rewards for holding tokens
6. **NFT Integration:** Combine with ERC-721
7. **DAO:** Create a voting system using tokens
8. **DeFi:** Build a simple DEX or lending protocol

---

**Remember:** The goal is learning, not perfection. Encourage experimentation, celebrate mistakes as learning opportunities, and foster a collaborative environment! 🚀
