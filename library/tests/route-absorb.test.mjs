import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { openAtlas, validateFiles } from '../src/model.mjs';
import { route } from '../src/route.mjs';
import { inspectAbsorb } from '../src/absorb.mjs';

const source = { uri: 'sources/design.md', role: 'evidence', revision: 'reviewed-1' };
const markdown = (header, title, body) => `---\n${JSON.stringify(header)}\n---\n# ${title}\n\n${body}\n`;
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

function fixture() {
  const files = new Map([
    ['atlas.json', json({ format: 'atlas/1.2', id: 'example', title: 'Example', trees: ['trees/service', 'trees/evidence'] })],
    ['style.md', '# Perspectives\n\nService duties and the evidence for them are separate accounts.\n'],
    ['trees/service/tree.json', json({ id: 'service', title: 'Service design', scope: 'Custody and recovery duties.', base: 'purpose', children: [
      { point: 'lifecycle', children: [{ point: 'shutdown' }] },
    ] })],
    ['trees/evidence/tree.json', json({ id: 'evidence', title: 'Evidence architecture', scope: 'Proof production and verification.', base: 'assurance', children: [
      { point: 'proof-inputs' }, { point: 'measurement' },
    ] })],
    ['trees/service/points/purpose.md', markdown({ id: 'purpose', sources: [source] }, 'Small services', 'Users retain receipts under declared duties.')],
    ['trees/service/points/lifecycle.md', markdown({ id: 'lifecycle', uncertainty: 'Concrete recovery remains untested.' }, 'Recovery follows the service lifecycle', 'An outage and terminal shutdown differ.')],
    ['trees/service/points/shutdown.md', markdown({ id: 'shutdown' }, 'Shutdown ends source work', 'Pending proof obligations remain unfulfilled.')],
    ['trees/evidence/points/assurance.md', markdown({ id: 'assurance' }, 'Evidence preserves its scope', 'A proof establishes only its declared computation.')],
    ['trees/evidence/points/proof-inputs.md', markdown({ id: 'proof-inputs', type: 'decision', status: 'selected', sources: [source], uncertainty: 'Implementation is not established.' }, 'Operator proof inputs', 'The operator captures original witnesses for proof production.')],
    ['trees/evidence/points/measurement.md', markdown({ id: 'measurement', type: 'observation', observedAt: '2026-09-27', sources: [source] }, 'Measured proving time', 'This observation describes one recorded workload.')],
    ['trees/service/facets/assurance.md', markdown({ id: 'assurance', on: 'lifecycle', via: 'evidence', targets: ['proof-inputs'], sources: [source], uncertainty: 'Receiving sufficiency is domain-specific.' }, 'Recovery does not complete absent proof', 'Useful receiving operations do not produce missing source evidence.')],
    ['trees/service/facets/recovery-cost.md', markdown({ id: 'recovery-cost', on: 'purpose', via: 'evidence', targets: ['measurement'] }, 'Recovery cost depends on retained work', 'Material needed by source production remains a separate responsibility.')],
    ['trees/evidence/facets/service.md', markdown({ id: 'service', on: 'proof-inputs', via: 'service', targets: ['lifecycle'] }, 'Production qualifies recovery', 'Service reconstruction and proof production establish different outcomes.')],
    ['trees/evidence/facets/base-scope.md', markdown({ id: 'base-scope', on: 'assurance', via: 'service', targets: ['purpose'] }, 'Evidence informs service promises', 'The service account chooses which evidence its declared functions need.')],
  ]);
  const view = validateFiles(files, { root: '/tmp/atlas-route-absorb-fixture' });
  assert.equal(view.status, 'ready', JSON.stringify(view.diagnostics));
  return { files, view };
}

