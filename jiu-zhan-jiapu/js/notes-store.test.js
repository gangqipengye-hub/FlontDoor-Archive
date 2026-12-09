/**
 * 源码测试：node jiu-zhan-jiapu/js/notes-store.test.js
 * 只用假卡。不读 localStorage，不碰真实笔记。
 */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var window = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "notes-store.js"), "utf8"), {
  window: window,
  console: console,
  URL: URL
});
var N = window.JIAPU_NOTES;
var failed = 0;

function eq(actual, expected, name) {
  var a = JSON.stringify(actual);
  var b = JSON.stringify(expected);
  if (a !== b) {
    failed += 1;
    console.error("FAIL " + name + "\n  actual " + a + "\n  expect " + b);
  } else {
    console.log("PASS " + name);
  }
}

function ok(cond, name) {
  if (!cond) {
    failed += 1;
    console.error("FAIL " + name);
  } else {
    console.log("PASS " + name);
  }
}

function throws(fn, part, name) {
  try {
    fn();
    failed += 1;
    console.error("FAIL " + name + " (no throw)");
  } catch (err) {
    var msg = err && err.message ? err.message : String(err);
    if (part && msg.indexOf(part) === -1) {
      failed += 1;
      console.error("FAIL " + name + " message " + msg);
    } else {
      console.log("PASS " + name);
    }
  }
}

var alpha = {
  id: "site-fake-alpha",
  name: "假卡甲",
  summary: "虚构",
  isTestSample: true,
  unverified: true,
  createdAt: "2026-12-08T01:00:00.000Z",
  updatedAt: "2026-12-08T01:00:00.000Z",
  evidence: [
    {
      id: "ev-fake-alpha",
      title: "仮の相互ノート",
      claim: "假主张，不是真实笔记",
      status: "留言互教",
      source: "https://example.com/fake-alpha",
      dateType: "event",
      eventDate: "2001-02-03",
      snapshotTime: "2006-06-30T00:00:00Z",
      queryTime: "2026-12-08T03:00:00+08:00"
    }
  ]
};
var beta = {
  id: "site-fake-beta",
  name: "假卡乙",
  summary: "另一张",
  isTestSample: true,
  unverified: true,
  createdAt: "2026-12-08T02:00:00.000Z",
  updatedAt: "2026-12-08T02:00:00.000Z",
  evidence: []
};

var corrupt = N.parseArchive("[{\"id\":\"site-fake-alpha\"", false);
ok(corrupt.ok === false && corrupt.reason === "corrupt", "损坏 JSON 标 ok:false");
ok(corrupt.sites === null && corrupt.raw.indexOf("site-fake-alpha") !== -1, "损坏时保留原文且不给出空列表");
var notArray = N.parseArchive("{\"sites\":[]}", false);
ok(notArray.ok === false && notArray.raw === "{\"sites\":[]}", "非数组标损坏并保留原文");
var readFail = N.parseArchive(null, true);
ok(readFail.ok === false && readFail.reason === "read-failed" && readFail.raw === null, "读失败没有原文");
ok(N.parseArchive(null, false).sites.length === 0, "空存储是空数组");

var baseFp = N.fingerprint(alpha);
var merged = N.applyMutation([alpha], {
  type: "create",
  site: beta,
  pending: beta
});
ok(merged.ok && merged.sites.length === 2, "新建合并保留已有卡");
eq(
  merged.sites.map(function (s) {
    return s.id;
  }),
  ["site-fake-alpha", "site-fake-beta"],
  "新建不整表替换"
);

var staleCreate = {
  id: "site-fake-gamma",
  name: "假卡丙",
  summary: "",
  isTestSample: true,
  unverified: true,
  evidence: [],
  createdAt: "2026-12-08T03:00:00.000Z",
  updatedAt: "2026-12-08T03:00:00.000Z"
};
var stale = N.applyMutation([alpha, beta], {
  type: "create",
  site: staleCreate,
  pending: staleCreate
});
ok(
  stale.ok &&
    stale.sites.length === 3 &&
    stale.sites[0].id === alpha.id &&
    stale.sites[1].id === beta.id,
  "过期内存上的新建仍保留另一页的卡"
);

