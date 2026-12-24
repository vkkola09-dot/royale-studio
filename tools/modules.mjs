import { createHash } from "node:crypto";
import ts from "typescript";
import {
  readFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
  writeFileSync,
  renameSync,
} from "node:fs";
import { resolve, posix } from "node:path";
import { zipSync, unzipSync } from "fflate";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { dirname } from "node:path";
import { unlinkSync } from "node:fs";
const inputs = new Set();
const text = (p) => {
  inputs.add(p);
  return readFileSync(p, "utf8");
};
const sheets = [
  "avatars.webp",
  "celestial.webp",
  "dynasty.webp",
  "editions.webp",
  "guardians.webp",
  "hosts.webp",
  "imperial.webp",
  "lounge.webp",
  "paradise.webp",
  "treasures.webp",
];

const sections = readdirSync("src/modules").filter((n) =>
  existsSync("src/modules/" + n + "/index.tsx"),
);
const routes = {
  welcome: "index",
  friends: "friends",
  login: "login",
  signup: "signup",
  settings: "settings",
  profile: "profile",
  lobby: "lobby",
};
const activities = {
  "daily-bonus": ["daily", "Daily Bonus"],
  challenges: ["challenges", "Challenges"],
  rankings: ["leaderboards", "Rankings"],
  "free-rewards": ["freechips", "Free Rewards"],
  invite: ["invite", "Invite & Earn"],
  "lucky-draw": ["lucky", "Lucky Draw"],
};
const output = resolve("../RoyaleStudio-Previews");

