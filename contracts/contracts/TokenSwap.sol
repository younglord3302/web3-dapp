// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract TokenSwap {
    IERC20 public token;
    address public owner;
    uint256 public rate = 100000000000000000; // 0.1 ETH per 1e18 tokens

    constructor(address _token) {
        token = IERC20(_token);
        owner = msg.sender;
    }

    function buyTokens() external payable {
        require(msg.value > 0, "Must send ETH");
        uint256 tokenMultiplier = 10**18;
        uint256 tokensToBuy = (msg.value * tokenMultiplier) / rate;
        require(tokensToBuy > 0, "Not enough ETH");
        uint256 contractBalance = token.balanceOf(address(this));
        require(tokensToBuy <= contractBalance, "Not enough tokens in contract");
        token.transfer(msg.sender, tokensToBuy);
    }

    function sellTokens(uint256 amount) external {
        require(amount > 0, "Amount must be greater than 0");
        uint256 tokenMultiplier = 10**18;
        uint256 ethToPay = (amount * rate) / tokenMultiplier;
        require(address(this).balance >= ethToPay, "Not enough ETH in contract");
        token.transferFrom(msg.sender, address(this), amount);
        payable(msg.sender).transfer(ethToPay);
    }

    function addLiquidity(uint256 amount) external {
        require(msg.sender == owner, "Only owner");
        token.transferFrom(msg.sender, address(this), amount);
        // Owner should also send ETH separately
    }

    function removeLiquidity(uint256 tokenAmount) external {
        require(msg.sender == owner, "Only owner");
        uint256 tokenMultiplier = 10**18;
        uint256 ethAmount = (tokenAmount * rate) / tokenMultiplier;
        token.transfer(owner, tokenAmount);
        payable(owner).transfer(ethAmount);
    }

    receive() external payable {}
}
