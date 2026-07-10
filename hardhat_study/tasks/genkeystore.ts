import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { successfulResult } from "hardhat/utils/result";
import fs from "fs";

interface GenKeystoreTaskArguments {
    passwd: string;
    out: string;
}

 export default async function (
    taskArgs: GenKeystoreTaskArguments,
    hre: HardhatRuntimeEnvironment,
) {
  const { viem } = await hre.network.create();
  const [senderClient] = await viem.getWalletClients();

  // todo viem does not support getPrivateKey, so we have to use ethers to get the private key
  const walletPrivateKey = new hre.ethers.Wallet(PRIVATE_KEY as string);
  console.log("address:", walletPrivateKey.address);

  const jsonWallet = await walletPrivateKey.encrypt(passwd);

  console.log("Write to:", out);
  fs.writeFileSync(out, jsonWallet);

  console.log("generated jw:", jsonWallet);
};
