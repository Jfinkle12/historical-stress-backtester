import dotenv from 'dotenv';
dotenv.config();

import { Command } from 'commander';
import { Contract, JsonRpcProvider } from 'ethers';
import CometAbi from './abi/Comet.json';
import { loadEnv } from './config';

async function main(): Promise<void> {
  const env = loadEnv();
  const program = new Command();
  program.requiredOption('-a, --account <address>', 'Account to backtest').option('-d, --down <pct>', 'Price downshock percent', '20').parse(process.argv);
  const { account, down } = program.opts<{ account: string; down: string }>();

  if (!env.COMET_ADDRESS) throw new Error('COMET_ADDRESS not set');
  const provider = new JsonRpcProvider(env.RPC_URL);
  const comet = new Contract(env.COMET_ADDRESS, CometAbi as any, provider);

  const [decimals, debt, accrued] = await Promise.all([
    comet.decimals().catch(() => 6),
    comet.borrowBalanceOf(account).catch(() => 0n),
    comet.baseTrackingAccrued(account).catch(() => 0n)
  ]);

  const shock = Math.max(0, Math.min(100, Number(down))) / 100;
  const stressedHealthy = debt === 0n ? true : shock < 0.1; // trivial placeholder; real model needs collateral data

  console.log({
    account,
    decimals,
    borrow: debt.toString(),
    rewardsAccrued: accrued.toString(),
    shockDownPct: shock,
    stressedHealthy
  });
}

main().catch((err) => { console.error(err); process.exit(1); }); 