var edited = N.clone(alpha);
edited.summary = "甲被这一页改过";
edited.updatedAt = "2026-12-08T04:00:00.000Z";
var updateOk = N.applyMutation([alpha, beta], {
  type: "update",
  siteId: alpha.id,
  baselineFp: baseFp,
  patch: {
    name: edited.name,
    summary: edited.summary,
    isTestSample: true,
    unverified: true,
    updatedAt: edited.updatedAt
  },
  pending: edited
});
ok(updateOk.ok && updateOk.sites.length === 2 && updateOk.sites[1].id === beta.id, "编辑只改目标卡");
ok(updateOk.sites[0].evidence[0].eventDate === "2001-02-03", "编辑保留事件日");
ok(updateOk.sites[0].evidence[0].title === "仮の相互ノート", "编辑不改日文标题");

var other = N.clone(alpha);
other.summary = "另一页已改";
other.updatedAt = "2026-12-08T05:00:00.000Z";
var clash = N.applyMutation([other, beta], {
  type: "update",
  siteId: alpha.id,
  baselineFp: baseFp,
  patch: {
    name: "假卡甲",
    summary: "这一页的摘要",
    isTestSample: true,
    unverified: true,
    updatedAt: "2026-12-08T06:00:00.000Z"
  },
  pending: edited
});
ok(clash.ok === false && clash.reason === "conflict" && clash.conflict.kind === "modified", "同卡修改返回冲突");
ok(!clash.sites, "冲突结果不含可写列表");
ok(clash.conflict.pending.summary === "甲被这一页改过", "冲突保留本次待写内容");
ok(clash.conflict.latest.summary === "另一页已改", "冲突带上当前存储版本");

var deleted = N.applyMutation([beta], {
  type: "delete",
  siteId: alpha.id,
  baselineFp: baseFp,
  pending: alpha
});
ok(deleted.reason === "conflict" && deleted.conflict.kind === "deleted", "目标已删除时不静默写回");

var remove = N.applyMutation([alpha, beta], {
  type: "delete",
  siteId: alpha.id,
  baselineFp: baseFp,
  pending: alpha
});
ok(remove.ok && remove.sites.length === 1 && remove.sites[0].id === beta.id, "删除只去掉目标卡");

var changedThenDelete = N.applyMutation([other, beta], {
  type: "delete",
  siteId: alpha.id,
  baselineFp: baseFp,
  pending: alpha
});
ok(changedThenDelete.reason === "conflict", "另一页改过的卡不会被旧页删除");

var backup = N.exportBackup([alpha, beta], {
  schemaVersion: "0.1.0",
  exportedAt: "2026-12-08T07:00:00.000Z",
  timezoneNote: "Asia/Shanghai (UTC+8)"
});
ok(backup.kind === "jiapu-notes-backup" && backup.containsBuiltins === false, "备份 kind 与不含内置标记");
ok(!Object.prototype.hasOwnProperty.call(backup, "timeline") && !backup.works, "备份不含种子时间线或曲目");
ok(backup.sites.length === 2 && backup.sites[0].evidence[0].queryTime === alpha.evidence[0].queryTime, "备份带走核验/查询时间");
ok(JSON.stringify(backup).indexOf("flontdoor") === -1, "假卡备份不出现内置站 id");

