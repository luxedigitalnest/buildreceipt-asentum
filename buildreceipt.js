// BuildReceipt: non-financial, digest-only build evidence registry for Asentum.
// Evidence is self-attested, not a proof of authenticity or successful execution.
const DIGEST = /^[a-f0-9]{64}$/;
const TAG = /^[a-z0-9][a-z0-9._-]{0,47}$/;
function digest(v) { assert(typeof v === 'string' && DIGEST.test(v), 'expected lowercase SHA-256'); return v; }
function tag(v) { assert(typeof v === 'string' && TAG.test(v), 'invalid project tag'); return v; }
function count(v) { assert(typeof v === 'string' && /^[1-9][0-9]{0,5}$/.test(v), 'use decimal count 1..999999'); return Number(v); }
function key(owner, hash) { return 'r:' + owner + ':' + hash; }
function owner(v) { assert(typeof v === 'string' && /^0x[a-f0-9]{40}$/.test(v), 'invalid hex owner'); return v; }
({
  version() { return 'buildreceipt-v1'; },
  publish(artifact, project, manifest, passed, total) {
    assert(msg.value === 0n, 'no payments accepted');
    const who = owner(msg.sender), hash = digest(artifact), m = digest(manifest), p = tag(project);
    const t = count(total); assert(typeof passed === 'string' && /^(0|[1-9][0-9]{0,5})$/.test(passed), 'invalid passed count');
    const n = Number(passed); assert(n <= t, 'passed exceeds total');
    const k = key(who, hash); assert(!storage.has(k), 'receipt already exists');
    const data = { owner: who, artifact: hash, project: p, manifest: m, passed: n, total: t, block: chain.blockNumber.toString(), revoked: false };
    storage.set(k, JSON.stringify(data));
    storage.set('total', (BigInt(storage.get('total') || '0') + 1n).toString());
    emit('BuildReceiptPublished', data); return data;
  },
  revoke(artifact) {
    assert(msg.value === 0n, 'no payments accepted');
    const who = owner(msg.sender), hash = digest(artifact), k = key(who, hash);
    assert(storage.has(k), 'receipt not found for sender');
    const data = JSON.parse(storage.get(k)); assert(!data.revoked, 'receipt already revoked');
    data.revoked = true; data.revokedBlock = chain.blockNumber.toString();
    storage.set(k, JSON.stringify(data)); emit('BuildReceiptRevoked', { owner: who, artifact: hash, block: data.revokedBlock }); return data;
  },
  lookup(publisher, artifact) {
    const raw = storage.get(key(owner(publisher), digest(artifact))); return raw === undefined ? null : JSON.parse(raw);
  },
  total() { return storage.get('total') || '0'; }
})