test('exact Route retains owning orientation, ancestor explanations, type and source limits', () => {
  const { view } = fixture();
  const result = route(view, { point: 'proof-inputs', detail: 'overview' });
  assert.equal(result.format, 'atlas.route/1');
  assert.equal(result.status, 'ready');
  assert.equal(result.selected[0].point.status, 'selected');
  assert.equal(result.selected[0].point.uncertainty, 'Implementation is not established.');
  assert.equal(result.orientation[0].base.id, 'assurance');
  assert.equal(result.orientation[0].tree.scope, 'Proof production and verification.');
  assert.equal(result.selected[0].reasons[0].kind, 'exact-point');
  assert.deepEqual(result.supporting, []);
  assert.ok(result.facets.some(({ facet }) => facet.tree === 'service' && facet.id === 'assurance'));
  assert.ok(result.facets.some(({ facet, reasons }) => facet.id === 'base-scope' && reasons.some((reason) => reason.kind === 'attached-ancestor-point')));
  result.selected[0].point.sources[0].uri = 'changed.md';
  assert.equal(view.atlas.points.find((point) => point.id === 'proof-inputs').sources[0].uri, source.uri);
});

test('Route bounds descendants by Point depth and keeps a Facet on a Point above distinct from one on the selection', () => {
  const { view } = fixture();
  const standard = route(view, { tree: 'service' });
  assert.deepEqual(standard.supporting.map(({ point }) => point.id), ['lifecycle']);
  assert.deepEqual(standard.supporting[0].reasons, [{ kind: 'authored-descendant', point: 'purpose', pointDepth: 1 }]);
  const deep = route(view, { tree: 'service', detail: 'deep', limit: 1 });
  assert.deepEqual(deep.supporting.map(({ point }) => point.id), ['lifecycle']);
  assert.equal(deep.bounds.supporting.available, 2);
  assert.deepEqual(route(view, { tree: 'service', detail: 'deep' }).supporting[1].reasons, [{ kind: 'authored-descendant', point: 'purpose', pointDepth: 2 }]);
  const detail = route(view, { point: 'shutdown' });
  assert.deepEqual(detail.orientation[0].ancestors.map(({ record, ...ancestor }) => ancestor), [{ id: 'lifecycle', tree: 'service' }]);
  assert.ok(detail.orientation[0].ancestors[0].record.body.includes('outage'));
  const reasons = Object.fromEntries(detail.facets.map(({ facet, reasons }) => [`${facet.tree}/${facet.id}`, reasons.map(reason => reason.kind)]));
  assert.deepEqual(reasons, { 'service/assurance': ['attached-ancestor-point'], 'service/recovery-cost': ['attached-ancestor-point'], 'evidence/service': ['incoming-ancestor-point-reference'], 'evidence/base-scope': ['incoming-ancestor-point-reference'] });
  assert.ok(detail.facets[0].reasons[0].limit.includes('separate judgment'));
});

test('Route describes each Facet by the Point it attaches to and the Points it targets', () => {
  const { view } = fixture();
  const account = route(view, { tree: 'service', detail: 'overview' });
  assert.deepEqual(account.facets.map(({ facet, reasons }) => [facet.tree, facet.id, reasons.map(reason => reason.kind)]), [['service', 'recovery-cost', ['attached-point']], ['evidence', 'base-scope', ['incoming-point-reference']]]);
  const reading = route(view, { tree: 'service', facet: 'assurance' }).facets[0];
  assert.deepEqual([reading.facet.on, reading.facet.via, reading.facet.targets], ['lifecycle', 'evidence', ['proof-inputs']]);
  assert.deepEqual(reading.host, { id: 'lifecycle', tree: 'service', title: 'Recovery follows the service lifecycle', path: 'trees/service/points/lifecycle.md', uncertainty: 'Concrete recovery remains untested.', reference: true, selector: { point: 'lifecycle' } });
  assert.deepEqual(reading.targets, [{ id: 'proof-inputs', tree: 'evidence', title: 'Operator proof inputs', path: 'trees/evidence/points/proof-inputs.md', type: 'decision', status: 'selected', uncertainty: 'Implementation is not established.', reference: true, selector: { point: 'proof-inputs' } }]);
  assert.deepEqual([reading.owner.id, reading.viaTree.id], ['service', 'evidence']);
  const selected = route(view, { tree: 'service', facet: 'assurance' });
  assert.deepEqual(selected.orientation[0].forPoints, ['lifecycle']);
  assert.equal(selected.orientation[0].base.id, 'purpose');
});

