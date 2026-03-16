const hre = require("hardhat");

async function main() {
  const accounts = await hre.ethers.getSigners();
  console.log("Ten Accounts:");
  for (let i = 0; i < 10; i++) {
    console.log(`Account ${i}: ${accounts[i].address}`);
  }

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const code = await hre.ethers.provider.getCode(contractAddress);
  if (code === "0x") {
    console.log("No contract code at address:", contractAddress);
  } else {
    console.log("Contract code exists at:", contractAddress);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
