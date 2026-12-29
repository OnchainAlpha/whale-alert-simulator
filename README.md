# Whale alert simulator

**[Try the live demo →](https://onchainalpha.github.io/whale-alert-simulator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Eight transfers move through a fictional network. At a $500,000 cutoff, **four alerts cover $3,125,000**. Find the smallest adjustment that drops one alert.

[Explore market replay ↗](https://onchainbureau.com/research/market-replay) · [Read the code](model.js) · [See the tests](model.test.cjs)

![Four of eight transfers cross or meet the selected $500,000 alert threshold.](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20whale-alert-simulator) to request access. Mention `whale-alert-simulator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/whale-alert-simulator/archive/refs/heads/main.zip), unzip it and open `index.html`. It runs offline without an install, login or API key.

Raise the threshold to $550,000 to remove the 13:05 transfer. At $800,000, two remain. Check **Only to Exchange** and just the 11:22 transfer qualifies.

## How it works

The simulator checks each transfer separately. A value exactly equal to the threshold qualifies. The destination filter excludes transfers leaving Exchange and keeps only those arriving there. The bars use a fixed $1.25 million scale so the cutoff moves while the amounts stay in place.

```js
const { sampleTape, scanTransfers } = require("./model.js");
const hits = scanTransfers(sampleTape(), 800000);
console.log(hits.matches.length, hits.total); // 2 2000000
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

All amounts and labels are fictional. A transfer alone cannot establish who controls a wallet or why tokens moved. Alerts appear only on this page. No notifications are sent.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Wirebrain](https://wirebrain.onchainbureau.com/)

Try a [simulated exchange](https://fablex.onchainbureau.com/) or explore [Onchain Bureau](https://onchainbureau.com/).
