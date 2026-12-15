#!/usr/bin/env node
"use strict";

/*
 * Re-run with:
 *   node validation/validate-import.cjs
 * Optional arguments:
 *   --importer /path/to/pinned/notes-store.js
 *   --baseline /path/to/pinned/yoa-lineage-card.json
 *   --provenance /path/to/provenance.json
 *   --card /path/to/yoa-lineage-additions-2026-12-15.json
 *   --out /path/to/import-validation.json
 *
 * The importer is evaluated unchanged in a Node VM with an isolated global.
 * No browser, localStorage, repository write, network call, or Windows UI test.
 */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");
const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  if (!process.argv[i].startsWith("--") || !process.argv[i + 1]) {
    throw new Error("Arguments must be --name value pairs");
  }
  args[process.argv[i].slice(2)] = path.resolve(process.argv[i + 1]);
}
const paths = {
  importer: args.importer || path.join(root, "baseline/notes-store.js"),
  baseline: args.baseline || path.join(root, "baseline/yoa-lineage-card.json"),
  provenance: args.provenance || path.join(root, "baseline/provenance.json"),
  card: args.card || path.join(root, "deliverables/yoa-lineage-additions-2026-12-15.json"),
  out: args.out || path.join(__dirname, "import-validation.json")
};
const pinnedCommit = "8b3ec576e7ac6f473d8b9795fc98982b329987f3";
const expectedImporterBlob = "abb3b0aad9c34f8d168f8bd1037963c95180569a";
const expectedBaselineBlob = "672235796f40a8bcdc770a5e84ee2425705e3df0";
const expectedSiteId = "site-yoa-lineage-round7-20261215";
const sha256 = b => crypto.createHash("sha256").update(b).digest("hex");
const gitBlob = b => crypto.createHash("sha1").update("blob " + b.length + "\0").update(b).digest("hex");
const plain = x => JSON.parse(JSON.stringify(x));
const checks = [];
const report = {
  validationDate: "2026-12-15",
  timezone: "Asia/Shanghai",
  executedAtUTC: new Date().toISOString(),
  pinnedCommit,
  scope: "Unmodified pinned notes-store.js import and backup pure logic under Node VM",
  runtime: { node: process.version, platform: process.platform, arch: process.arch },
  browserUITested: false,
  windowsUITested: false,
  repositoryModified: false,
  networkUsedByValidation: false,
  checks,
  limitations: [
    "Does not test browser DOM, native file chooser, localStorage persistence or Windows.",
    "Does not independently repeat network requests or audio decoding; those are separately recorded research checks.",
    "Additional evidence fields survive initial import and pure-logic backup round-trip. The pinned single-card sameContent comparison uses core fields only, so changing only extra metadata may still be classified as skip.",
    "Only additions to a separate new site ID are tested; original seven evidence records are neither rewritten nor merged."
  ]
};
function check(name, fn) {
  try {
    const detail = fn();
    checks.push({ name, passed: true, detail: detail === undefined ? null : detail });
    return detail;
  } catch (e) {
    checks.push({ name, passed: false, error: String(e && e.message || e) });
    throw e;
  }
}

