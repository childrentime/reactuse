---
title: 赞助 ReactUse
sidebar_label: 赞助支持
description: "赞助 ReactUse——让你的产品出现在每月安装 @reactuses/core 超过 160 万次的 React 开发者面前。金、银、铜三档赞助，README 与官网 logo 展示位。"
---
# 赞助 ReactUse

ReactUse 免费、以 Unlicense 释入公有领域，由维护者利用业余时间维护。赞助不仅支撑着 100+ hooks 的持续维护、SSR 兼容与交互式文档，也是把你的产品直接呈现给一线 React 开发者的最有效方式。

## 为什么值得赞助

- [`@reactuses/core`](https://www.npmjs.com/package/@reactuses/core) **每月 npm 安装量超过 <span id="live-npm-dl">160 万</span>次**——你的 logo 会出现在开发者正在写代码的那一刻
- **100+ 生产可用的 hooks**，拼多多、Shopee、携程等公司在生产环境使用
- **reactuse.com 每月出现在 10 万+ 次 Google 搜索中**——文档是开发者反复查阅的日常参考，不是一次性流量
- **纯开发者受众**：看到你 logo 的人，正是天天为团队选型库、工具和基础设施的人

## 赞助档位

| 档位 | 每月 | 你将获得 |
| --- | --- | --- |
| 🥇 **金牌赞助** | $500 | 大尺寸 logo + 链接，置于 **GitHub README 顶部**及本页。付费档位中的最高位置，曝光最大化。 |
| 🥈 **银牌赞助** | $150 | 中尺寸 logo + 链接，展示于 GitHub README 及本页。 |
| 🥉 **铜牌赞助** | $50 | 小尺寸 logo + 链接，展示于 GitHub README 及本页。 |
| ☕ **支持者** | $5 | 你的名字列在本页 + 我们真诚的感谢。 |

所有档位均通过 [**GitHub Sponsors**](https://github.com/sponsors/childrentime) 结算——发票由 GitHub 开具，多数公司无需走采购流程即可报销。随时可取消。

**logo 会在赞助后 48 小时内上线**——README 和本页同步展示，亮色 / 暗色模式都会适配。

## 当前赞助商

<p align="center"><sub>💎 &nbsp;特别赞助</sub></p>

<table align="center">
  <tr>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6760214754"><img src="https://cenno.app/icons/icon-192.png" alt="账本本 Cenno——iPhone 与 iPad 记账" width="80"></a><br>
      <a href="https://cenno.app/zh/"><b>账本本 Cenno</b></a><br>
      <sub>iPhone 与 iPad 记账——没有账号、没有服务器、没有广告。App Store 免费下载。</sub>
    </td>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6803985536"><img src="https://hintlib.com/icons/apple-touch-icon.png" alt="Unscript 脱稿——英语口语练习" width="80"></a><br>
      <a href="https://hintlib.com/zh/"><b>Unscript 脱稿</b></a><br>
      <sub>iPhone 英语口语练习——同一段对话练四遍，台词一次比一次少。语音识别不出手机。App Store 免费下载。</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6812938877"><img src="https://fogaway.pages.dev/icons/apple-touch-icon.png" alt="拨雾 FogAway——iPhone 迷雾探索地图" width="80"></a><br>
      <a href="https://fogaway.pages.dev/zh/"><b>拨雾 FogAway</b></a><br>
      <sub>走过的地方从迷雾中揭开，自动记录路线，回看每天的足迹。轨迹保存在手机本地。已上架 App Store。</sub>
    </td>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6831279998"><img src="https://raw.githubusercontent.com/childrentime/childrentime/main/assets/wordloom.jpg" alt="Wordloom——英语单词拼写与主动回忆练习" width="80"></a><br>
      <a href="https://wordloom-app.pages.dev/"><b>Wordloom</b></a><br>
      <sub>iPhone 与网页端英语单词练习——以看词拼写、听音拼写和词义回忆练熟单词，结合双语例句与英美发音。已上架 App Store。</sub>
    </td>
  </tr>
</table>

🥇 金牌、🥈 银牌、🥉 铜牌展示位目前**全部空缺**——第一位金牌赞助商将获得这个每周被数千名开发者看到的 README 中付费档位的最高位置。

## 如何赞助

- **按月赞助（公司或个人）：** [github.com/sponsors/childrentime](https://github.com/sponsors/childrentime)
- **一次性支持：** [Buy me a coffee](https://www.buymeacoffee.com/lianwenwu)，或在 GitHub Sponsors 选择一次性金额
- **定制合作**（其他展示位置、直接开票、长期合作）：发邮件至 [wul55267@gmail.com](mailto:wul55267@gmail.com)——48 小时内回复

## 赞助资金的去向

赞助将直接用于维护工作：修复 bug 与审查 PR、保持每个 hook 兼容新版 React 与浏览器、编写测试与交互式文档，以及支付基础设施费用（CI、搜索、托管）。没有中间环节——100% 投入开发。

感谢你让开源可持续。🥰

<script>
// 实时安装量（API 不可达时回退到上文的静态数字）
fetch("https://api.npmjs.org/downloads/point/last-month/@reactuses/core")
  .then(function (r) { return r.json(); })
  .then(function (d) {
    var el = document.getElementById("live-npm-dl");
    if (el && d && d.downloads) el.textContent = Math.round(d.downloads / 10000) + " 万";
  })
  .catch(function () {});
</script>
