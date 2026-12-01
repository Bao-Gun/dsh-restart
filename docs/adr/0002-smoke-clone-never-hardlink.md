# 冒烟克隆只用写时复制或整拷，绝不用硬链接

`src/server/clone.ts` 按平台给候选表：darwin 首选 `cp -c -R`（APFS clonefile），linux 首选 `cp --reflink=auto -R`（btrfs/xfs 真 CoW，ext4 静默退化成整拷），末项一律 `cp -R` 兜底。`scripts/install.mjs` 存同一张表，由 `test/clone.test.ts` 钉住两边一致。

理由是 `cp -al` / `ln` 会与真实 profile 共享 inode：试跑里写日志、写 auth、写会话都会落到线上 profile 上。这条约束是整轮预检「绝不动真实 profile」承诺的地基，所以宁可慢也不能错。

**Considered Options**: 硬链接（快，会写穿）；符号链接（同样写穿）。都放弃了。