try {
  const importerBytes = fs.readFileSync(paths.importer);
  const baselineBytes = fs.readFileSync(paths.baseline);
  const cardBytes = fs.readFileSync(paths.card);
  const provenance = JSON.parse(fs.readFileSync(paths.provenance, "utf8"));
  const baselinePayload = JSON.parse(baselineBytes.toString("utf8"));
  const payload = JSON.parse(cardBytes.toString("utf8"));
  const baselinePayloadBefore = JSON.stringify(baselinePayload);
  const payloadBefore = JSON.stringify(payload);

  report.inputs = {
    importer: { path: path.relative(root, paths.importer), bytes: importerBytes.length, sha256: sha256(importerBytes), gitBlobSha1: gitBlob(importerBytes) },
    baseline: { path: path.relative(root, paths.baseline), bytes: baselineBytes.length, sha256: sha256(baselineBytes), gitBlobSha1: gitBlob(baselineBytes) },
    card: { path: path.relative(root, paths.card), bytes: cardBytes.length, sha256: sha256(cardBytes) }
  };

  check("pinned_original_importer_and_baseline_provenance", () => {
    assert.equal(provenance.commit, pinnedCommit);
    assert.equal(gitBlob(importerBytes), expectedImporterBlob);
    assert.equal(gitBlob(baselineBytes), expectedBaselineBlob);
    for (const [name, bytes] of [["notes-store.js", importerBytes], ["yoa-lineage-card.json", baselineBytes]]) {
      const record = provenance.files.find(x => x.path.endsWith("/" + name));
      assert.ok(record);
      assert.equal(record.matched_pinned_blob, true);
      assert.equal(record.bytes, bytes.length);
      assert.equal(record.sha256, sha256(bytes));
      assert.equal(record.git_blob_sha1, gitBlob(bytes));
    }
    return { exactCommit: pinnedCommit, baselineEvidenceCount: baselinePayload.evidence.length };
  });

  const context = vm.createContext({ URL });
  vm.runInContext(importerBytes.toString("utf8"), context, { filename: "pinned-notes-store.js" });
  const store = context.JIAPU_NOTES;
  assert.ok(store && typeof store.buildPlan === "function");

  check("schema_ids_statuses_and_additions_only", () => {
    assert.equal(payload.schemaVersion, "0.1.0");
    assert.equal(payload.kind, "custom-site");
    assert.equal(payload.site.id, expectedSiteId);
    assert.equal(payload.evidence.length, 14);
    assert.equal(baselinePayload.evidence.length, 7);
    assert.notEqual(payload.site.id, baselinePayload.site.id);
    const incomingIds = payload.evidence.map(x => x.id);
    assert.equal(new Set(incomingIds).size, incomingIds.length);
    const originalIds = new Set(baselinePayload.evidence.map(x => x.id));
    for (const e of payload.evidence) {
      assert.ok(!originalIds.has(e.id));
      assert.ok(store.ALLOWED_STATUSES.includes(e.status));
      assert.ok(e.source && e.originalUrl);
      assert.ok(store.isHttpUrl(e.source));
      assert.ok(store.isHttpUrl(e.originalUrl));
      if (e.archiveUrl) assert.ok(store.isHttpUrl(e.archiveUrl));
      assert.ok(e.title.includes(e.evidenceGrade));
      assert.ok(e.sourceGradeScope && e.claim);
      assert.equal(e.audioIdentityVerified, false);
      assert.equal(e.queryTime, "2026-12-15（Asia/Shanghai；本轮检索日）");
      assert.ok(e.eventDate === null || /^\d{4}-\d{2}-\d{2}$/.test(e.eventDate));
    }
    return { incomingEvidenceCount: incomingIds.length, originalEvidenceCopied: 0, siteId: expectedSiteId };
  });

  check("file_status_limited_to_two_current_public_previews", () => {
    const files = payload.evidence.filter(x => x.status === "已验证文件");
    assert.equal(files.length, 2);
    for (const e of files) {
      assert.match(e.title, /2025/);
      assert.match(e.title, /30秒公开短试听/);
      assert.match(e.title, /非原 MIDI/);
      assert.equal(e.artifactValidation.kind, "public_promotional_preview");
      assert.equal(e.artifactValidation.isOriginalMidi, false);
      assert.equal(e.artifactValidation.isCompleteRetailTrack, false);
      assert.equal(e.artifactValidation.audioIncludedInDelivery, false);
      assert.equal(e.artifactValidation.durationSeconds, 30.016009);
      assert.match(e.artifactValidation.sha256, /^[0-9a-f]{64}$/);
    }
    return { verifiedFileRows: 2, originalMidiRows: 0 };
  });

  check("unknown_history_dates_and_actual_snapshot_times_remain_separate", () => {
    const unknownEventSuffixes = ["infoseek-domain", "refugee-camp-link", "musicroom-menu", "3902-gw-link", "3868-long-plan", "flontdoor-selfreport", "official-distribution"];
    for (const suffix of unknownEventSuffixes) {
      assert.equal(payload.evidence.find(e => e.id === "ev-yoa-r7-" + suffix).eventDate, null);
    }
    for (const e of payload.evidence.filter(x => x.archiveUrl)) {
      const t = e.archiveUrl.match(/\/web\/(\d{14})\//);
      assert.ok(t);
      const ts = t[1];
      const expected = ts.slice(0,4) + "-" + ts.slice(4,6) + "-" + ts.slice(6,8) + " " + ts.slice(8,10) + ":" + ts.slice(10,12) + ":" + ts.slice(12,14) + " UTC";
      assert.equal(e.snapshotTime, expected);
    }
    return { queryDate: "2026-12-15", unknownEventDatesKeptNull: unknownEventSuffixes.length };
  });

  let emptyPlan, emptyResult;
  check("empty_collection_add", () => {
    const empty = [];
    emptyPlan = store.buildPlan(payload, empty);
    assert.equal(emptyPlan.mode, "single");
    assert.equal(emptyPlan.action, "add");
    assert.equal(emptyPlan.problems.length, 0);
    emptyResult = store.applyPlan(empty, emptyPlan);
    assert.equal(emptyResult.ok, true);
    assert.equal(emptyResult.noop, false);
    assert.equal(emptyResult.sites.length, 1);
    assert.equal(emptyResult.added.length, 1);
    assert.equal(empty.length, 0);
    assert.equal(emptyResult.saved.id, expectedSiteId);
    return { planAction: emptyPlan.action, problems: plain(emptyPlan.problems), addedSites: 1 };
  });

  let baselineSite, combinedResult;
  check("add_alongside_original_card_without_change", () => {
    const baselinePlan = store.buildPlan(baselinePayload, []);
    assert.equal(baselinePlan.problems.length, 0);
    baselineSite = plain(baselinePlan.incoming);
    const before = JSON.stringify(baselineSite);
    const existing = [baselineSite];
    const plan = store.buildPlan(payload, existing);
    assert.equal(plan.action, "add");
    assert.equal(plan.problems.length, 0);
    combinedResult = store.applyPlan(existing, plan);
    assert.equal(combinedResult.ok, true);
    assert.equal(combinedResult.sites.length, 2);
    assert.equal(combinedResult.added.length, 1);
    assert.equal(JSON.stringify(existing[0]), before);
    assert.equal(JSON.stringify(plain(combinedResult.sites[0])), before);
    assert.equal(combinedResult.sites[0].evidence.length, 7);
    assert.equal(combinedResult.sites[1].evidence.length, 14);
    return { existingSiteCount: 1, finalSiteCount: 2, originalEvidenceCount: 7, originalCardUnchanged: true };
  });

  check("reimport_same_card_is_skip_and_noop", () => {
    const before = JSON.stringify(plain(combinedResult.sites));
    const plan = store.buildPlan(payload, combinedResult.sites);
    assert.equal(plan.action, "skip");
    assert.equal(plan.problems.length, 0);
    const result = store.applyPlan(combinedResult.sites, plan);
    assert.equal(result.ok, true);
    assert.equal(result.noop, true);
    assert.equal(result.reason, "skip");
    assert.equal(result.added.length, 0);
    assert.equal(result.sites.length, 2);
    assert.equal(JSON.stringify(plain(result.sites)), before);
    return { planAction: "skip", addedSites: 0, allCardsUnchanged: true };
  });

  check("all_core_and_extra_site_evidence_fields_preserved_on_import", () => {
    const expected = plain(payload.site);
    expected.evidence = plain(payload.evidence);
    const actual = plain(emptyResult.sites[0]);
    assert.deepEqual(actual, expected);
    for (let i = 0; i < payload.evidence.length; i++) {
      assert.deepEqual(plain(combinedResult.sites[1].evidence[i]), payload.evidence[i]);
    }
    return {
      evidenceRowsFullyEqual: payload.evidence.length,
      extraFieldsChecked: ["evidenceGrade", "sourceGradeScope", "sourceResponse", "supportingLinks", "sourceRevisionDate", "platformMetadata", "artifactValidation", "observedLink", "retrievalChecks"],
      allDatesUrlsHashesAndLimitsPreserved: true
    };
  });

  check("pure_logic_backup_roundtrip_preserves_all_fields", () => {
    const backup = store.exportBackup(combinedResult.sites, {
      schemaVersion: "0.1.0",
      exportedAt: payload.exportedAt,
      timezoneNote: payload.timezoneNote
    });
    const plan = store.buildPlan(backup, []);
    assert.equal(plan.mode, "backup");
    assert.equal(plan.problems.length, 0);
    assert.equal(plan.items.length, 2);
    for (const item of plan.items) assert.equal(item.action, "add");
    const restored = store.applyPlan([], plan);
    assert.equal(restored.ok, true);
    assert.deepEqual(plain(restored.sites), plain(combinedResult.sites));
    return { restoredSiteCount: 2, restoredEvidenceCounts: [7,14], allFieldsEqual: true };
  });

  check("input_files_and_payloads_unchanged", () => {
    assert.equal(sha256(fs.readFileSync(paths.importer)), sha256(importerBytes));
    assert.equal(sha256(fs.readFileSync(paths.baseline)), sha256(baselineBytes));
    assert.equal(sha256(fs.readFileSync(paths.card)), sha256(cardBytes));
    assert.equal(JSON.stringify(payload), payloadBefore);
    assert.equal(JSON.stringify(baselinePayload), baselinePayloadBefore);
    return { sourceFilesUnchanged: true, originalPayloadsUnchanged: true };
  });

  report.passed = true;
  report.summary = { checksPassed: checks.length, checksFailed: 0, additions: 14, originalEvidenceUntouched: 7, verifiedPublicPreviews: 2 };
} catch (e) {
  report.passed = false;
  report.summary = { checksPassed: checks.filter(x => x.passed).length, checksFailed: checks.filter(x => !x.passed).length };
  report.error = String(e && e.stack || e);
  process.exitCode = 1;
} finally {
  fs.mkdirSync(path.dirname(paths.out), { recursive: true });
  fs.writeFileSync(paths.out, JSON.stringify(report, null, 2) + "\n", "utf8");
  console.log(JSON.stringify({ passed: report.passed, summary: report.summary, report: paths.out, error: report.error || null }));
}