function demo(id) {
  const feature = "@/modules/" + id;
  const common =
    'import {toast} from "sonner"; const back=()=>toast("End of this section preview"); const props={onClose:back,open:back,notify:(s:string)=>toast(s)};';
  const wrap = (content) =>
    '<div className="stage-backdrop"><div className="stage"><div className="stage-inner studio">' +
    content +
    "</div></div></div>";
  if (id === "library")
    return (
      'import {Library, Player} from "' +
      feature +
      '";import {useLibrary} from "@/modules/library/shelf";export function Preview(){const s=useLibrary();return typeof s.view==="object"?<Player game={s.view} back={()=>s.show("library")}/>:<Library state={{...s,show:v=>{if(v==="lobby")back();else s.show(v)}}}/>}' +
      common
    );
  let imports, jsx;
  if (id === "themes")
    return 'import {Host,ThemePicker} from "@/themes";export function Preview(){return <main className="palace"><Host/><div className="entry"><ThemePicker/></div></main>}';
  if (id === "frames")
    return (
      'import {Frames} from "@/modules/frames";import {Court} from "@/components/lobby/Court";export function Preview(){return <Court kind="market" title="Frames" onClose={back}><div className="market-body"><Frames say={props.notify}/></div></Court>}' +
      common
    );
  if (id === "store" || id === "gifts") {
    const tag = id === "store" ? "Market" : "GiftGallery";
    imports = "import {" + tag + '} from "' + feature + '";';
    jsx =
      "<" +
      tag +
      " close={back} " +
      (id === "store"
        ? "FramePanel={()=> <p>Open the Frames module for the collection.</p>}"
        : "") +
      "/>";
  } else if (id === "rooms") {
    imports = 'import {GameTableModal} from "' + feature + '";';
    jsx = wrap('<GameTableModal game="rummy" {...props}/>');
  } else {
    const [kind, title] = activities[id];
    imports =
      'import Section from "' +
      feature +
      '";import {Court} from "@/components/lobby/Court";import {Branch} from "@/components/screens/Branch";';
    jsx = ["daily", "leaderboards", "challenges"].includes(kind)
      ? '<Court title="' +
        title +
        '" kind="' +
        kind +
        '" onClose={back}><div className="exhibit"><Section {...props}/></div></Court>'
      : '<Branch title="' +
        title +
        '" parent="More" back={back}><div className="ice"><Section {...props}/></div></Branch>';
  }
  return imports + common + "export function Preview(){return " + jsx + "}";
}
const outlets = `
import {GameModal} from './GameModal'
import type {ModalProps,ModalId} from './contracts'
import type {useLibrary} from '@/modules/library/shelf'
export type {ModalId}
export {useLibrary} from '@/modules/library/shelf'
function Boundary({close}:{close:()=>void}){return <GameModal title="Lobby preview" onClose={close}>Open this section in its own kit or in the full project.</GameModal>}
export const LobbyModal=(p:ModalProps&{modal:ModalId})=><Boundary close={p.onClose}/>
export const Extras=(p:ModalProps&{id:string,embedded:boolean})=><Boundary close={p.onClose}/>
export const Library=({state}:{state:ReturnType<typeof useLibrary>})=><button onClick={()=>state.show("lobby")}>Library preview is separate · Return to lobby</button>
export const Player=({back}:{game:unknown,back:()=>void})=><button onClick={back}>Return to lobby</button>
`;
// The preview resolver supplies offline vector stand-ins only when the original sheets are absent.
const artwork = `
import {existsSync} from 'node:fs'
function previewArt(){
 return {name:'section-art',enforce:'pre',transform(source,id){
 if(!id.endsWith('.css'))return
 return source.replace(/assets[/]([a-z0-9-]+)[.]webp/g,(path,n)=>existsSync(resolve('src/assets',n+'.webp'))?path:'assets/'+n+'.svg')
 },resolveId(id){
 const name=id.split('/').pop()
 if(!name.endsWith('.webp')||!id.includes('assets/'))return
 const file=resolve('src/assets',name)
 if(existsSync(file))return file
 return resolve('src/assets',name.replace('.webp','.svg'))
 }}
}
`;
function sheet(n) {
  const cols =
    n === "hosts"
      ? 3
      : n === "avatars"
        ? 5
        : ["treasures", "editions", "dynasty"].includes(n)
          ? 4
          : 5;
  const rows = n === "hosts" ? 1 : ["avatars", "dynasty"].includes(n) ? 3 : cols;
  const frame = !["treasures", "editions", "hosts", "avatars"].includes(n);
  let body = "";
  for (let i = 0; i < cols * rows; i++) {
    const color = ["#4e74ab", "#288983", "#9f4c69", "#644fa5", "#985321"][i % 5];
    const symbol =
      n === "avatars" || n === "hosts"
        ? '<circle cy="-10" r="14" fill="#fff1c0"/><path d="M-25 24 Q0 -13 25 24" fill="#fff1c0"/>'
        : '<text text-anchor="middle" y="10" font-family="serif" font-size="30" fill="#ffe395">' +
          ["✦", "♠", "♥", "♣", "♦"][i % 5] +
          "</text>";
    body +=
      '<g transform="translate(' +
      (50 + (i % cols) * 100) +
      " " +
      (50 + Math.floor(i / cols) * 100) +
      ')"><circle r="39" fill="' +
      (frame ? "none" : color) +
      '" stroke="#ffc773" stroke-width="4"/>' +
      (frame ? "" : symbol) +
      "</g>";
  }
  if (n === "lounge")
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><radialGradient id="g"><stop stop-color="#28527d"/><stop offset="1" stop-color="#051329"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>';
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    cols * 100 +
    " " +
    rows * 100 +
    '">' +
    body +
    "</svg>"
  );
}
function prepare(id) {
  inputs.clear();
  const route = routes[id] || "index",
    start = route === "index" ? "/" : "/" + route;
  const files = {};
  const put = (p, s) => (files[p] = Buffer.from(s));
  const pkg = JSON.parse(text("package.json"));
  pkg.section = id;
  pkg.scripts = {
    dev: "vite",
    check: "tsc --noEmit",
    build: "vite build",
    preview: "vite preview",
    export: "npm run check && node tools/export.mjs",
  };
  put("package.json", JSON.stringify(pkg, null, 2));
  for (const p of [
    "AGENTS.md",
    "THIRD_PARTY.txt",
    "package-lock.json",
    "tsconfig.json",
    "index.html",
    "tools/export.mjs",
    "src/assets/crest.svg",
  ]) {
    inputs.add(p);
    put(p, readFileSync(p));
  }
  put(
    "vite.config.mjs",
    (
      artwork + text("vite.config.mjs").replace("plugins: [", "plugins: [previewArt(), ")
    ).replaceAll("resolve(", "resolve(import.meta.dirname, "),
  );
  for (const name of sheets)
    put("src/assets/" + name.replace(".webp", ".svg"), sheet(name.slice(0, -5)));
  put(
    "README.md",
    "# " +
      id +
      " development kit\n\nRun npm ci once and npm run dev to preview. Only edit src/modules/" +
      id +
      "/. This kit uses a small preview shell. Links to other sections stop at the boundary. Preview art is symbolic. Copy the master src/assets WebP files into src/assets for exact artwork.\n\nRun npm run export to create " +
      id +
      "-update.zip. Review the update and run npm run apply:section -- path/to/update.zip from the master. Never copy the kit shell or preview artwork over the master. Keep section.json unchanged. Handle renames and deletions explicitly. Run npm run release in the master to test and rebuild.\n",
  );
  put(
    "AGENTS.md",
    text("AGENTS.md") +
      "\n## Isolated development\nEdit only src/modules/" +
      id +
      "/. Keep the shell, shared services, assets and build configuration unchanged. Run npm run export to deliver just this section.\n",
  );
  const overrides = {
    "main.tsx":
      'if(!location.hash||location.hash==="#/")location.hash="#' +
      start +
      '";\n' +
      text("main.tsx"),
    "src/components/lobby/outlets.tsx": undefined,
  };
  if (id === "lobby") overrides["src/components/lobby/outlets.tsx"] = outlets;
  for (const r of Object.values(routes)) {
    const file = "src/routes/" + r + ".tsx";
    const path = r === "index" ? "/" : "/" + r;
    if (route === r) {
      if (!routes[id])
        overrides[file] =
          'import {createFileRoute} from "@tanstack/react-router";import {Preview} from "../Preview";export const Route=createFileRoute("/")({component:Preview});';
    } else
      overrides[file] =
        'import {createFileRoute} from "@tanstack/react-router";export const Route=createFileRoute("' +
        path +
        '")({component:()=> <main style={{padding:40,color:"white"}}>This page is outside the ' +
        id +
        ' preview. <a style={{textDecoration:"underline"}} href="#' +
        start +
        '">Return to ' +
        id +
        "</a></main>});";
  }
  if (!routes[id]) overrides["src/Preview.tsx"] = demo(id);
  function include(file) {
    if (files[file]) return;
    if (file.startsWith("src/modules/") && file.endsWith("/index.tsx"))
      assert(
        file.startsWith("src/modules/" + id + "/") || file === "src/modules/themes/index.tsx",
        "Unexpected screen dependency: " + file,
      );
    const src = overrides[file] ?? text(file);
    put(file, src);
    if (file.endsWith(".css")) return;
    for (const dep of ts.preProcessFile(src, true, true).importedFiles) {
      const n = dep.fileName;
      if (!(n.startsWith(".") || n.startsWith("@/")) || n.endsWith(".webp")) continue;
      const base = n.startsWith("@/") ? "src/" + n.slice(2) : posix.join(posix.dirname(file), n);
      const child = ["", ".tsx", ".ts", "/index.tsx", "/index.ts"]
        .map((ext) => base + ext)
        .find((p) => overrides[p] !== undefined || (/\.(tsx?|css)$/.test(p) && existsSync(p)));
      assert(child, "Missing " + n + " from " + file);
      include(child);
    }
  }
  include("main.tsx");
  // Keep unimported module-local tests and supporting files too.
  function local(dir) {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const f = dir + "/" + item.name;
      if (item.isDirectory()) local(f);
      else if (item.isFile() && /\.(tsx?|css|svg|json|webp)$/.test(f)) put(f, readFileSync(f));
    }
  }
  local("src/modules/" + id);
  const base = Object.fromEntries(
    Object.entries(files)
      .filter(([p]) => p.startsWith("src/modules/" + id + "/"))
      .map(([p, b]) => [p, createHash("sha256").update(b).digest("hex")]),
  );
  put("section.json", JSON.stringify({ id, base }, null, 2));
  return files;
}
function build(id) {
  mkdirSync(output, { recursive: true });
  const files = prepare(id);
  const zip = zipSync(files, { level: 6, mtime: new Date(2024, 0, 1) });
  const checked = unzipSync(zip);
  for (const [name, data] of Object.entries(files)) assert(data.equals(checked[name]));
  const file = resolve(output, id + ".zip");
  if (!existsSync(file) || !readFileSync(file).equals(zip)) {
    writeFileSync(file + ".tmp", zip);
    renameSync(file + ".tmp", file);
  }
  console.log(id, zip.length);
}
function manifest() {
  const modules = {};
  for (const id of sections) {
    prepare(id);
    const path = "src/modules/" + id + "/";
    modules[id] = { path, dependencies: [...inputs].filter((f) => !f.startsWith(path)).sort() };
  }
  const shared = [
    "tools/modules.mjs",
    ...modules.friends.dependencies.filter((f) =>
      sections.every((id) => modules[id].dependencies.includes(f)),
    ),
  ];
  for (const section of Object.values(modules))
    section.dependencies = section.dependencies.filter((f) => !shared.includes(f));
  writeFileSync(
    "MODULES.json",
    JSON.stringify({ branch: "review", shared, modules }, null, 2) + "\n",
  );
}
async function preview(id, buildOnly) {
  const root = resolve(".preview", id);
  const files = prepare(id);
  for (const name of sheets) {
    const file = "src/assets/" + name;
    if (existsSync(file)) files[file] = readFileSync(file);
  }
  function save(p, bytes) {
    const dest = resolve(root, p);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, bytes);
  }
  function clearOld(dir) {
    if (!existsSync(dir)) return;
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const f = dir + "/" + item.name;
      if (item.isDirectory()) clearOld(f);
      else if (
        item.isFile() &&
        !Object.hasOwn(files, posix.relative(root.replaceAll("\\", "/"), f.replaceAll("\\", "/")))
      )
        unlinkSync(f);
    }
  }
  clearOld(resolve(root, "src"));
  for (const [p, b] of Object.entries(files)) save(p, b);
  console.log(
    "Preview",
    id,
    "•",
    sheets.every((n) => existsSync("src/assets/" + n)) ? "Original artwork" : "Lightweight artwork",
  );
  if (buildOnly) {
    execFileSync(process.execPath, [resolve("node_modules/typescript/bin/tsc"), "--noEmit"], {
      cwd: root,
      stdio: "inherit",
    });
    execFileSync(process.execPath, [resolve("node_modules/vite/bin/vite.js"), "build"], {
      cwd: root,
      stdio: "inherit",
    });
    console.log(resolve(root, "dist/index.html"));
    return;
  }
  const source = resolve("src/modules", id);
  const { createServer } = await import("vite");
  const server = await createServer({
    root,
    server: { host: "127.0.0.1", fs: { allow: [root, resolve("node_modules")] } },
  });
  server.watcher.add(source);
  server.watcher.on("all", (event, file) => {
    if (!["add", "change", "unlink"].includes(event) || !resolve(file).startsWith(source + sep))
      return;
    const path = relative(process.cwd(), file);
    if (!/\.(tsx?|css|json|svg|webp)$/.test(path)) return;
    const target = resolve(root, path);
    if (event === "unlink") {
      if (existsSync(target)) unlinkSync(target);
    } else save(path, readFileSync(file));
  });
  await server.listen();
  server.printUrls();
}
import { relative, sep } from "node:path";
const [mode, id] = process.argv.slice(2);
if (mode === "--manifest") manifest();
else if (mode === "--live" || mode === "--build") {
  assert(sections.includes(id), "Provide a checked-out module name");
  await preview(id, mode === "--build");
} else
  for (const name of mode ? process.argv.slice(2) : sections) {
    assert(sections.includes(name), "Unknown section " + name);
    build(name);
  }
