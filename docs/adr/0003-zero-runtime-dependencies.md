# 运行期零第三方依赖，宿主包全部 external

插件入口与 helper 只用 `node:` 内置模块；`@deepseek-ai/*` 一律 external，运行时从 dsh 安装根的 `node_modules` 里 `createRequire` 解析。`check.sh` ④ 会在 `lib/index.js` 里 grep 对 `@deepseek-ai/*` 的 import/require，出现即判红。

理由有两条。其一，profile 的 `node_modules` 里没有官方包，静态 import 会在加载期就失败。其二，把 `@deepseek-ai/*` 打进产物会让 `getDshRuntimeVersion()` 读回插件自己的版本，兼容性判定直接失去意义。

**Considered Options**: 打包宿主包换「体积小、无外部依赖」。放弃了，理由是上面第二条。
