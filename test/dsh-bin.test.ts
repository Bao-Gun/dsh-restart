import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { afterEach, describe, expect, it } from 'vitest'

import { formatDshCommand, resolveDshCommand } from '../src/server/dsh-bin'

describe('resolveDshCommand', () => {
  let root = ''

  afterEach(() => {
    if (root !== '') rmSync(root, { recursive: true, force: true })
    root = ''
  })

  /** 造一个假宿主包：<root>/package.json + <root>/lib/bin.js，返回入口路径。 */
  function fakeHostEntry(packageName: string): string {
    root = mkdtempSync(join(tmpdir(), 'dsh-bin-'))
    mkdirSync(join(root, 'lib'), { recursive: true })
    writeFileSync(join(root, 'package.json'), JSON.stringify({ name: packageName }))
    const entry = join(root, 'lib', 'bin.js')
    writeFileSync(entry, '')
    return entry
  }

  it('显式 DSH_RESTART_DSH_BIN 优先于一切推断', () => {
    const entry = fakeHostEntry('@deepseek-ai/dsh')
    expect(resolveDshCommand({ DSH_RESTART_DSH_BIN: '/opt/bin/dsh-x' }, ['node', entry], '/custom/node')).toEqual({
      command: '/opt/bin/dsh-x',
      args: [],
    })
  })

  it('空白的 DSH_RESTART_DSH_BIN 视为没设', () => {
    const entry = fakeHostEntry('@deepseek-ai/dsh')
    expect(resolveDshCommand({ DSH_RESTART_DSH_BIN: '  ' }, ['node', entry], '/custom/node')).toEqual({
      command: '/custom/node',
      args: [entry],
    })
  })

  it('宿主入口是 @deepseek-ai/dsh 时用当前 node + 入口，不碰 PATH', () => {
    const entry = fakeHostEntry('@deepseek-ai/dsh')
    expect(resolveDshCommand({}, ['node', entry], '/custom/node')).toEqual({ command: '/custom/node', args: [entry] })
  })

  it('入口不是 dsh 包（如 vitest）时退回 PATH 里的 dsh', () => {
    const entry = fakeHostEntry('vitest')
    expect(resolveDshCommand({}, ['node', entry], '/custom/node')).toEqual({ command: 'dsh', args: [] })
  })

  it('入口文件不存在时退回 PATH 里的 dsh', () => {
    expect(resolveDshCommand({}, ['node', '/nope/lib/bin.js'], '/custom/node')).toEqual({ command: 'dsh', args: [] })
  })

  it('没有 argv[1] 时退回 PATH 里的 dsh', () => {
    expect(resolveDshCommand({}, ['node'], '/custom/node')).toEqual({ command: 'dsh', args: [] })
  })

  it('formatDshCommand 把入口一起展示，报错文案不丢信息', () => {
    expect(formatDshCommand({ command: '/custom/node', args: ['/x/lib/bin.js'] })).toBe('/custom/node /x/lib/bin.js')
  })
  it('被重启污染的环境：BIN 是 node 且有 ENTRY 时拼成 node + 入口', () => {
    expect(
      resolveDshCommand(
        { DSH_RESTART_DSH_BIN: '/opt/node', DSH_RESTART_DSH_ENTRY: '/dsh/lib/bin.js' },
        ['node', '/other'],
        '/custom/node',
      ),
    ).toEqual({ command: '/opt/node', args: ['/dsh/lib/bin.js'] })
  })

  it('BIN 不是 node 时不吃 ENTRY（避免把旧参数拼给真正的 dsh）', () => {
    expect(
      resolveDshCommand(
        { DSH_RESTART_DSH_BIN: '/opt/bin/dsh-x', DSH_RESTART_DSH_ENTRY: '/dsh/lib/bin.js' },
        ['node', '/other'],
        '/custom/node',
      ),
    ).toEqual({ command: '/opt/bin/dsh-x', args: [] })
  })

})
