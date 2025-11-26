import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy GroupPlatform
  console.log("\nDeploying GroupPlatform...");
  const GroupPlatform = await ethers.getContractFactory("GroupPlatform");
  const groupPlatform = await GroupPlatform.deploy();
  await groupPlatform.waitForDeployment();
  const groupPlatformAddress = await groupPlatform.getAddress();
  console.log("GroupPlatform deployed to:", groupPlatformAddress);

  // Deploy MembershipManager
  console.log("\nDeploying MembershipManager...");
  const MembershipManager = await ethers.getContractFactory("MembershipManager");
  const membershipManager = await MembershipManager.deploy();
  await membershipManager.waitForDeployment();
  const membershipManagerAddress = await membershipManager.getAddress();
  console.log("MembershipManager deployed to:", membershipManagerAddress);

  // Deploy MessageSystem
  console.log("\nDeploying MessageSystem...");
  const MessageSystem = await ethers.getContractFactory("MessageSystem");
  const messageSystem = await MessageSystem.deploy();
  await messageSystem.waitForDeployment();
  const messageSystemAddress = await messageSystem.getAddress();
  console.log("MessageSystem deployed to:", messageSystemAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("GROUP_PLATFORM:", groupPlatformAddress);
  console.log("MEMBERSHIP_MANAGER:", membershipManagerAddress);
  console.log("MESSAGE_SYSTEM:", messageSystemAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`GROUP_PLATFORM_ADDRESS=${groupPlatformAddress}`);
  console.log(`MEMBERSHIP_MANAGER_ADDRESS=${membershipManagerAddress}`);
  console.log(`MESSAGE_SYSTEM_ADDRESS=${messageSystemAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });