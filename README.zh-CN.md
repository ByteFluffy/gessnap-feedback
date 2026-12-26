# GesSnap — Mac 窗口管理、分屏与手势反馈

[English](README.md) · **简体中文**

GesSnap 是一款 Mac 窗口管理工具，支持拖拽分屏、鼠标手势和触控板手势。你可以给每台外接显示器单独选布局，移动一个窗口或一次排列多个窗口。这里提供安装包、使用指南和公开反馈渠道。GesSnap 是闭源软件。

**[从 GitHub 下载最新版 GesSnap](https://github.com/ByteFluffy/gessnap-feedback/releases/latest)** · [版本记录](https://gessnap.com/changelog/)

GesSnap 支持 macOS 13 及以上版本的 Apple 芯片和 Intel Mac。正式安装包使用 Developer ID 签名，已通过 Apple 公证。[安装与权限指南](https://gessnap.com/guide/)

**Build 162 · [保存当前桌面布局](docs/guide.zh-CN.md#保存当前桌面布局)**。有个人许可时，摆好窗口就能保存为布局，加入顶部快捷条后可一键排列。想边写边看参考资料，可[置顶单个窗口的只读预览](docs/guide.zh-CN.md#置顶窗口预览)。

**Build 153 · [iCloud 备份](docs/guide.zh-CN.md#通过-icloud-备份与恢复)**。换 Mac 时按分类备份设置，预览后再恢复。手势分屏后可[选窗补位](docs/guide.zh-CN.md#手势分屏后选窗补位)，恢复工作流遇到窗口不匹配时也可选窗继续。

**Build 149 · [手势速查](docs/guide.zh-CN.md#手势速查)**。快速连按两次同一侧的 ⌘，查找当前应用的手势。新手引导可按设备启用分屏手势，开启自由拖窗后还能联动缩放或交换相邻窗口。

**Build 144 · [窗口工作流](docs/guide.zh-CN.md#窗口工作流)**。有了个人许可，在家用笔记本屏幕，到工位接上显示器，同一个手势就能恢复各自的窗口排列。

**Build 126 新增[自由拖窗与缩放](docs/guide.zh-CN.md#自由拖窗与缩放)**。按住 Option + Command，在窗口内任意位置左键拖动来移动，右键拖动来缩放。免费使用。

**Build 119 新增[边角触发](docs/guide.zh-CN.md#在屏幕边缘调音量和亮度)**。在屏幕右边缘滚动调音量，左边缘滚动调亮度。全局规则免费，个人许可可为不同应用单独设置操作。

**Build 111 新增[滚轮设置](docs/guide.zh-CN.md#单独设置鼠标滚轮)**。可以只反转鼠标滚轮方向，保留触控板的滚动习惯。全局设置免费，个人许可支持按应用调整。

## Mac 怎么拖拽分屏？

在「设置 → 布局与桌面」选择显示器和布局。要移动一个窗口，请按「通用 → 拖动吸附」的设置按住触发键，拖动窗口标题栏到高亮分区。要一次移动多个已打开的窗口，请点「排列窗口」。

- [用户指南](docs/guide.zh-CN.md)介绍鼠标与触控板手势、快捷键、多屏布局、本地备份和 iCloud 换机。
- [常见问题](docs/faq.zh-CN.md)解答拖拽分屏没反应、触控板手势冲突、换机解绑等问题。
- [多屏工作流示例](https://gessnap.com/workflows/)介绍如何在不同屏幕间安排应用窗口。

## 获取帮助

请先[搜索现有问题](https://github.com/ByteFluffy/gessnap-feedback/issues)。如果有人遇到相同问题，可以在原帖补充你的版本号和复现条件。中英文反馈都可以。

| 遇到的情况 | 联系方式 |
| --- | --- |
| 功能异常、卡顿或崩溃 | [报告问题](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=bug_report.yml) |
| 不清楚某个设置或操作 | [使用咨询](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=question.yml) |
| 希望增加功能或改善操作 | [提交建议](https://github.com/ByteFluffy/gessnap-feedback/issues/new?template=feature_request.yml) |
| 订单、找回密钥或旧 Mac 无法访问 | [私下联系支持](mailto:support@gessnap.com) |
| 安全漏洞或隐私问题 | [私下报告](SECURITY.md) |

报告问题时，请写明「设置 → 通用 → 软件更新」里的版本和构建号、macOS 版本、出问题的应用和最短复现步骤。手势问题请写清设备和触发方式，多屏问题请说明希望窗口移动到哪块屏幕。

**公开问题和附件任何人都能看到。** 截图前请遮挡姓名、窗口标题、文件路径和私人网址。请勿上传许可密钥、付款凭证、订单号或完整配置文件。

[官网](https://gessnap.com/) · [隐私政策](https://gessnap.com/privacy/) · [使用条款与退款](https://gessnap.com/terms/)