test('Route keeps the Offline Notes ancestor limit and direct attachment on lexical Facets across pages', async () => {
  const view = await openAtlas(fileURLToPath(new URL('../../examples/offline-notes', import.meta.url)));
  assert.equal(view.status, 'ready', JSON.stringify(view.diagnostics));
  const request = Object.freeze({
    query: 'Does the restart trial cover the delivery promise?',
    kinds: Object.freeze(['point', 'facet']), orientation: 'compact', limit: 1,
  });
  const discovery = route(view, { ...request, mode: 'discover' });
  const first = route(view, request);
  assert.equal(first.selected[0].point.id, 'delivery-promise');
  assert.deepEqual(first.bounds.facets, { available: 2, returned: 1, offset: 0 });
  assert.equal(first.facets[0].facet.id, 'local-evidence-limit');
  assert.equal(discovery.facets[0].facet.summary, true);
  assert.deepEqual(discovery.facets[0].reasons.map(reason => reason.kind), ['lexical-facet-candidate']);
  assert.deepEqual(first.facets[0].reasons, [...discovery.facets[0].reasons, {
    kind: 'attached-ancestor-point', point: 'offline-work',
    limit: 'The interpretation belongs to the higher explanation. Applying it to a descendant requires separate judgment.',
  }]);
  const second = route(view, first.next.facets);
  const secondDiscovery = route(view, discovery.next.facets);
  assert.deepEqual(second.bounds.facets, { available: 2, returned: 1, offset: 1 });
  assert.equal(second.facets[0].facet.id, 'delivery-dependency');
  assert.deepEqual(second.facets[0].reasons, [
    ...secondDiscovery.facets[0].reasons, { kind: 'attached-point', point: 'delivery-promise' },
  ]);
  assert.deepEqual(second.next, {});
});

test('Route merges all incoming and attachment reasons separately for the same Facet ID in two Trees', () => {
  const { files } = fixture();
  files.set('trees/evidence/facets/assurance.md', markdown({
    id: 'assurance', on: 'proof-inputs', via: 'service', targets: ['lifecycle', 'purpose'],
  }, 'Proof depends on service duties', 'The service determines when witnesses must be retained.'));
  const view = validateFiles(files);
  assert.equal(view.status, 'ready', JSON.stringify(view.diagnostics));
  const request = { query: 'proof recovery', kinds: ['point', 'facet'], detail: 'overview' };
  const read = route(view, request);
  const discovery = route(view, { ...request, mode: 'discover' });
  const keys = result => result.facets.map(({ facet }) => `${facet.tree}/${facet.id}`);
  assert.deepEqual(keys(read), [...keys(discovery), 'evidence/base-scope']);
  assert.deepEqual(read.facets.slice(0, -1).map(item => item.reasons[0]), discovery.facets.map(item => item.reasons[0]));
  const shared = read.facets.filter(({ facet }) => facet.id === 'assurance');
  assert.deepEqual(Object.fromEntries(shared.map(({ facet, reasons }) => [facet.tree, reasons.slice(1)])), {
    service: [{ kind: 'attached-point', point: 'lifecycle' }, { kind: 'incoming-point-reference', point: 'proof-inputs' }],
    evidence: [{ kind: 'attached-point', point: 'proof-inputs' }, { kind: 'incoming-point-reference', point: 'lifecycle' },
      { kind: 'incoming-ancestor-point-reference', point: 'purpose' }],
  });
});

test('Route keeps lexical alternatives ambiguous, exact misses explicit and dates visible', () => {
  const { view } = fixture();
  const alternatives = route(view, { query: 'proof', limit: 1 });
  assert.equal(alternatives.status, 'ambiguous');
  assert.equal(alternatives.selected.length, 1);
  assert.ok(alternatives.bounds.selected.available > 1);
  assert.equal(alternatives.selected[0].reasons[0].kind, 'lexical-candidate');
  assert.equal(route(view, { point: 'proof-input' }).status, 'missing');
  assert.equal(route(view, { point: 'proof-inputs', type: 'observation' }).status, 'missing');
  const observations = route(view, { tree: 'evidence', type: 'observation' });
  assert.equal(observations.selected[0].point.observedAt, '2026-09-27');
  assert.ok(route(view, { query: 'proof', type: 'untyped' }).selected.every(({ point }) => point.type === undefined));
});

