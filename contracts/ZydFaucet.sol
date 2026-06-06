// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ZydFaucet
 * @notice A faucet that releases ZYD tokens to users who prove they answered a quiz correctly
 * @dev Uses EIP-712 signatures from a trusted signer to verify quiz completion
 */
contract ZydFaucet is EIP712, Ownable {
    using ECDSA for bytes32;

    // The ZYD token contract
    IERC20 public immutable zydToken;
    
    // The wallet address that signs quiz completion proofs
    address public trustedSigner;
    
    // Tracks which nonces have been used to prevent replay attacks
    mapping(uint256 => bool) public usedNonces;
    
    // EIP-712 type hash for the claim message
    bytes32 public constant CLAIM_TYPEHASH = keccak256(
        "Claim(address recipient,uint256 amount,uint256 nonce,uint256 deadline)"
    );
    
    // Events
    event Claimed(address indexed recipient, uint256 amount, uint256 nonce);
    event TrustedSignerUpdated(address indexed oldSigner, address indexed newSigner);
    event TokensWithdrawn(address indexed owner, uint256 amount);
    
    /**
     * @notice Constructor sets up the faucet
     * @param _zydToken Address of the ZYD token contract
     * @param _trustedSigner Address that will sign quiz completion proofs
     */
    constructor(address _zydToken, address _trustedSigner) 
        EIP712("ZydFaucet", "1") 
        Ownable(msg.sender)
    {
        require(_zydToken != address(0), "Invalid token address");
        require(_trustedSigner != address(0), "Invalid signer address");
        
        zydToken = IERC20(_zydToken);
        trustedSigner = _trustedSigner;
    }
    
    /**
     * @notice Claim tokens by providing a valid signature from the trusted signer
     * @dev The signature proves you completed a quiz correctly
     * @param amount Number of tokens to claim (in wei, must multiply by 10^18)
     * @param nonce A unique number for this claim (prevents reusing signatures)
     * @param deadline Timestamp when this signature expires
     * @param signature EIP-712 signature from the trusted signer
     */
    function claim(
        uint256 amount,
        uint256 nonce,
        uint256 deadline,
        bytes memory signature
    ) external {
        // Check signature hasn't expired
        require(block.timestamp <= deadline, "Signature expired");
        
        // Check nonce hasn't been used (prevents replay attacks)
        require(!usedNonces[nonce], "Nonce already used");
        
        // Build the EIP-712 digest
        bytes32 structHash = keccak256(
            abi.encode(
                CLAIM_TYPEHASH,
                msg.sender,  // Who is claiming
                amount,      // How much they're claiming
                nonce,       // Unique ID for this claim
                deadline     // When signature expires
            )
        );
        
        bytes32 digest = _hashTypedDataV4(structHash);
        
        // Recover the signer from the signature
        address recoveredSigner = digest.recover(signature);
        
        // Verify the signer is our trusted signer
        require(recoveredSigner == trustedSigner, "Invalid signature");
        
        // Mark nonce as used
        usedNonces[nonce] = true;
        
        // Transfer tokens to the user
        require(zydToken.transfer(msg.sender, amount), "Transfer failed");
        
        emit Claimed(msg.sender, amount, nonce);
    }
    
    /**
     * @notice Update the trusted signer address (owner only)
     * @param newSigner The new trusted signer address
     */
    function updateTrustedSigner(address newSigner) external onlyOwner {
        require(newSigner != address(0), "Invalid signer address");
        address oldSigner = trustedSigner;
        trustedSigner = newSigner;
        emit TrustedSignerUpdated(oldSigner, newSigner);
    }
    
    /**
     * @notice Withdraw leftover tokens from the faucet (owner only)
     * @param amount Amount of tokens to withdraw
     */
    function withdrawTokens(uint256 amount) external onlyOwner {
        require(zydToken.transfer(msg.sender, amount), "Transfer failed");
        emit TokensWithdrawn(msg.sender, amount);
    }
    
    /**
     * @notice Get the current balance of tokens in the faucet
     * @return The number of tokens held by this contract
     */
    function getBalance() external view returns (uint256) {
        return zydToken.balanceOf(address(this));
    }
}
