// Run before replacing WordPress. No external dependencies. Preserves file bytes.
import { existsSync, createWriteStream } from "node:fs";
import { readFile, readdir, mkdir, rename, rm, stat } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
const root=process.cwd();
const origin="https://nyotasprings.com";
const prefix="/wp-content/uploads/";
const checkOnly=process.argv.includes("--check");
const urls=new Set();
const repairs=JSON.parse(await readFile(join(root,"src/data/media-repairs.json"),"utf8"));
function collect(text) {
  for(const m of text.matchAll(/https:\/\/nyotasprings\.com\/wp-content\/uploads\/[^\s"'`<>),;]+/g)) urls.add(m[0]);
  for(const m of text.matchAll(/\bwp\s*\+\s*["']([^"']+)["']/g)) urls.add(origin+prefix+m[1]);
}
async function walk(dir) {
  for(const entry of await readdir(dir,{withFileTypes:true})) {const p=join(dir,entry.name);if(entry.isDirectory())await walk(p);else if(/\.(ts|tsx|css)$/.test(p))collect(await readFile(p,"utf8"));}
}
await walk(join(root,"src"));
collect(await readFile(join(root,"docs/nyota-media.env.example"),"utf8"));
for(const filename of [".env", ".env.local", ".env.production", ".env.production.local"]) {
  const p=join(root,filename);if(existsSync(p)) for(const line of (await readFile(p,"utf8")).split(/\r?\n/)) if(/^\s*NEXT_PUBLIC_NYOTA_[A-Z0-9_]+\s*=/.test(line))collect(line);
}
for(const [key,value] of Object.entries(process.env))if(key.startsWith("NEXT_PUBLIC_NYOTA_")&&value)collect(value);
let failed=0;
for(const raw of [...urls].sort()) {
  const url=new URL(raw); const pathname=decodeURIComponent(url.pathname);
  if(url.origin!==origin || !pathname.startsWith(prefix)||pathname.includes("\\")||pathname.split("/").includes("..")) {console.error("Unexpected URL:",raw);failed++;continue;}
  const destination=resolve(root,"public",pathname.slice(1));
  const part=destination+".part";
  try {
    if (Object.hasOwn(repairs, raw)) {
      const local = join(root,"public",repairs[raw]);
      if (!existsSync(local) || !(await stat(local)).size) throw Error(`missing local replacement ${repairs[raw]}`);
      console.log("LOCAL REPAIR",pathname,"->",repairs[raw]);continue;
    }
    if(existsSync(destination)&&(await stat(destination)).size>0) {console.log("EXISTS",pathname);continue;}
    const response=await fetch(url,{signal:AbortSignal.timeout(180000),redirect:"error"});
    if(!response.ok)throw Error(`HTTP ${response.status}`);
    const type=(response.headers.get("content-type")||"").split(";")[0];
    const expected=pathname.endsWith(".pdf")?"application/pdf":pathname.endsWith(".mp4")?"video/":"image/";
    if(!(type.startsWith(expected)||type==="application/octet-stream"))throw Error(`unexpected content type ${type}`);
    if(checkOnly){await response.body?.cancel();console.log("AVAILABLE",pathname);continue;}
    if(!response.body)throw Error("empty response");
    await mkdir(dirname(destination),{recursive:true});
    await pipeline(Readable.fromWeb(response.body),createWriteStream(part));
    if(!(await stat(part)).size)throw Error("empty file");
    await rename(part,destination);console.log("SAVED",pathname);
  }catch(error){await rm(part,{force:true}).catch(()=>{});console.error("FAILED",pathname,error.message);failed++;}
}
console.log(`${urls.size} WordPress URLs inspected; ${failed} failures.`);
if(failed)process.exitCode=1;
