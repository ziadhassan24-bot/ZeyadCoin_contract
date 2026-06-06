// ============================================================================
// TEST FILE FOR ZEYAD TOKEN
// ============================================================================
// This file contains automated tests to verify the token works correctly.
// Tests help catch bugs before deploying to a real blockchain!
// ============================================================================

const { expect } = require("chai");
const { ethers } = require("hardhat");

/**
 * Test Suite for Zeyad Token
 * 
 * WHAT ARE TESTS?
 * ---------------
 * Tests are automated checks that verify your code works correctly.
 * Think of them like a checklist:
 * ✅ Does the token have the right name?
 * ✅ Can students transfer tokens?
 * ✅ Does it prevent invalid transfers?
 * 
 * WHY TEST?
 * ---------
 * - Catch bugs before deployment
 * - Make sure changes don't break existing features
 * - Give confidence that your contract is safe
 * - Smart contracts can't be changed after deployment, so test first!
 */
describe("Zeyad Token - Student Learning Tests", function () {
  // ==========================================================================
  // TEST SETUP
  // ==========================================================================
  // These variables are used across all tests
  
  let zeyad;           // The deployed token contract
  let owner;           // The person who deployed (gets all tokens)
  let student1;        // First test student account
  let student2;        // Second test student account
  let student3;        // Third test student account

  const TOTAL_SUPPLY = ethers.parseUnits("20000", 18); // 20,000 tokens

  /**
   * beforeEach runs before EVERY test
   * This ensures each test starts with a fresh contract
   */
  beforeEach(async function () {
    // Get test accounts from Hardhat
    // Hardhat provides 20 accounts with 10,000 ETH each for testing
    [owner, student1, student2, student3] = await ethers.getSigners();
    
    // Deploy a fresh Zeyad token contract
    const Zeyad = await ethers.getContractFactory("Zeyad");
    zeyad = await Zeyad.deploy();
    await zeyad.waitForDeployment();
    
    // Now we have a brand new token contract for this test!
  });

  // ==========================================================================
  // TEST GROUP 1: DEPLOYMENT CHECKS
  // ==========================================================================
  // These tests verify the contract deployed correctly
  
  describe("📋 Deployment", function () {
    
    it("Should have correct name and symbol", async function () {
      // Check if the token name is "Zeyad"
      expect(await zeyad.name()).to.equal("Zeyad");
      
      // Check if the symbol is "ZYD"
      expect(await zeyad.symbol()).to.equal("ZYD");
      
      // If either check fails, the test will fail and show an error
    });

    it("Should have 18 decimals (ERC20 standard)", async function () {
      // Most ERC20 tokens use 18 decimals (like Ethereum itself)
      expect(await zeyad.decimals()).to.equal(18);
    });

    it("Should mint 20,000 ZYD tokens to the owner", async function () {
      // Check total supply
      const totalSupply = await zeyad.totalSupply();
      expect(totalSupply).to.equal(TOTAL_SUPPLY);
      
      // Check that owner has all the tokens
      const ownerBalance = await zeyad.balanceOf(owner.address);
      expect(ownerBalance).to.equal(TOTAL_SUPPLY);
      
      // This proves all 20,000 tokens were created and given to the deployer
    });

    it("Should give students zero tokens initially", async function () {
      // Students start with 0 tokens (until owner sends them some)
      expect(await zeyad.balanceOf(student1.address)).to.equal(0);
      expect(await zeyad.balanceOf(student2.address)).to.equal(0);
    });
  });

  // ==========================================================================
  // TEST GROUP 2: TOKEN TRANSFERS
  // ==========================================================================
  // These tests verify students can send tokens to each other
  
  describe("💸 Transfers Between Students", function () {
    
    it("Owner can transfer tokens to a student", async function () {
      // Owner sends 100 tokens to student1
      const amount = ethers.parseUnits("100", 18);
      
      await zeyad.transfer(student1.address, amount);
      
      // Check student1 received the tokens
      const student1Balance = await zeyad.balanceOf(student1.address);
      expect(student1Balance).to.equal(amount);
      
      // Check owner's balance decreased
      const ownerBalance = await zeyad.balanceOf(owner.address);
      expect(ownerBalance).to.equal(TOTAL_SUPPLY - amount);
    });

    it("Student can transfer tokens to another student", async function () {
      // SETUP: Owner gives student1 some tokens first
      const initialAmount = ethers.parseUnits("500", 18);
      await zeyad.transfer(student1.address, initialAmount);
      
      // TEST: Student1 sends 200 tokens to student2
      const transferAmount = ethers.parseUnits("200", 18);
      
      // Notice: .connect(student1) means student1 is calling the function
      await zeyad.connect(student1).transfer(student2.address, transferAmount);
      
      // Verify balances
      expect(await zeyad.balanceOf(student2.address)).to.equal(transferAmount);
      expect(await zeyad.balanceOf(student1.address)).to.equal(initialAmount - transferAmount);
    });

    it("Should fail if student tries to send more tokens than they have", async function () {
      // Student1 has 0 tokens but tries to send 100
      const amount = ethers.parseUnits("100", 18);
      
      // This should FAIL and throw an error
      // expect(...).to.be.reverted means "this should fail"
      await expect(
        zeyad.connect(student1).transfer(student2.address, amount)
      ).to.be.revertedWithCustomError(zeyad, "ERC20InsufficientBalance");
      
      // This is GOOD - it prevents students from spending tokens they don't have!
    });

    it("Should emit Transfer event when tokens are sent", async function () {
      // Events are like notifications that something happened
      // Wallets and block explorers use events to track transfers
      
      const amount = ethers.parseUnits("50", 18);
      
      // Check that a Transfer event is emitted with correct parameters
      await expect(zeyad.transfer(student1.address, amount))
        .to.emit(zeyad, "Transfer")
        .withArgs(owner.address, student1.address, amount);
    });

    it("Multiple students can transfer in sequence", async function () {
      // Real-world scenario: tokens moving between multiple students
      
      // Owner -> Student1: 1000 tokens
      await zeyad.transfer(student1.address, ethers.parseUnits("1000", 18));
      
      // Student1 -> Student2: 300 tokens
      await zeyad.connect(student1).transfer(student2.address, ethers.parseUnits("300", 18));
      
      // Student2 -> Student3: 100 tokens
      await zeyad.connect(student2).transfer(student3.address, ethers.parseUnits("100", 18));
      
      // Verify final balances
      expect(await zeyad.balanceOf(student1.address)).to.equal(ethers.parseUnits("700", 18));
      expect(await zeyad.balanceOf(student2.address)).to.equal(ethers.parseUnits("200", 18));
      expect(await zeyad.balanceOf(student3.address)).to.equal(ethers.parseUnits("100", 18));
    });
  });

  // ==========================================================================
  // TEST GROUP 3: ALLOWANCES (ADVANCED)
  // ==========================================================================
  // Allowances let someone else spend your tokens (used by DEXs and contracts)
  
  describe("🔐 Allowances and Approvals", function () {
    
    it("Student can approve another student to spend their tokens", async function () {
      // Give student1 some tokens first
      await zeyad.transfer(student1.address, ethers.parseUnits("500", 18));
      
      // Student1 approves student2 to spend up to 200 tokens
      const approvalAmount = ethers.parseUnits("200", 18);
      await zeyad.connect(student1).approve(student2.address, approvalAmount);
      
      // Check the allowance
      const allowance = await zeyad.allowance(student1.address, student2.address);
      expect(allowance).to.equal(approvalAmount);
    });

    it("Approved student can transfer tokens on behalf of another", async function () {
      // Setup: Owner gives student1 tokens, student1 approves student2
      await zeyad.transfer(student1.address, ethers.parseUnits("500", 18));
      await zeyad.connect(student1).approve(student2.address, ethers.parseUnits("200", 18));
      
      // Student2 transfers tokens FROM student1 TO student3
      const transferAmount = ethers.parseUnits("100", 18);
      await zeyad.connect(student2).transferFrom(
        student1.address,
        student3.address,
        transferAmount
      );
      
      // Verify balances
      expect(await zeyad.balanceOf(student3.address)).to.equal(transferAmount);
      expect(await zeyad.balanceOf(student1.address)).to.equal(ethers.parseUnits("400", 18));
      
      // Verify remaining allowance decreased
      const remainingAllowance = await zeyad.allowance(student1.address, student2.address);
      expect(remainingAllowance).to.equal(ethers.parseUnits("100", 18));
    });
  });

  // ==========================================================================
  // TEST GROUP 4: EDGE CASES
  // ==========================================================================
  // These test unusual situations to make sure nothing breaks
  
  describe("🧪 Edge Cases", function () {
    
    it("Should handle transferring 0 tokens", async function () {
      // Transferring 0 tokens should work (even though it's pointless)
      await expect(zeyad.transfer(student1.address, 0)).to.not.be.reverted;
    });

    it("Should handle very small amounts (1 wei)", async function () {
      // 1 wei = 0.000000000000000001 tokens
      await zeyad.transfer(student1.address, 1);
      expect(await zeyad.balanceOf(student1.address)).to.equal(1);
    });

    it("Total supply should remain constant after transfers", async function () {
      // No matter how many transfers happen, total supply stays the same
      await zeyad.transfer(student1.address, ethers.parseUnits("5000", 18));
      await zeyad.connect(student1).transfer(student2.address, ethers.parseUnits("2000", 18));
      
      expect(await zeyad.totalSupply()).to.equal(TOTAL_SUPPLY);
    });
  });
});

