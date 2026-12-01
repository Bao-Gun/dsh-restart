# 走索引安装：产物进 git，索引钉 commit

插件市场按 commit 取「仓库内容」，装的人机器上没有构建步骤，所以 `lib/index.js`、`lib/client.js`、`lib/helper.js` 三份产物必须进 git（只放掉 sourcemap）。`site/index.json` 由 `scripts/build-index.mjs` 从 `package.json` + git HEAD 生成，每条钉住一个发布提交。`scripts/check-index.mjs` 在 `check.sh` ⑥ 里验版本号、commit、产物三样一致。

理由：索引指向旧提交时，市场 UI 上看起来一切正常，装下来却是旧代码——这是唯一一种「所有检查都绿但用户拿到坏东西」的失败，只能靠脚本挡。

**Considered Options**: 装的时候现构建（要 devDependencies 和网络）。放弃了，因为目标机器（NAS）上不可靠。
