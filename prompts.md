你是资深 VSCode 插件工程师。请在当前仓库实现一个完整可用的 VSCode 插件：

目标
- 用户在写 C++ 算法题时，点击 “AI Review” 命令后：
  1) 读取当前 `.cpp` 文件代码
  2) 调用可配置的 AI API
  3) 生成算法评审 Markdown
  4) 保存为“同名 md 文件”（如 `two_sum.cpp` -> `two_sum.md`，同目录）
  5) 自动打开该 md 文件

技术选型（必须）
- TypeScript + VSCode Extension API
- Node.js 原生 `fetch`（不要引入重型 HTTP 依赖）
- 使用 `npm` 脚本
- 代码风格清晰、模块化，避免单文件巨石代码

功能范围（必须）
- 支持命令面板触发：`AI Review: Review Current C++ File`
- 支持编辑器标题栏按钮（当语言为 cpp 时可见）
- 支持右键菜单入口（仅 cpp 文件）
- 插件设置项：
  - `aiReview.apiBaseUrl`
  - `aiReview.model`
  - `aiReview.timeoutMs`
  - `aiReview.outputLanguage`（默认 `zh-CN`）
- API Key 使用 VSCode SecretStorage（不要明文写入 settings）
- 提供命令：`AI Review: Set API Key`

AI 输出内容要求（写入 md）
必须包含以下章节，顺序固定：
1. 题目重述
2. 当前解法思路总结
3. 正确性分析（含关键不变量/边界情况）
4. 复杂度分析（时间/空间）
5. 改进建议（可执行）
6. 推荐最佳实现（C++17 代码块）
7. 总结对比（当前实现 vs 推荐实现）

鲁棒性要求
- 当前无活动编辑器 -> 友好报错
- 文件不是 cpp -> 友好报错
- 文件未保存或内容为空 -> 友好报错
- API 调用失败/超时 -> 错误提示 + 日志输出
- 覆盖同名 md 前先提示确认（可配置是否跳过确认）

工程任务 TODO（按顺序执行并打勾）
- [ ] 初始化/检查 VSCode 扩展工程结构（若已有则复用）
- [ ] 在 `package.json` 注册命令、菜单、配置项
- [ ] 实现 `Set API Key`（SecretStorage）
- [ ] 实现“读取当前 cpp 文件 + 基础校验”
- [ ] 实现 Prompt 构造器（系统提示词 + 用户内容）
- [ ] 实现 AI Client（baseUrl/model/key/timeout 可配置）
- [ ] 实现 Markdown 组装与落盘（同名 md）
- [ ] 实现覆盖确认逻辑与错误处理
- [ ] 实现命令主流程编排（extension activation）
- [ ] 增加最少单元测试（文件名映射、prompt 构造、markdown 结构）
- [ ] 更新 README（安装、配置、使用说明、示例）
- [ ] 本地构建与基本自测，确保命令可触发

代码结构建议（可微调）
- `src/extension.ts`：命令注册与主流程
- `src/config.ts`：配置读取
- `src/secrets.ts`：API Key 存取
- `src/review/prompt.ts`：Prompt 模板
- `src/review/client.ts`：AI 调用
- `src/review/markdown.ts`：Markdown 生成
- `src/review/workflow.ts`：业务编排
- `src/utils/fs.ts`：文件读写与命名
- `src/utils/errors.ts`：统一错误类型

验收标准（全部满足才算完成）
- 在 cpp 文件中能看到并点击 AI Review
- 能成功生成同名 md，且章节完整、顺序正确
- API Key 可设置且不明文泄漏
- 异常场景有清晰提示
- `npm run compile` 通过，基本测试可运行

交付要求
- 先给出“已完成 TODO 清单”
- 再给出“关键实现说明（按文件）”
- 最后给出“如何运行与验证”的最短步骤
- 不要只给伪代码，必须提交可运行实现
