import { build } from "esbuild";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
const temp = await mkdtemp(join(tmpdir(),"cb19-tests-"));
try {
  const outfile=join(temp,"test.mjs");
  await build({entryPoints:["tests/unit.ts"],outfile,bundle:true,platform:"node",format:"esm"});
  const result=spawnSync(process.execPath,["--test",outfile],{stdio:"inherit"});
  process.exitCode=result.status ?? 1;
} finally { await rm(temp,{recursive:true,force:true}); }