var emptyPlan = N.buildPlan(backup, []);
eq(
  emptyPlan.items.map(function (item) {
    return item.action;
  }),
  ["add", "add"],
  "空目录恢复两张都是新增"
);
var restored = N.applyPlan([], emptyPlan);
ok(restored.ok && restored.sites.length === 2, "恢复写入两张");
ok(restored.sites[0].evidence[0].snapshotTime === "2006-06-30T00:00:00Z", "存档时间往返");
eq(restored.sites[0].evidence[0].source, "https://example.com/fake-alpha", "来源链接往返");
ok(restored.sites[0].createdAt === alpha.createdAt && restored.sites[0].updatedAt === alpha.updatedAt, "本机时间字段往返");

var again = N.buildPlan(backup, restored.sites);
eq(
  again.items.map(function (item) {
    return item.action;
  }),
  ["same", "same"],
  "再导入一次都是相同"
);
var againApply = N.applyPlan(restored.sites, again);
ok(againApply.noop && againApply.sites.length === 2, "相同卡不再写入");

var localEdited = N.clone(restored.sites);
localEdited[0] = N.clone(localEdited[0]);
localEdited[0].summary = "本机摘要";
var conflictPlan = N.buildPlan(backup, localEdited);
ok(conflictPlan.items[0].action === "conflict" && conflictPlan.items[1].action === "same", "内容不同算冲突");
var kept = N.applyPlan(localEdited, conflictPlan);
ok(kept.noop && kept.sites[0].summary === "本机摘要", "冲突默认保留当前");
conflictPlan.items[0].saveAsCopy = true;
var copied = N.applyPlan(localEdited, conflictPlan);
ok(copied.sites.length === 3 && copied.sites[0].summary === "本机摘要", "另存副本不覆盖当前");
ok(copied.sites[2].id !== alpha.id && copied.sites[2].name.indexOf("副本") !== -1, "副本使用新 ID");

throws(function () {
  N.buildPlan({ schemaVersion: "0.1.0", kind: "nope", sites: [] }, []);
}, "不支持的 kind", "未知 kind 拒绝");
throws(function () {
  N.buildPlan(
    {
      schemaVersion: "0.1.0",
      kind: "jiapu-notes-backup",
      sites: [{ id: "ok", name: "好" }, { id: "bad", name: "" }]
    },
    []
  );
}, "整份备份未导入", "一份坏卡拒绝整份备份");
throws(function () {
  N.buildPlan({ schemaVersion: "9.9.9", kind: "custom-site", site: { name: "x" } }, []);
}, "未知 schemaVersion", "未知 schema 拒绝");
throws(function () {
  N.buildPlan({ schemaVersion: "0.1.0", kind: "built-in-seed", site: { name: "x" } }, []);
}, "built-in-seed", "内置种子拒绝");
throws(function () {
  N.buildPlan(
    {
      schemaVersion: "0.1.0",
      kind: "jiapu-notes-backup",
      containsBuiltins: true,
      sites: []
    },
    []
  );
}, "内置案例", "标明含内置案例的备份拒绝");

var single = N.buildPlan(
  {
    schemaVersion: "0.1.0",
    kind: "custom-site",
    site: { id: beta.id, name: beta.name, summary: beta.summary, isTestSample: true, unverified: true },
    evidence: []
  },
  [alpha]
);
ok(single.mode === "single" && single.action === "add", "旧单卡 JSON 仍可计划新增");
var singleWrote = N.applyPlan([alpha], single);
ok(singleWrote.sites.length === 2 && singleWrote.sites[0].id === alpha.id, "单卡导入保留其他卡");

var sameSingle = N.buildPlan(single.payload, singleWrote.sites);
ok(sameSingle.action === "skip", "单卡相同则跳过");

ok(N.ALLOWED_STATUSES.indexOf("留言互教") !== -1, "允许状态含留言互教");
ok(N.blockedNote(corrupt).indexOf("导出原文") !== -1, "损坏提示允许导出原文");
ok(N.EMPTY_NOTE.indexOf("从原目录导出备份") !== -1 && N.EMPTY_NOTE.indexOf("丢失") === -1, "空目录提示去恢复，不写资料丢失");
ok(N.PROTECTION_NOTE.indexOf("原子锁") !== -1 && N.PROTECTION_NOTE.indexOf("重读") !== -1, "保护说明写明重读合并，并写明不是原子锁");

