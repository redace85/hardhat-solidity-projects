import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { successfulResult } from "hardhat/utils/result";


interface SendRawTxTaskArguments {
  rawdata: string;
}

export default async function (
  taskArgs: SendRawTxTaskArguments,
  hre: HardhatRuntimeEnvironment,
) {
  const { viem } = await hre.network.create();
  const publicClient = await viem.getPublicClient();

  const txHash = await publicClient.sendRawTransaction({
    serializedTransaction: taskArgs.rawdata as `0x${string}`,
  });
  console.log('tx hash:', txHash);

  return successfulResult(txHash);
};
