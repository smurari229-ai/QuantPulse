# QuantPulse Demo Walkthrough

Use this walkthrough only on the actual deployed or locally running application. Label all market values and results as synthetic/simulated.

## Suggested 5-minute walkthrough

1. Open Portfolio and explain that the starting account is a simulated portfolio.
2. Open Market Overview and point out the visible simulation-data warning.
3. Switch between the supported example instruments and show the generated OHLCV chart.
4. Open the Data Quality tab and explain timestamp, OHLC geometry, and staleness validation.
5. Open Risk Monitor and show configurable deterministic pre-trade checks.
6. Open Paper Trading and submit only a simulated paper order.
7. Open Orders History and Audit Logs to show the recorded simulated lifecycle.
8. Open Backtesting Lab and explain the assumptions for spread, slippage, fees, and out-of-sample split.
9. Open Kill Switch Safety and demonstrate the simulated safety control without suggesting live brokerage connectivity.
10. Finish with the limitations: synthetic data, paper-only execution, no persistent multi-user account layer, and no profitability claim.

## Demo rules

- Never describe synthetic values as live prices.
- Never describe AI output as a trade instruction or guaranteed prediction.
- Never claim live broker, NSE, exchange, or real-money execution.
- Never present simulated backtest returns as real customer results.
- If a feature is not available in the running build, mark it NOT VERIFIED rather than improvising.
