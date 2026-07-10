import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { configVariable, defineConfig, task } from "hardhat/config";
import { ArgumentType } from "hardhat/types/arguments";


export default defineConfig({
  plugins: [hardhatToolboxViemPlugin],
  solidity: {
    profiles: {
      default: {
        version: "0.8.30",
      },
      production: {
        version: "0.8.30",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable(
        "INFURA_API_KEY",
        "https://sepolia.infura.io/v3/{variable}"
      ),
      accounts: [configVariable("PRIVATE_KEY")],
    },
  },
  tasks: [
    task("accounts", "Prints the accounts")
      .setAction(() => import("./tasks/accounts.ts"))
      .build(),
    task("calc-deployed-addr", "Calculate the deployed address of a contract given an address and nonce")
      .addOption({
        name: "nonce",
        description: "The nounce",
        type: ArgumentType.INT,
        defaultValue: 0,
      })
      .addPositionalArgument(
        {
          name: "addr",
          description: "The Address to Deploy the contract",
          type: ArgumentType.STRING,
          defaultValue: undefined,
        }
      )
      .setAction(() => import("./tasks/calc-deploy-addr.ts"))
      .build(),
    task("gen-ks", "generate keystore from pk")
      .addOption({
        name: "out",
        description: "The path to ouput keystore file",
        type: ArgumentType.STRING,
        defaultValue: "./keystore.json"
      })
      .addPositionalArgument({
        name: 'passwd',
        description: "The password to encrypt keystore",
        type: ArgumentType.STRING,
        defaultValue: undefined
      })
      .setAction(() => import("./tasks/genkeystore.ts")).build(),
    task("read-slots", "Read data from slots at an address")
      .addOption({
        name: "num",
        description: "The number of slots to read",
        type: ArgumentType.INT,
        defaultValue: 5
      })
      .addOption({
        name: "offset",
        description: "The offset of the slot to read",
        type: ArgumentType.STRING,
        defaultValue: ""
      })
      .addPositionalArgument({
        name: "addr",
        description: "The address to read from",
        type: ArgumentType.STRING,
        defaultValue: undefined
      })
      .setAction(() => import("./tasks/read-slots.ts")).build(),
    task("send-raw-tx", "Send raw data as transcation")
      .addPositionalArgument({
        name: "rawdata",
        description: "The raw hex data to sent",
        type: ArgumentType.STRING,
        defaultValue: undefined
      })
      .setAction(() => import("./tasks/send-raw-tx.ts")).build()
  ]
});
