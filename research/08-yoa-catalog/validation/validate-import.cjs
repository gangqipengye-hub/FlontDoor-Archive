#!/usr/bin/env node
"use strict";
// Validate the actual pinned importer against all three real evidence cards.
// This script reads files and writes one report; no network or browser storage.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const args = {};
for (let i=2;i<process.argv.length;i+=2) {
  assert.ok(process.argv[i].startsWith('--') && process.argv[i+1], 'Use --name value pairs');
  args[process.argv[i].slice(2)] = path.resolve(process.argv[i+1]);
}
for (const k of ['importer','baseline','round7','card','out']) assert.ok(args[k], '--'+k+' is required');
const plain = x => JSON.parse(JSON.stringify(x));
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const blobSha = b => crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const checks = [];
const report = {
  validationDate:'2026-12-15', timezone:'Asia/Shanghai', executedAtUTC:new Date().toISOString(),
  pinnedImporterCommit:'8b3ec576e7ac6f473d8b9795fc98982b329987f3',
  previousResearchCommit:'441a6ebecae04c5bbcac17ed0dd3f221a8f7cb46',
  scope:'Unmodified pinned notes-store.js import and backup logic under isolated Node VM',
  runtime:{node:process.version,platform:process.platform,arch:process.arch},
  browserUITested:false,windowsUITested:false,networkUsed:false,checks,
  limitations:[
    'No browser DOM, native file chooser, localStorage persistence or Windows UI testing.',
    'No audio playback, audio-file acquisition or cross-version music identity comparison is performed by this validator.',
    'The pinned importer compares core fields for duplicate detection; custom-only edits may still be skipped. Important evidence boundaries are also written in visible titles and claims.',
    'Original seven records, round-seven fourteen records and new eight records are separate cards; no historical card is overwritten.'
  ]
};
function check(name, fn) {
  try { checks.push({name,passed:true,detail:fn() ?? null}); }
  catch(e) { checks.push({name,passed:false,error:String(e.message||e)});throw e; }
}
try {
  const buffers = Object.fromEntries(['importer','baseline','round7','card'].map(k=>[k,fs.readFileSync(args[k])]));
  const payloads = Object.fromEntries(['baseline','round7','card'].map(k=>[k,JSON.parse(buffers[k].toString('utf8'))]));
  const beforePayloads=JSON.stringify(payloads);
  const card=payloads.card;
  report.inputs=Object.fromEntries(Object.entries(buffers).map(([k,b])=>[k,{fileName:path.basename(args[k]),bytes:b.length,sha256:sha256(b),gitBlobSha1:blobSha(b)}]));
  check('pinned_inputs_match_previous_verified_bytes',()=>{
    assert.equal(blobSha(buffers.importer),'abb3b0aad9c34f8d168f8bd1037963c95180569a');
    assert.equal(blobSha(buffers.baseline),'672235796f40a8bcdc770a5e84ee2425705e3df0');
    assert.equal(sha256(buffers.round7),'56705d0a0827fa4b3b0ff5e435bd0ae75597a86512dc7431ee4df9c92e776903');
    return {baselineEvidence:7,round7Evidence:14};
  });
  const context=vm.createContext({URL});
  vm.runInContext(buffers.importer.toString('utf8'),context,{filename:'pinned-notes-store.js'});
  const store=context.JIAPU_NOTES;
  assert.equal(typeof store.buildPlan,'function');
  check('schema_unique_ids_and_supported_metadata_statuses',()=>{
    assert.equal(card.schemaVersion,'0.1.0');assert.equal(card.kind,'custom-site');
    assert.equal(card.site.id,'site-yoa-lineage-round8-20261215');assert.equal(card.evidence.length,8);
    assert.equal(payloads.baseline.evidence.length,7);assert.equal(payloads.round7.evidence.length,14);
    const siteIds=Object.values(payloads).map(p=>p.site.id);assert.equal(new Set(siteIds).size,3);
    const ids=Object.values(payloads).flatMap(p=>p.evidence.map(e=>e.id));assert.equal(new Set(ids).size,ids.length);
    for (const e of card.evidence) {
      assert.ok(store.ALLOWED_STATUSES.includes(e.status));assert.ok(store.isHttpUrl(e.source));
      assert.ok(store.isHttpUrl(e.originalUrl));if(e.archiveUrl)assert.ok(store.isHttpUrl(e.archiveUrl));
      assert.ok(e.title.includes(e.evidenceGrade));assert.ok(e.sourceGradeScope && e.claim);
    }
    return {sites:3,totalEvidence:29,newEvidence:8};
  });
  check('metadata_is_not_misclassified_as_recovered_audio',()=>{
    assert.equal(card.evidence.filter(e=>e.status==='已验证文件').length,0);
    for(const e of card.evidence){assert.equal(e.audioIdentityVerified,false);assert.equal(e.audioRetrievedThisRound,false);}
    assert.equal(card.site.research.originalMidiRecoveredThisRound,0);
    assert.equal(card.site.research.newAudioFilesRetrieved,0);
    assert.equal(card.site.research.audioPlaybackPerformed,false);
    return {verifiedFileRows:0,originalMidiRecovered:0,audioPlaybackPerformed:false};
  });
  check('historical_captures_release_dates_and_upload_dates_are_distinct',()=>{
    for(const e of card.evidence){
      if(e.archiveUrl){
        const t=e.archiveUrl.match(/\/web\/(\d{14})\//);assert.ok(t);
        const s=t[1];const expected=s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8)+' '+s.slice(8,10)+':'+s.slice(10,12)+':'+s.slice(12,14)+' UTC';
        assert.equal(e.snapshotTime,expected);assert.equal(e.eventDate,null);
      }
    }
    const videos=card.evidence.filter(e=>e.platformMetadata);
    assert.equal(videos.length,2);
    for(const e of videos){assert.equal(e.eventDate,'2025-10-26');assert.match(e.platformMetadata.uploadDateRaw,/^2026-04-24T/);assert.equal(e.snapshotTime,null);assert.equal(e.platformMetadata.channelName,'Release - Topic');}
    return {videoEntries:2,eventDate:'2025-10-26',uploadDate:'2026-04-24'};
  });
  let emptyResult,combined;
  check('empty_collection_import_adds_one_complete_card',()=>{
    const empty=[];const plan=store.buildPlan(card,empty);
    assert.equal(plan.action,'add');assert.equal(plan.problems.length,0);
    emptyResult=store.applyPlan(empty,plan);assert.equal(emptyResult.ok,true);
    assert.equal(emptyResult.sites.length,1);assert.equal(empty.length,0);
    return {addedSites:1};
  });
  check('original_seven_and_round7_fourteen_remain_unchanged',()=>{
    const existing=[];
    for(const key of ['baseline','round7']){const plan=store.buildPlan(payloads[key],existing);assert.equal(plan.problems.length,0);existing.push(plain(plan.incoming));}
    const before=JSON.stringify(existing);
    const plan=store.buildPlan(card,existing);assert.equal(plan.action,'add');assert.equal(plan.problems.length,0);
    combined=store.applyPlan(existing,plan);assert.equal(combined.ok,true);assert.equal(combined.sites.length,3);
    assert.equal(JSON.stringify(existing),before);assert.equal(JSON.stringify(plain(combined.sites.slice(0,2))),before);
    assert.deepEqual(plain(combined.sites.map(s=>s.evidence.length)),[7,14,8]);
    return {unchangedEvidence:21,newEvidence:8,siteCount:3};
  });
  check('repeat_import_is_skip_and_noop',()=>{
    const before=JSON.stringify(plain(combined.sites));const plan=store.buildPlan(card,combined.sites);
    assert.equal(plan.action,'skip');const result=store.applyPlan(combined.sites,plan);
    assert.equal(result.ok,true);assert.equal(result.noop,true);assert.equal(result.added.length,0);
    assert.equal(JSON.stringify(plain(result.sites)),before);return {action:'skip'};
  });
  check('all_links_dates_limits_and_extra_fields_survive',()=>{
    const expected=plain(card.site);expected.evidence=plain(card.evidence);
    assert.deepEqual(plain(emptyResult.sites[0]),expected);
    assert.deepEqual(plain(combined.sites[2]),expected);
    return {newEvidenceRowsFullyEqual:8};
  });
  check('three_card_backup_roundtrip_preserves_all_fields',()=>{
    const backup=store.exportBackup(combined.sites,{schemaVersion:'0.1.0',exportedAt:card.exportedAt,timezoneNote:card.timezoneNote});
    const plan=store.buildPlan(backup,[]);assert.equal(plan.mode,'backup');assert.equal(plan.problems.length,0);
    const restored=store.applyPlan([],plan);assert.equal(restored.ok,true);
    assert.deepEqual(plain(restored.sites),plain(combined.sites));return {restoredSites:3,evidenceCounts:[7,14,8]};
  });
  check('source_files_and_input_objects_unchanged',()=>{
    for(const [k,b]of Object.entries(buffers))assert.equal(sha256(fs.readFileSync(args[k])),sha256(b));
    assert.equal(JSON.stringify(payloads),beforePayloads);return {unchanged:true};
  });
  report.passed=true;report.summary={checksPassed:checks.length,checksFailed:0,newEvidence:8,previousEvidenceUntouched:21,totalEvidenceAfterImport:29};
} catch(e){report.passed=false;report.error=String(e.stack||e);report.summary={checksPassed:checks.filter(x=>x.passed).length,checksFailed:checks.filter(x=>!x.passed).length};process.exitCode=1;}
fs.mkdirSync(path.dirname(args.out),{recursive:true});
fs.writeFileSync(args.out,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({passed:report.passed,summary:report.summary,error:report.error||null}));
