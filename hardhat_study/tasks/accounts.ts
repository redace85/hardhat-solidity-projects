import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { successfulResult, errorResult } from "hardhat/utils/result";

interface AccountTaskArguments {
  // No argument in this case
}

export default async function (
  _taskArgs: AccountTaskArguments,
  hre: HardhatRuntimeEnvironment,
) {
  const { viem } = await hre.network.create();
  const walletClients = await viem.getWalletClients();

  if (walletClients.length === 0) {
    return errorResult("No accounts found");
  }

  for (const walletClient of walletClients) {
    console.log(walletClient.account.address);
  }

  return successfulResult(walletClients.length);
};
