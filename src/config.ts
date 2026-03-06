import * as vscode from "vscode";

export interface ReviewConfig {
  apiBaseUrl: string;
  model: string;
  timeoutMs: number;
  outputLanguage: string;
  skipOverwriteConfirm: boolean;
}

const CONFIG_SECTION = "aiReview";

export function getReviewConfig(): ReviewConfig {
  const config = vscode.workspace.getConfiguration(CONFIG_SECTION);

  return {
    apiBaseUrl: config.get<string>("apiBaseUrl", "https://api.moonshot.cn/v1/chat/completions").trim(),
    model: config.get<string>("model", "moonshot-v1-8k").trim(),
    timeoutMs: config.get<number>("timeoutMs", 60000),
    outputLanguage: config.get<string>("outputLanguage", "zh-CN").trim(),
    skipOverwriteConfirm: config.get<boolean>("skipOverwriteConfirm", false)
  };
}
