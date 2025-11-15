const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenSwap", function () {
  let token, tokenSwap, owner, user;

  beforeEach(async function () {
    [owner, user] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("SimpleToken");
    token = await Token.deploy();
    await token.waitForDeployment();

    const TokenSwap = await ethers.getContractFactory("TokenSwap");
    tokenSwap = await TokenSwap.deploy(await token.getAddress());
    await tokenSwap.waitForDeployment();

    // Transfer some tokens to tokenSwap for liquidity
    await token.transfer(await tokenSwap.getAddress(), ethers.parseEther("100"));
    // Send ETH to contract
    await owner.sendTransaction({ to: await tokenSwap.getAddress(), value: ethers.parseEther("10") });
  });

  it("Should allow buying tokens", async function () {
    const ethAmount = ethers.parseEther("0.1");
    const expectedTokens = ethers.parseEther("1"); // 0.1 ETH buys 1 token

    await tokenSwap.connect(user).buyTokens({ value: ethAmount });

    const userBalance = await token.balanceOf(user.address);
    expect(userBalance).to.equal(expectedTokens);
  });

  it("Should allow selling tokens", async function () {
    // First get tokens
    await tokenSwap.connect(user).buyTokens({ value: ethers.parseEther("0.1") });
    
    const initialBalance = await ethers.provider.getBalance(user.address);
    
    // Approve and sell
    await token.connect(user).approve(await tokenSwap.getAddress(), ethers.parseEther("1"));
    await tokenSwap.connect(user).sellTokens(ethers.parseEther("1"));
    
    const finalBalance = await ethers.provider.getBalance(user.address);
    expect(finalBalance).to.be.gt(initialBalance);
  });
});
