// ============================================================================
// STUDENT LEARNING PROJECT: Zeyad Token (ZYD)
// ============================================================================
// This file contains a simple ERC20 token smart contract.
// Read the comments carefully to understand how each part works!
// ============================================================================

// SPDX-License-Identifier: MIT
// This line tells everyone that this code is open source and free to use.
// MIT is a very permissive license commonly used in blockchain projects.

pragma solidity ^0.8.25;
// This line specifies which version of Solidity we're using.
// ^0.8.25 means "version 0.8.25 or higher, but not 0.9.0 or above"
// Solidity is the programming language for Ethereum smart contracts.

// ============================================================================
// IMPORTS - Bringing in code from OpenZeppelin
// ============================================================================
// OpenZeppelin is a library of secure, tested smart contract code.
// Instead of writing everything from scratch, we use their ERC20 implementation.
// This is MUCH safer than writing your own token code!

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
// This imports the basic ERC20 token standard.
// ERC20 is like a "rulebook" that all tokens follow so they work with wallets and exchanges.

// ============================================================================
// CONTRACT DEFINITION
// ============================================================================

/**
 * @title Zeyad Token
 * @author Student Learning Project
 * @notice This is a simple ERC20 token for learning purposes
 * @dev This contract creates a token that students can send to each other
 * 
 * WHAT IS AN ERC20 TOKEN?
 * -----------------------
 * ERC20 is a standard for creating tokens on Ethereum. Think of it like:
 * - A digital coin or point system
 * - Everyone can see how many tokens each person has
 * - People can send tokens to each other
 * - All wallets and exchanges understand how to work with it
 * 
 * KEY CONCEPTS:
 * -------------
 * - Token Name: "Zeyad" (like "Bitcoin" or "Ethereum")
 * - Symbol: "ZYD" (like "BTC" or "ETH")
 * - Decimals: 18 (means 1 token = 1,000,000,000,000,000,000 smallest units)
 * - Total Supply: 20,000 tokens (created when contract is deployed)
 */
