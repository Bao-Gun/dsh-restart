# 重启由脱离的 helper 执行，受理进程先回 202 再死

路由收到重启请求后立刻回 202，等响应真的落到 socket（`finish` / `close` 事件），才派生 `detached + stdio:ignore` 的 `lib/helper.js`。helper 拿 `restart.lock`，先试 `dsh-daemon restart`，端口没回来就 SIGTERM 旧 web 再自己拉起。

理由：重启会掐掉受理请求的那个进程，本进程拿不到任何结果，也无法保证 daemon 被暂停或没装时能起来。固定延时赌响应已落盘不行——负载高时会丢。

**Considered Options**: 本进程直接杀自己再靠 daemon 拉起。放弃了，因为 daemon 可能被暂停或没装，那时界面全无、只能终端救。
