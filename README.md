# Historical Stress Backtester

Snapshot an account and apply simple shocks to reason about risk exposure.

## Run
```bash
cp .env.example .env
RPC_URL=http://127.0.0.1:8545
COMET_ADDRESS=0xc3d688B66703497DAA19211EEdff47f25384cdc3

npm install
npm run build
node dist/index.js -a 0x0000...0000 -d 20
```

Outputs borrow/rewards snapshot and a toy “stressedHealthy” flag. Enhance with real collateral math later. 