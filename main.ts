import { writeFileSync, mkdirSync } from "node:fs";

// Bitcoin Prediction Price Tomorrow: a single text of at most 280 characters.
const forecastText = "BTC closes at 56400 dollars: after a 10 percent washout to 50855, short-covering and bargain bids reclaim half the 59k breakdown; risk stays high, so I call a bounce, not a reversal.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", forecastText, "utf8");
