# Receipt Lens

Who can see a freelancer’s fee? Follow a fictional 120 USDC invoice from deposit through an internal AnomaPay payment to withdrawal on BNB Smart Chain. This independent educational entry for the [BNB Privacy Hackathon](https://www.hackquest.io/hackathons/BNB-Privacy-Hackathon) helps freelancers explain privacy boundaries to their clients.

## Try it

Open `index.html` in a modern browser. No installation, wallet or account is needed.

1. Predict what the public ledger shows. Choose **Reveal evidence** to explore a step without scoring it.
2. At the second step, compare the **Public ledger**, **Proving service** and **Studio records** views.
3. Complete all three steps and answer the musician example. Download a text review or restart. The first answer for each step stays recorded until reset.

The exercise runs locally in the browser. It has no analytics, backend, persistent storage, API calls, live payments or SDK integration. Reloading clears progress. Exported files stay on your device. Documentation links open external sites.

## Trust boundaries

The example follows the AnomaPay [introduction](https://docs.anoma.net/anoma-pay-introduction), [privacy guarantees](https://docs.anoma.net/anoma-pay-privacy-guarantees) and [trust model](https://docs.anoma.net/anoma-pay-trust-model). Studio records are fictional. The simulation does not cover timing correlations or service logs. It offers no guarantee of anonymity.

## Verify

Run `node --test test.mjs` with Node 22. The tests exercise the actual embedded script with a minimal DOM double, covering all 27 answer and preview combinations, navigation, perspective switching, follow-up, exported content and reset. They do not measure learner outcomes or validate native browser downloads.

## Credits

OpenAI Codex assisted with research, interface design, copy, implementation and tests. This project has no sponsor endorsement. Released under the [MIT License](LICENSE).
