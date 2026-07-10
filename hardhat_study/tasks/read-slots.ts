import type { HardhatRuntimeEnvironment } from "hardhat/types/hre";
import { successfulResult } from "hardhat/utils/result";
import { toHex } from 'viem'


interface ReadSlotsTaskArguments {
  offset: string;
  num: number;
  addr: string;
}

 export default async function (
    taskArgs: ReadSlotsTaskArguments,
    hre: HardhatRuntimeEnvironment,
 ) {
  const { viem } = await hre.network.create();
  const publicClient = await viem.getPublicClient();
  
      console.log("network:", await publicClient.chain.name);
      console.log("chainId:", await publicClient.chain.id);
      if (taskArgs.offset) {
        console.log("address:", taskArgs.addr, "\noffset:", taskArgs.offset);

        let storageData = await publicClient.getStorageAt({
          address: taskArgs.addr as `0x${string}`,
          slot: toHex(+taskArgs.offset)
        });
        console.log("slot data:\n", storageData);

      } else {
        console.log("address:", taskArgs.addr, "\nnum:", taskArgs.num);
        // read n slots 
        for (var i = 0; i < taskArgs.num; i++) {
          let storageData = await publicClient.getStorageAt({
          address: taskArgs.addr as `0x${string}`,
          slot: toHex(i)
        });
          console.log("slot num:", i, "\nslot data:\n", storageData);
        }
      }

  return successfulResult(taskArgs.addr);
}
