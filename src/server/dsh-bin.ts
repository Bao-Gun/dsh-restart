/**
 * 决定用哪条命令跑 dsh 子进程（快检 A 的 dump-config、冒烟试跑、helper 自拉起共用）。
 *
 * 背景：dsh web 常见由 launchd / watchdog 拉起，那种进程的 PATH 通常只有
 * `<node-keg>/bin:/usr/bin:/bin:...`，没有 `/opt/homebrew/bin`。此时裸 `dsh`
 * 直接 ENOENT，但宿主自己就是 dsh——`process.argv[1]` 指向
 * `<dsh 包根>/lib/bin.js`。所以优先复用当前 node + 宿主入口，完全不碰 PATH。
 */
import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'

/** 可直接 spawn 的命令：command 是程序，args 是放在最前面的参数。 */
export interface DshCommand {
  command: string
  args: string[]
}

const DSH_PACKAGE = '@deepseek-ai/dsh'

/** 显式命令是不是 node 本体（只有它才吃「入口脚本」这个前置参数）。 */
function isNodeExecutable(command: string): boolean {
  return /^node(\.exe)?$/i.test(basename(command))
}

/**
 * 入口文件（<dsh 包根>/lib/bin.js）的同层 package.json 是不是 dsh 本体。
 * 只认包名，避免把 vitest、node 脚本之类的 argv[1] 误当成 dsh。
 */
function isHostDshEntry(entry: string): boolean {
  if (!existsSync(entry)) return false
  try {
    const manifest = JSON.parse(readFileSync(join(dirname(entry), '..', 'package.json'), 'utf8')) as {
      name?: unknown
    }
    return manifest.name === DSH_PACKAGE
  } catch {
    return false
  }
}

/**
 * 优先级：
 * 1. DSH_RESTART_DSH_BIN 显式指定（老接口，空字符串/空白视为没设）；
 * 2. 宿主入口是 @deepseek-ai/dsh → process.execPath + 入口脚本；
 * 3. 退回 PATH 里的 dsh。
 */
export function resolveDshCommand(
  env: NodeJS.ProcessEnv = process.env,
  argv: string[] = process.argv,
  execPath: string = process.execPath,
): DshCommand {
  const explicit = env.DSH_RESTART_DSH_BIN?.trim()
  if (explicit !== undefined && explicit !== '') {
    // 重启 helper 的环境会被 dsh-daemon 原样带给新 web，于是这里可能同时看到
    // 「node 路径 + 入口脚本」这一对：认得它，别把 node 当成 dsh 去跑 --profile。
    const entry = env.DSH_RESTART_DSH_ENTRY?.trim()
    if (entry !== undefined && entry !== '' && isNodeExecutable(explicit)) {
      return { command: explicit, args: [entry] }
    }
    return { command: explicit, args: [] }
  }

  const entry = argv[1]
  if (entry !== undefined && isHostDshEntry(entry)) return { command: execPath, args: [entry] }

  return { command: 'dsh', args: [] }
}

/** 报错/展示用：命令与前置参数拼成一条，别在文案里丢掉入口。 */
export function formatDshCommand(dsh: DshCommand): string {
  return [dsh.command, ...dsh.args].join(' ')
}
