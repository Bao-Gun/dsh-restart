# 不为压掉浏览器新标签页而伪造 SSH 会话

重启时派生 `dsh-daemon` 只带 `DSH_DAEMON_OPEN_BROWSER=0`，不再塞假 `SSH_CONNECTION`。旧 daemon 上多开一个标签页是可接受代价，页面仍由弹窗自己 `location.reload()` 刷新。

理由：那条假哨兵会跟着 daemon 重新 exec 进 dsh web 的 env，DSH 的 `launchedThroughSsh()` 只判非空，于是重启出来的实例被当成远程会话，`/open-in-app/apps` 永远返回空表（issue #4）。用一次「多开一个标签页」换掉一个「静默功能缺失」，划算。

**Considered Options**: 继续伪造 `SSH_CONNECTION` 并顺手压掉新标签页（当时就是这么做的）。放弃了，理由见上。
