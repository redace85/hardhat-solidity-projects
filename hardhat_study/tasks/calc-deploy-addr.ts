import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { successfulResult } from "hardhat/utils/result";
import { getContractAddress } from "viem";

interface CalcDeployAddrTaskArguments {
    nonce: number;
    addr: string;
}

 export default async function (
    taskArgs: CalcDeployAddrTaskArguments,
    hre: HardhatRuntimeEnvironment,
 ) {
      console.log("nonce:", taskArgs.nonce, "\naddress:", taskArgs.addr);

      const contractAddr = getContractAddress({
          from: taskArgs.addr as `0x${string}`,
          nonce: BigInt(taskArgs.nonce),
      });
      console.log("contractAddr:", contractAddr);

      return successfulResult(contractAddr);
}
