// We require the Hardhat Runtime Environment explicitly here. This is optional
// but useful for running the script in a standalone fashion through `node <script>`.
//
// You can also run a script with `npx hardhat run <script>`. If you do that, Hardhat
// will compile your contracts, add the Hardhat Runtime Environment's members to the
// global scope, and execute the script.
const hre = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());

  // Get the ContractFactories and Signers here.
  const Token = await hre.ethers.getContractFactory("SimpleToken");
  const token = await Token.deploy();

  await token.waitForDeployment();

  const Swap = await hre.ethers.getContractFactory("TokenSwap");
  const swap = await Swap.deploy(await token.getAddress());

  await swap.waitForDeployment();

  console.log("Token deployed to:", await token.getAddress());
  console.log("Swap deployed to:", await swap.getAddress());
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
