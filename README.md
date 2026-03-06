<div align="center">
  <img src="./media/icon.png" alt="Reson's Algo Judge" width="96" height="96" />
  <h1>Reson's Algo Judge</h1>
  <p>A personal VS Code extension for judging C++ algorithm solutions with Moonshot / Kimi-compatible APIs.</p>
  <p>一个面向个人算法刷题工作流的 VS Code 插件，用于调用 Moonshot / Kimi 兼容接口完成 C++ 解法评审。</p>
</div>

<div align="center">
  <a href="#english"><strong>English</strong></a>
  &nbsp;|&nbsp;
  <a href="#中文"><strong>中文</strong></a>
</div>

---

## English

### Overview

`Reson's Algo Judge` reads the active saved `.cpp` file, sends it to a configurable AI API, and writes a sibling Markdown report such as `two_sum.cpp -> two_sum.md`.

The built-in prompt treats the model as an `Algorithm Judge` and focuses on:

- verdict and correctness
- representative test cases
- time and space complexity
- actionable optimization advice

### Features

- Command Palette command: `Reson Judge: Judge Current C++ File`
- Secure API key storage through VS Code `SecretStorage`
- Editor title button and context menu entry for C++ files
- Fixed Markdown output structure for fast review
- Personal `.vsix` packaging for install-and-use workflows

### Output Structure

```md
## Verdict
## Why
## Test Cases Checked
## Complexity
## Optimization Suggestions
```

### Installation

#### Option 1: Development Mode

```bash
npm install
npm run compile
```

Open the folder in VS Code and press `F5` to start an `Extension Development Host`.

#### Option 2: Package as a VSIX

```bash
npm install
npm run package:vsix
```

Then install the generated `.vsix`:

1. Open the Extensions view in VS Code.
2. Click `...` in the top-right corner.
3. Choose `Install from VSIX...`
4. Select the generated package.

### Configuration

Default settings:

| Setting | Default | Description |
| --- | --- | --- |
| `aiReview.apiBaseUrl` | `https://api.moonshot.cn/v1/chat/completions` | Chat completions endpoint |
| `aiReview.model` | `moonshot-v1-8k` | Model name |
| `aiReview.timeoutMs` | `60000` | Request timeout in milliseconds |
| `aiReview.outputLanguage` | `zh-CN` | Output language |
| `aiReview.skipOverwriteConfirm` | `false` | Skip overwrite confirmation |

Recommended example:

```json
{
  "aiReview.apiBaseUrl": "https://api.moonshot.cn/v1/chat/completions",
  "aiReview.model": "moonshot-v1-8k",
  "aiReview.timeoutMs": 60000,
  "aiReview.outputLanguage": "zh-CN",
  "aiReview.skipOverwriteConfirm": false
}
```

### API Key Persistence

The API key is stored with VS Code `SecretStorage`, not in `settings.json`.

That means:

- it persists across different workspaces on the same machine
- you only need to set it once per VS Code profile / installation
- changing the key overwrites the previous one under the same secret entry

### Usage

1. Run `Reson Judge: Save API Key`
2. Paste your Moonshot / Kimi API key
3. Open a saved `.cpp` file
4. Run `Reson Judge: Judge Current C++ File`
5. Confirm overwrite if the sibling Markdown file already exists

The extension will read the current source, call the API, generate the report, save it next to the source file, and open the Markdown automatically.

### Commands

| Command | Description |
| --- | --- |
| `Reson Judge: Judge Current C++ File` | Judge the active C++ file |
| `Reson Judge: Save API Key` | Save the API key into VS Code SecretStorage |

### Development

```bash
npm install
npm run compile
npm test
```

### Notes

- The current file must be a saved C++ source file.
- If the AI response is incomplete, the extension falls back to a safe Markdown skeleton.
- This project is designed as a personal utility first, but can be packaged and reused like a normal extension.

---

## 中文

### 简介

`Reson's Algo Judge` 会读取当前已保存的 `.cpp` 文件，调用可配置的 AI 接口，并在同目录生成评审结果，例如 `two_sum.cpp -> two_sum.md`。

插件内置的提示词将模型视为 `Algorithm Judge`，重点关注：

- 结论与正确性判断
- 代表性测试用例
- 时间复杂度与空间复杂度
- 可执行的优化建议

### 功能特性

- 命令面板命令：`Reson Judge: Judge Current C++ File`
- 使用 VS Code `SecretStorage` 安全保存 API Key
- 在 C++ 文件中显示标题栏按钮和右键菜单入口
- 固定 Markdown 输出结构，方便快速审阅
- 支持打包为个人自用 `.vsix` 插件

### 输出结构

```md
## Verdict
## Why
## Test Cases Checked
## Complexity
## Optimization Suggestions
```

### 安装方式

#### 方式一：本地调试运行

```bash
npm install
npm run compile
```

然后用 VS Code 打开项目目录，按 `F5` 启动 `Extension Development Host`。

#### 方式二：打包成 VSIX 插件

```bash
npm install
npm run package:vsix
```

随后在 VS Code 中安装生成的 `.vsix`：

1. 打开扩展面板
2. 点击右上角 `...`
3. 选择 `Install from VSIX...`
4. 选中生成的安装包

### 配置项

默认配置如下：

| 配置项 | 默认值 | 说明 |
| --- | --- | --- |
| `aiReview.apiBaseUrl` | `https://api.moonshot.cn/v1/chat/completions` | Chat Completions 接口地址 |
| `aiReview.model` | `moonshot-v1-8k` | 使用的模型名 |
| `aiReview.timeoutMs` | `60000` | 请求超时时间，单位毫秒 |
| `aiReview.outputLanguage` | `zh-CN` | 输出语言 |
| `aiReview.skipOverwriteConfirm` | `false` | 是否跳过覆盖确认 |

推荐配置示例：

```json
{
  "aiReview.apiBaseUrl": "https://api.moonshot.cn/v1/chat/completions",
  "aiReview.model": "moonshot-v1-8k",
  "aiReview.timeoutMs": 60000,
  "aiReview.outputLanguage": "zh-CN",
  "aiReview.skipOverwriteConfirm": false
}
```

### API Key 持久化

API Key 使用 VS Code `SecretStorage` 存储，不会写入 `settings.json`。

这意味着：

- 在同一台机器上的不同工作区之间可以复用
- 同一个 VS Code 配置环境里通常只需要设置一次
- 重新设置新 key 时，会覆盖旧 key，不会并存多个

### 使用方法

1. 执行 `Reson Judge: Save API Key`
2. 粘贴你的 Moonshot / Kimi API Key
3. 打开一个已经保存的 `.cpp` 文件
4. 执行 `Reson Judge: Judge Current C++ File`
5. 如果同名 Markdown 已存在，按提示确认是否覆盖

插件会自动读取当前源码、调用接口、生成评审报告、保存到源文件同目录，并自动打开生成的 Markdown。

### 命令

| 命令 | 说明 |
| --- | --- |
| `Reson Judge: Judge Current C++ File` | 评审当前活动 C++ 文件 |
| `Reson Judge: Save API Key` | 将 API Key 保存到 VS Code SecretStorage |

### 开发

```bash
npm install
npm run compile
npm test
```

### 说明

- 当前文件必须是已保存的 C++ 源文件。
- 如果 AI 返回内容不完整，插件会回退到一个安全的 Markdown 骨架。
- 这个项目首先是个人工具，但也支持以标准扩展形式打包和复用。

---

## License

MIT