test('Route refuses malformed selectors and distinguishes invalid source from missing identity', () => {
  const { view } = fixture();
  for (const options of [{}, { point: 'purpose', tree: 'service' }, { point: 'bad id' }, { query: 'proof', limit: 101 }, { point: 'purpose', detail: 'all' }, { point: 'purpose', write: true }]) {
    assert.throws(() => route(view, options), { code: 'atlas.route.invalid-argument' });
  }
  const invalid = validateFiles(new Map([['atlas.json', '{}']]), { root: '/tmp/invalid-atlas' });
  assert.equal(route(invalid, { point: 'purpose' }).status, 'unavailable');
});

test('Absorb inspection preserves original incoming material and makes no ownership decision', () => {
  const { view } = fixture();
  const incoming = 'Proof inputs need retained original witnesses. Recovery depends on custody.';
  const source = { uri: 'new-evidence.md' };
  const result = inspectAbsorb(view, { text: incoming, source, limit: 4 });
  assert.equal(result.incoming.text, incoming);
  assert.deepEqual(result.incoming.source, source);
  assert.equal(result.status, 'candidates');
  assert.ok(result.candidates.some(({ point }) => point.id === 'proof-inputs'));
  assert.ok(result.owners.some(({ tree, reasons }) => tree.id === 'evidence' && reasons.length));
  assert.ok(result.interpretations.some(({ facet }) => facet.id === 'assurance'));
  assert.deepEqual(result.candidates.slice(0, 3).map(({ point }) => point.id), ['proof-inputs', 'lifecycle', 'assurance']);
  assert.deepEqual(result.interpretations.find(({ facet }) => facet.tree === 'service' && facet.id === 'assurance').reasons.filter(reason => reason.kind !== 'lexical-candidate'), [{ kind: 'attached-candidate', point: 'lifecycle' }, { kind: 'incoming-candidate-reference', point: 'proof-inputs' }]);
  assert.deepEqual(result.interpretations.find(({ facet }) => facet.id === 'service').reasons.filter(reason => reason.kind !== 'lexical-candidate'), [{ kind: 'attached-candidate', point: 'proof-inputs' }, { kind: 'incoming-candidate-reference', point: 'lifecycle' }]);
  assert.deepEqual(result.style, { title: 'Perspectives', body: 'Service duties and the evidence for them are separate accounts.', path: 'style.md' });
  assert.deepEqual(Object.keys(result), ['format', 'status', 'identity', 'incoming', 'candidates', 'owners', 'interpretations', 'limits', 'style', 'terms', 'bounds']);
  assert.equal(inspectAbsorb(view, { text: incoming, source, tree: 'absent' }).status, 'missing');
  assert.equal(inspectAbsorb(view, { text: 'quartz ziggurat', source }).status, 'no-candidates');
});

test('Absorb preserves a Facet-only lead without transferring the citation to its host or targets', () => {
  const { files } = fixture();
  const incoming = { uri: 'notes/machines.md#macos', revision: '2026-12-13' };
  const sources = [{ ...incoming, revision: 'earlier' }, { uri: 'notes/machines.md' }, { ...incoming, role: 'background' }];
  files.set('trees/service/facets/assurance.md', markdown({ id: 'assurance', on: 'lifecycle', via: 'evidence', targets: ['proof-inputs'], sources },
    'Translation through Rosetta', 'Translate this build only.'));
  const view = validateFiles(files, { root: '/tmp/atlas-absorb' });
  assert.equal(view.status, 'ready');
  const input = { text: 'The a', source: incoming, limit: 1 };
  const result = inspectAbsorb(view, input);
  assert.equal(result.status, 'candidates');
  assert.deepEqual(result.terms, []);
  assert.deepEqual(result.candidates, []);
  const citation = { kind: 'exact-source-uri', uri: incoming.uri, sourceIndexes: [0, 2] };
  assert.deepEqual(result.interpretations.map(({ facet, reasons }) => [facet.tree, facet.id, reasons]), [['service', 'assurance', [citation]]]);
  assert.deepEqual(result.owners.map(({ tree, reasons }) => [tree.id, reasons]), [['service', [{ kind: 'candidate-ownership', points: [], facets: ['assurance'] }]]]);
  assert.equal(inspectAbsorb(view, { ...input, source: { uri: 'notes/machines.md#linux' } }).status, 'no-candidates');
  assert.deepEqual(inspectAbsorb(view, { ...input, tree: 'evidence' }).interpretations, []);
  const lexical = inspectAbsorb(view, { text: 'Rosetta', source: { uri: 'elsewhere.md' } });
  assert.deepEqual(lexical.candidates, []);
  assert.equal(lexical.interpretations[0].reasons[0].kind, 'lexical-candidate');
  assert.deepEqual(lexical.interpretations[0].reasons[0].matches, [{ field: 'title', term: 'rosetta' }]);
  const combined = inspectAbsorb(view, { ...input, text: 'Rosetta' });
  assert.deepEqual(combined.interpretations[0].reasons, [citation, ...lexical.interpretations[0].reasons]);
  combined.interpretations[0].facet.sources[0].revision = 'edited after inspection';
  assert.deepEqual(inspectAbsorb(view, input), result);
});

