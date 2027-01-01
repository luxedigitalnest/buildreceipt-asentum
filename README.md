# BuildReceipt for Asentum

**Public software evidence, not promises.** A compact open-source prototype for documenting a build without uploading files to a service. The browser hashes public artifacts and test manifests locally. Asentum testnet stores a digest-only, self-attested receipt under the publisher's address. The publisher can revoke it without erasing history.

## Status

- Finalized Asentum testnet chain 1423 deployment: [contract](https://explorer.asentum.com/address/ase1a70h5hychv96fqejue3m5wx40rflylgk40qrvq), [receipt](https://explorer.asentum.com/tx/0x385babf32c25b255e0c5f7315446636a5bc1c069e236d7b81b1159fb3349476e), block 2,960,793. `version()` independently returned `buildreceipt-v1` at finalized block 2,960,815; `total()` returned 0 and lookup of an unpublished artifact returned null at finalized block 2,960,833.
- 21 deterministic contract-harness and 9 frontend-harness tests pass (the original sample attests 29 checks before the example-button test was added). The local contract harness mocks the documented chain globals; it is not the native validator VM. The on-chain source was retrieved via official JSON-RPC `eth_getCode`, 2,369 UTF-8 bytes, SHA-256 `d1516c0cfdda2f487f87f8a9b9fe47030e6bb4b2289f7cb6844b707c63f64ddf`. Normalized text matches the tested source (line endings/trailing newline only).
- No real money is accepted, no automated wallet signatures, no private keys, no uploads. A matching digest does **not** prove independent test success or certify a publisher. Test counts are self-reported. No actual user adoption or rewards are claimed.

## January 2027 improvement

The new 30-second proof walkthrough embeds the exact public artifact and manifest from the December example. It recomputes both SHA-256 digests in the browser, then changes one byte of the manifest to demonstrate why a mismatch must not be trusted. This walkthrough makes no RPC request and does not indicate current revocation status. Live lookup remains separate and clears stale evidence when a new lookup starts; superseded responses cannot overwrite the latest result.

The new frontend regression tests cover original and tampered examples, failure clearing and out-of-order network responses. The complete local suite now has 34 checks (21 contract-harness and 13 frontend-harness). The original on-chain receipt remains unchanged and attests the earlier 29 checks, not these new ones.

## Try it

[Open the live BuildReceipt demo](https://luxedigitalnest.github.io/buildreceipt-asentum/). The example public artifact is `onchain-source.js` and its test evidence is `example-build-manifest.json`. Their SHA-256 values can be computed locally. A genuine, self-attested example is now [finalized on-chain](https://explorer.asentum.com/tx/0x76bfd9d432e6226a04490a383140016c17b3bfa094e5004227650d3791338e4b) at block 2,960,876. The public manifest hash is `db2bd3962c02adbac267a5f852d6435ae9a5843d327e80fb80df050b6731e41b`; the published artifact hash is `d1516c0cfdda2f487f87f8a9b9fe47030e6bb4b2289f7cb6844b707c63f64ddf`. Click Load published example and then Read finalized testnet state. The original 29-test self-attestation is confirmed by the finalized lookup; this is not a third-party user or an independent certification.


1. Run `node --test buildreceipt.test.cjs frontend.test.cjs` with Node.js 20+.
2. Open `index.html` in a browser. Select a public build artifact and its public test manifest, set actual test counts, and generate the five arguments.
3. For an on-chain publish, use the [official explorer contract](https://explorer.asentum.com/address/ase1a70h5hychv96fqejue3m5wx40rflylgk40qrvq) Write panel or [official IDE](https://ide.asentum.com/?contract=ase1a70h5hychv96fqejue3m5wx40rflylgk40qrvq). Confirm the exact testnet transaction in your own wallet; attach **zero ASE** aside from network gas. Do not use real funds or publish private files/digests.
4. Enter the publisher's public lowercase hex address (`0x` plus 40 hex characters) and the SHA-256 digest in the live lookup. Compare the returned receipt against the two local files. Revoked or nonmatching evidence must not be relied on.

## Contract API

`publish(artifact, project, manifest, passed, total)` stores a receipt with public 64-character lowercase SHA-256 strings, a 1–48 character project tag, and decimal-string test counts. `lookup(publisher, artifact)` returns the recorded receipt or null. `revoke(artifact)` works only for that receipt's publisher. `version()` returns the contract version and `total()` counts recorded receipts including revoked items. No owner can modify other publishers' receipts. There is no token, payment or withdrawal function.

## Evidence

`receipt-read.json`, `view-version.json`, `view-total.json`, and `view-lookup.json` are direct public node responses. `onchain-source.js` is the independently retrieved chain source. `buildreceipt.test.cjs` and `frontend.test.cjs` are reproducible local tests. This is a testnet prototype, not an audit or production service.

Built by LuxeDigitalNest with coding assistance, using Asentum's documented JavaScript contract and read APIs. All software in this repository is original, and no user credentials or confidential project files are included.