// ============================================================================
// STUDENT NOTES ABOUT TESTING
// ============================================================================
/*
HOW TO RUN THESE TESTS:
-----------------------
npx hardhat test

You should see output like:
  ✓ Should have correct name and symbol
  ✓ Should mint 20,000 ZYD tokens to the owner
  ✓ Owner can transfer tokens to a student
  ... etc

UNDERSTANDING TEST OUTPUT:
--------------------------
✓ Green checkmark = Test passed
✗ Red X = Test failed (shows what went wrong)

WHY TESTS ARE IMPORTANT:
------------------------
1. Catch bugs before deployment
2. Verify contract works as expected
3. Prevent regressions (breaking things that used to work)
4. Document how the contract should behave
5. Smart contracts can't be changed after deployment!

COMMON TEST PATTERNS:
---------------------
1. expect(value).to.equal(expected)
   - Checks if two values are the same

2. expect(promise).to.be.reverted
   - Checks that a transaction fails (as it should)

3. expect(transaction).to.emit(contract, "EventName")
   - Checks that an event was emitted

4. .connect(account)
   - Changes who is calling the function

WRITING YOUR OWN TESTS:
-----------------------
1. Think: "What should this function do?"
2. Write a test that checks if it does that
3. Think: "What should NOT be allowed?"
4. Write a test that checks it fails correctly

TESTING BEST PRACTICES:
-----------------------
- Test both success and failure cases
- Test edge cases (0, very large numbers, etc.)
- Each test should check ONE thing
- Tests should be independent (not rely on each other)
- Use descriptive test names

DEBUGGING FAILED TESTS:
-----------------------
If a test fails:
1. Read the error message carefully
2. Check which line failed
3. Add console.log() to see values
4. Run just that one test: npx hardhat test --grep "test name"
*/