test('Absorb ranks exact citers first and keeps all reasons on the right Tree-local Facet', () => {
  const { files } = fixture();
  files.set('trees/evidence/facets/assurance.md',
    markdown({ id: 'assurance', on: 'measurement', via: 'service', targets: ['purpose'] }, 'Recovery cost', 'Recorded elsewhere.'));
  const view = validateFiles(files, { root: '/tmp/atlas-absorb' });
  const result = inspectAbsorb(view, { source, text: 'Recovery follows the service lifecycle. Original proof inputs.', limit: 8 });
  assert.equal(result.status, 'candidates');
  const exact = result.candidates.filter(({ reasons }) => reasons[0].kind === 'exact-source-uri');
  assert.equal(exact.length, 3);
  assert.deepEqual(result.candidates.slice(0, 3), exact);
  assert.equal(exact[0].point.id, 'proof-inputs');
  assert.equal(exact[0].reasons[1].kind, 'lexical-candidate');
  const sameId = result.interpretations.filter(({ facet }) => facet.id === 'assurance');
  assert.deepEqual(sameId.map(({ facet }) => facet.tree), ['service', 'evidence']);
  assert.deepEqual(sameId[0].reasons.map(r => r.kind), ['exact-source-uri', 'lexical-candidate', 'attached-candidate', 'incoming-candidate-reference']);
  assert.deepEqual(sameId[1].reasons.map(r => r.kind), ['lexical-candidate', 'attached-candidate', 'incoming-candidate-reference']);
  const restricted = inspectAbsorb(view, { source, text: 'Recovery', tree: 'evidence' });
  assert.ok(restricted.candidates.every(entry => entry.point.tree === 'evidence'));
  assert.deepEqual(restricted.owners.map(entry => entry.tree.id), ['evidence']);
  const outside = restricted.interpretations.find(entry => entry.facet.tree === 'service' && entry.facet.id === 'assurance');
  assert.deepEqual(outside.reasons, [{ kind: 'incoming-candidate-reference', point: 'proof-inputs' }]);
});

test('Absorb scans for exact citations beyond both word windows and bounds each list separately', () => {
  const { files } = fixture();
  const tree = 'trees/evidence/tree.json', outline = JSON.parse(files.get(tree));
  const incoming = { uri: 'reports/late.md#finding' };
  for (let i = 0; i <= 100; ++i) {
    const id = 'finding-' + String(i).padStart(3, '0');
    outline.children.push({ point: id });
    const header = i === 100 ? { id, sources: [incoming] } : { id };
    files.set('trees/evidence/points/' + id + '.md', markdown(header, 'Quartz', 'This is the finding.'));
    files.set('trees/evidence/facets/' + id + '.md', markdown({ ...header, on: id, via: 'service', targets: ['purpose'] }, 'Quartz', 'This is the interpretation.'));
    if (i === 99) {
      files.set(tree, json(outline));
      const atLimit = inspectAbsorb(validateFiles(files), { text: 'quartz', source: incoming, limit: 1 });
      assert.equal(atLimit.bounds.searchExhaustive, true);
    }
  }
  files.set(tree, json(outline));
  const result = inspectAbsorb(validateFiles(files), { text: 'quartz', source: incoming, limit: 1 });
  assert.deepEqual(result.candidates.map(c => c.point.id), ['finding-100']);
  assert.deepEqual(result.interpretations.map(c => c.facet.id), ['finding-100']);
  assert.deepEqual(result.interpretations[0].reasons.map(r => r.kind), ['exact-source-uri', 'attached-candidate']);
  assert.deepEqual(result.bounds.candidates, { available: 101, returned: 1 });
  assert.deepEqual(result.bounds.interpretations, { available: 101, returned: 1 });
  assert.equal(result.bounds.searchExhaustive, false);
  assert.equal(result.bounds.candidateWindowCount, 100);
  assert.equal(result.bounds.facetWindowCount, 100);
});

