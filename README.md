# 指尖练习室

从两根手指起步，循序练习多指打字。12 节课共 96 组练习，配有指法参考和网页预览。

[打开在线演示](https://johnhuasheng.github.io/project-gallery/play/fingertip-practice/) · [手机与电脑浏览](https://johnhuasheng.github.io/project-gallery/fingertip-practice/) · [作品目录](https://johnhuasheng.github.io/project-gallery/)

## 从这里开始

- [指法参考](https://github.com/johnhuasheng/fingertip-practice/tree/main/%E6%8C%87%E6%B3%95%E5%8F%82%E8%80%83)
- [练习引擎](https://github.com/johnhuasheng/fingertip-practice/blob/main/engine.js)
- [使用说明](https://github.com/johnhuasheng/fingertip-practice/blob/main/%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E.txt)

手机可查看项目介绍。在线操作建议使用电脑，部分交互依赖键盘、鼠标或 WebGL。

[MIT 许可](./LICENSE) · MIT 仅适用于 johnhuasheng 有权许可的原创程序代码。第三方代码、教程与示例、课程文档、数据、模型、硬件设计、字体和影音图片均保留各自权利及原许可。

---

## 原项目文档

# 指尖练习室

适合从每只手只用一根手指开始学习多指打字。当前包含 12 节课、每节 8 组，共 96 组练习。

本项目统一保存在 `C:\Users\HJK\Desktop\vibe coding作品\指尖练习室`。后续修改和新增文件均在这里进行。

## 打开网页

双击根目录的 `启动练习.cmd`，或用浏览器打开 `index.html`。普通使用无需 Node.js、Python、网络或服务器。详细指法和操作见 `使用说明.txt`。

## 文件位置

| 位置 | 内容 |
| --- | --- |
| 根目录 | 当前网页源码、启动入口和使用说明 |
| `工具/` | 课程检查、打包、本地预览脚本 |
| `预览/` | 原版和 96 组版网页截图 |
| `发布包/指尖练习室.zip` | 当前网页的可分发压缩包，先解压再打开 |
| `备份/` | 扩充前压缩包，以及从原工作区迁入的网页源码备份 |
| `指法参考/typing-finger-map.html` | 之前制作的独立交互式指法示意网页 |
| `AGENTS.md` | 后续维护时使用的目录约定 |
| `迁移清单.json` | 原文件位置、迁入位置和迁移时 SHA256；后续修改后哈希可能变化 |

## 维护工具

以下命令从项目根目录运行。检查脚本需要 Node.js；打包和预览脚本需要 Python。工具也可以从任意工作目录运行，默认定位到其所在项目。

```powershell
node .\工具\check-typing.cjs
python .\工具\package-typing.py
python .\工具\preview-typing.py
```

预览脚本启动后会输出实际的本机访问地址，按 Ctrl+C 结束。普通练习直接打开网页即可。

打包脚本只打包网页运行所需的六个文件，输出到项目内的 `发布包/指尖练习室.zip`，并检查压缩包内容与源码一致。