var samplePath = path.join(__dirname, "..", "exports", "sample-notes-backup.json");
if (fs.existsSync(samplePath)) {
  var sample = JSON.parse(fs.readFileSync(samplePath, "utf8"));
  var samplePlan = N.buildPlan(sample, []);
  ok(samplePlan.mode === "backup" && samplePlan.items.length === 2, "样例备份可校验");
  ok(
    samplePlan.items.every(function (item) {
      return item.action === "add";
    }),
    "样例对空目录都是新增"
  );
  var sampleSites = N.applyPlan([], samplePlan).sites;
  ok(sampleSites[0].evidence[0].eventDate && sampleSites[0].evidence[0].snapshotTime && sampleSites[0].evidence[0].queryTime, "样例三个时间字段都在");
  ok(JSON.stringify(sample).indexOf("kanashii") === -1 && JSON.stringify(sample).indexOf("flontdoor") === -1, "样例不含真实曲目或内置站");
} else {
  failed += 1;
  console.error("FAIL 样例备份文件缺失");
}

var fuzzy = N.clone(alpha);
fuzzy.evidence = [
  {
    id: "ev-fuzzy",
    title: "仮の相互ノート",
    claim: "假结论，不是真实笔记",
    status: "查询受阻",
    source: "https://example.com/fake-archive",
    dateType: "snapshot",
    eventDate: null,
    snapshotTime: "2002-07-24/25",
    queryTime: "2026-12-07 通宵排查（公开路径）"
  }
];
var fuzzySaved = N.applyMutation([fuzzy], {
  type: "update-evidence",
  siteId: fuzzy.id,
  baselineFp: N.fingerprint(fuzzy),
  evidenceIndex: 0,
  evidenceId: "ev-fuzzy",
  evidence: Object.assign(N.clone(fuzzy.evidence[0]), {
    originalUrl: "https://example.com/fake-original"
  }),
  updatedAt: "2026-12-09T01:00:00.000Z",
  pending: fuzzy
});
ok(fuzzySaved.ok, "只改原始 URL 可以保存");
var keptEv = fuzzySaved.sites[0].evidence[0];
ok(keptEv.originalUrl === "https://example.com/fake-original", "原始 URL 写入");
ok(keptEv.title === "仮の相互ノート", "日文标题不动");
ok(keptEv.claim === "假结论，不是真实笔记", "结论不动");
ok(keptEv.status === "查询受阻", "核验结果不动");
ok(keptEv.source === "https://example.com/fake-archive", "存档来源不动");
ok(keptEv.snapshotTime === "2002-07-24/25", "模糊捕获时间保留原文");
ok(keptEv.queryTime === "2026-12-07 通宵排查（公开路径）", "最后核验时间不动");
ok(keptEv.eventDate == null, "未知事件日保持空白");
ok(!keptEv.archiveUrl, "未填的存档 URL 不补");
ok(fuzzySaved.sites[0].evidence.length === 1, "编辑不新增或吞掉证据");