test('Absorb segments the incoming words before ranking and limiting them', () => {
  const { files } = fixture();
  const tree = 'trees/service/tree.json', outline = JSON.parse(files.get(tree));
  outline.children.push({ point: 'don' });
  files.set(tree, json(outline));
  files.set('trees/service/points/don.md', markdown({ id: 'don' }, 'Don', 'Separate person.'));
  files.set('trees/service/facets/assurance.md', markdown(
    { id: 'assurance', on: 'lifecycle', via: 'evidence', targets: ['proof-inputs'] },
    "Don't", 'हिन्दी café zircon.'));
  const view = validateFiles(files);
  assert.equal(view.status, 'ready');
  for (const [text, term] of [["Don't", "don't"], ['हिन्दी', 'हिन्दी'], ['cafe\u0301', 'café']]) {
    const result = inspectAbsorb(view, { text, source: { uri: 'new.md' } });
    assert.deepEqual(result.terms, [term]);
    assert.deepEqual(result.candidates, []);
    assert.deepEqual(result.interpretations.map(match => match.facet.id), ['assurance']);
    assert.equal(result.interpretations[0].reasons[0].matches[0].term, term);
  }
  const compounds = Array.from({ length: 22 }, (_, i) => `aa${i}-bb${i}-cc${i}`).join(' ');
  const inspect = text => inspectAbsorb(view, { text, source: { uri: 'new.md' } });
  const once = inspect(compounds + ' zircon');
  assert.equal(once.terms.length, 32);
  assert.ok(!once.terms.includes('zircon'));
  const twice = inspect(compounds + ' zircon zircon');
  assert.equal(twice.terms[0], 'zircon');
  assert.equal(twice.interpretations[0].facet.id, 'assurance');
});

test('Absorb chooses owners from direct matches before shortening the lists', () => {
  const { files } = fixture();
  const incoming = { uri: 'design/repeated.md' };
  for (const [tree, on, target] of [['service', 'purpose', 'measurement'], ['evidence', 'measurement', 'purpose']]) {
    const via = tree === 'service' ? 'evidence' : 'service';
    for (const id of (tree === 'service' ? ['a', 'b'] : ['c'])) {
      files.set('trees/' + tree + '/facets/' + id + '.md', markdown(
        { id, on, via, targets: [target], sources: [incoming] }, 'Quartz', 'Prior evidence.'));
    }
  }
  const view = validateFiles(files);
  assert.equal(view.status, 'ready');
  const inspect = limit => inspectAbsorb(view, { text: 'quartz', source: incoming, limit });
  const one = inspect(1), two = inspect(2), three = inspect(3);
  assert.deepEqual(one.bounds.owners, { available: 2, returned: 1 });
  assert.deepEqual(two.owners, three.owners);
  assert.deepEqual(two.interpretations.map(i => i.facet.id), ['a', 'b']);
  assert.deepEqual(two.owners.map(o => o.tree.id), ['service', 'evidence']);
  assert.deepEqual(two.owners[1].reasons[0].facets, ['c']);
  assert.equal(one.owners[0].reasons[0].omittedFacets, 1);
});

test('Absorb source metadata follows the source grammar without granting source access', () => {
  const { view } = fixture();
  for (const bad of [Object.create({ uri: 'inherited.md' }), { uri: '/etc/passwd' }, { uri: 'https://user:pass@example.com/data' }, { uri: 'javascript:alert(1)' }, { uri: 'sources/a.md', secret: true }]) {
    assert.throws(() => inspectAbsorb(view, { text: 'proof', source: bad }), { code: 'atlas.absorb.invalid-argument' });
  }
  const reference = { uri: '../external.md', sha256: 'a'.repeat(64), locator: 'Section 2' };
  assert.deepEqual(inspectAbsorb(view, { text: 'proof', source: reference }).incoming.source, reference);
});