contract Zeyad is ERC20 {
    // ========================================================================
    // STATE VARIABLES
    // ========================================================================
    // These are variables that are stored permanently on the blockchain.
    
    /**
     * @dev The total number of tokens to create
     * We multiply by 10^18 because tokens have 18 decimal places.
     * 
     * WHY 10^18?
     * ----------
     * Just like $1.00 = 100 cents, tokens are divided into smaller units.
     * With 18 decimals:
     * - 1 token = 1,000,000,000,000,000,000 smallest units
     * - This allows for very precise transfers (like 0.000000000000000001 tokens)
     * 
     * Example: 20,000 tokens = 20,000 * 10^18 = 20,000,000,000,000,000,000,000 smallest units
     */
    uint256 public constant TOTAL_SUPPLY = 20_000 * 10 ** 18;
    
    // ========================================================================
    // CONSTRUCTOR
    // ========================================================================
    // The constructor runs ONCE when the contract is deployed to the blockchain.
    // After deployment, it never runs again.
    
    /**
     * @dev Constructor - Creates the token and gives all tokens to the deployer
     * 
     * WHAT HAPPENS HERE:
     * ------------------
     * 1. We call the parent ERC20 constructor with name "Zeyad" and symbol "ZYD"
     * 2. We mint (create) all 20,000 tokens
     * 3. All tokens go to msg.sender (the person deploying the contract)
     * 
     * WHO IS msg.sender?
     * ------------------
     * msg.sender is a special variable that means "whoever called this function"
     * When deploying, msg.sender = your wallet address
     * So YOU get all 20,000 tokens when you deploy!
     */
    constructor() ERC20("Zeyad", "ZYD") {
        // _mint is a function from OpenZeppelin's ERC20 contract
        // It creates new tokens and gives them to an address
        // Parameters: _mint(recipient_address, amount_of_tokens)
        _mint(msg.sender, TOTAL_SUPPLY);
        
        // After this line executes:
        // - 20,000 ZYD tokens exist
        // - Your wallet has all 20,000 tokens
        // - Other students have 0 tokens (until you send them some!)
    }
    
    // ========================================================================
    // INHERITED FUNCTIONS (from OpenZeppelin's ERC20)
    // ========================================================================
    // We don't need to write these functions - they come from ERC20.sol
    // But let's explain what they do so you understand how to use them!
    
    /**
     * FUNCTION: transfer(address to, uint256 amount)
     * ----------------------------------------------
     * Sends tokens from YOUR wallet to another address.
     * 
     * Parameters:
     * - to: The wallet address receiving the tokens
     * - amount: How many tokens to send (remember to multiply by 10^18!)
     * 
     * Example usage in Hardhat console:
     * await token.transfer("0x1234...", ethers.parseUnits("10", 18))
     * This sends 10 tokens to address 0x1234...
     * 
     * What happens internally:
     * 1. Checks if you have enough tokens
     * 2. Subtracts tokens from your balance
     * 3. Adds tokens to recipient's balance
     * 4. Emits a "Transfer" event (for tracking)
     */
    
    /**
     * FUNCTION: balanceOf(address account)
     * ------------------------------------
     * Check how many tokens an address has.
     * 
     * Parameters:
     * - account: The wallet address to check
     * 
     * Returns: The number of tokens (in smallest units, so divide by 10^18)
     * 
     * Example usage:
     * let balance = await token.balanceOf("0x1234...")
     * console.log(ethers.formatUnits(balance, 18)) // Shows human-readable amount
     */
    
    /**
     * FUNCTION: approve(address spender, uint256 amount)
     * --------------------------------------------------
     * Give permission to another address to spend your tokens.
     * This is used by decentralized exchanges and other contracts.
     * 
     * Parameters:
     * - spender: The address you're giving permission to
     * - amount: Maximum tokens they can spend
     * 
     * Example: You approve a DEX to spend 100 tokens so it can trade for you
     */
    
    /**
     * FUNCTION: transferFrom(address from, address to, uint256 amount)
     * ----------------------------------------------------------------
     * Transfer tokens on behalf of someone else (requires approval first).
     * 
     * This is used when:
     * - A contract needs to move your tokens
     * - You've given approval using approve()
     * 
     * Example: A DEX uses transferFrom to swap your tokens for another token
     */
    
    /**
     * FUNCTION: totalSupply()
     * -----------------------
     * Returns the total number of tokens that exist.
     * For this contract, it will always return 20,000 * 10^18
     */
    
    /**
     * FUNCTION: decimals()
     * --------------------
     * Returns 18 (the number of decimal places).
     * This tells wallets how to display the token amount.
     */
    
    /**
     * FUNCTION: name()
     * ----------------
     * Returns "Zeyad" (the token name)
     */
    
    /**
     * FUNCTION: symbol()
     * ------------------
     * Returns "ZYD" (the token symbol)
     */
}

// ============================================================================
// SUMMARY FOR STUDENTS
// ============================================================================
/*
WHAT YOU JUST LEARNED:
----------------------
1. How to create an ERC20 token using OpenZeppelin
2. What decimals mean (18 decimal places = very precise amounts)
3. How the constructor mints all tokens to the deployer
4. What functions are available (transfer, balanceOf, approve, etc.)

NEXT STEPS:
-----------
1. Deploy this contract to a local Hardhat network
2. Use the Hardhat console to interact with it
3. Try transferring tokens between accounts
4. Check balances before and after transfers

COMMON BEGINNER MISTAKES:
-------------------------
1. Forgetting to multiply by 10^18 when transferring
   ❌ Wrong: token.transfer(addr, 10)
   ✅ Right: token.transfer(addr, ethers.parseUnits("10", 18))

2. Trying to transfer more tokens than you have
   - Always check your balance first!

3. Sending to the wrong address
   - Double-check addresses before sending!

4. Confusing msg.sender with other addresses
   - msg.sender = whoever is calling the function RIGHT NOW

SECURITY NOTES:
---------------
- We use OpenZeppelin's code because it's been audited and tested
- Never write your own ERC20 from scratch for real projects
- Always test on a local network before deploying to mainnet
- Keep your private keys SECRET - never share them!
*/