var oldPayload = {
  schemaVersion: "0.1.0",
  kind: "custom-site",
  site: {
    id: fuzzy.id,
    name: fuzzy.name,
    summary: fuzzy.summary,
    isTestSample: true,
    unverified: true,
    createdAt: fuzzy.createdAt,
    updatedAt: fuzzy.updatedAt
  },
  evidence: [
    {
      id: "ev-fuzzy",
      title: "仮の相互ノート",
      claim: "假结论，不是真实笔记",
      status: "查询受阻",
      source: "https://example.com/fake-archive",
      dateType: "snapshot",
      eventDate: null,
      snapshotTime: "2002-07-24/25",
      queryTime: "2026-12-07 通宵排查（公开路径）"
    }
  ]
};
var oldPlan = N.buildPlan(oldPayload, fuzzySaved.sites);
ok(oldPlan.action === "conflict", "同 ID 旧版本不是相同");
var oldDiff = N.diffSites(oldPlan.local, oldPlan.incoming);
ok(
  oldDiff.some(function (line) {
    return line.text.indexOf("原始 URL") !== -1 && line.text.indexOf("https://example.com/fake-original") !== -1;
  }),
  "差异预览写出原始 URL"
);
var keptOld = N.applyPlan(fuzzySaved.sites, oldPlan);
ok(keptOld.noop && keptOld.sites[0].evidence[0].originalUrl === "https://example.com/fake-original", "冲突默认不写入旧版本");

var roundExport = N.exportBackup(fuzzySaved.sites, {
  schemaVersion: "0.1.0",
  exportedAt: "2026-12-09T02:00:00.000Z",
  timezoneNote: "不猜时区"
});
ok(
  roundExport.sites[0].evidence[0].originalUrl === "https://example.com/fake-original" &&
    roundExport.sites[0].evidence[0].snapshotTime === "2002-07-24/25",
  "整库备份保住原始 URL 和模糊日期"
);
var roundPlan = N.buildPlan(roundExport, fuzzySaved.sites);
ok(roundPlan.items[0].action === "same", "原样再导入整库是相同");
var roundApply = N.applyPlan(fuzzySaved.sites, roundPlan);
ok(roundApply.noop, "原样重复导入不写入");

var singleAgain = N.buildPlan(
  {
    schemaVersion: "0.1.0",
    kind: "custom-site",
    site: roundExport.sites[0],
    evidence: roundExport.sites[0].evidence
  },
  fuzzySaved.sites
);
ok(singleAgain.action === "skip", "原样重复导入单卡则跳过");

var dupPlan = N.buildPlan(
  {
    schemaVersion: "0.1.0",
    kind: "custom-site",
    site: { id: "site-dup", name: "重复证据合成卡", summary: "假", isTestSample: true, unverified: true },
    evidence: [
      { id: "ev-same", title: "甲", claim: "一", status: "尚未证实", source: null, snapshotTime: "2002-07-24/25" },
      { id: "ev-same", title: "乙", claim: "二", status: "查询受阻", source: null, queryTime: "查询受阻，不是捕获" }
    ]
  },
  []
);
ok(dupPlan.incoming.evidence.length === 2, "重复证据 ID 两条都在");
ok(dupPlan.incoming.evidence[0].title === "甲" && dupPlan.incoming.evidence[1].title === "乙", "重复 ID 没有互相覆盖");
ok(
  dupPlan.problems.some(function (msg) {
    return msg.indexOf("ev-same") !== -1 && msg.indexOf("没有合并") !== -1;
  }),
  "重复证据 ID 写进预览，不静默吞掉"
);
ok(dupPlan.incoming.evidence[0].snapshotTime === "2002-07-24/25", "导入保留模糊日期原文");
var dupWrote = N.applyPlan([], dupPlan);
ok(dupWrote.sites[0].evidence.length === 2 && dupWrote.sites[0].evidence[1].status === "查询受阻", "确认导入后两条都在");

var staleEdit = N.applyMutation(fuzzySaved.sites, {
  type: "update-evidence",
  siteId: fuzzy.id,
  baselineFp: N.fingerprint(fuzzy),
  evidenceIndex: 0,
  evidenceId: "ev-fuzzy",
  evidence: keptEv,
  updatedAt: "2026-12-09T03:00:00.000Z",
  pending: fuzzy
});
ok(staleEdit.ok === false && staleEdit.reason === "conflict" && !staleEdit.sites, "另一页改过同一张卡时不覆盖");

if (failed) {
  console.error(failed + " failed");
  process.exit(1);
}
console.log("all passed");
