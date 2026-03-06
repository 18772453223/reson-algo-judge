import * as vscode from "vscode";

const SECRET_KEY = "aiReview.apiKey";

export async function setApiKey(context: vscode.ExtensionContext): Promise<void> {
  const apiKey = await vscode.window.showInputBox({
    title: "AI Review API Key",
    prompt: "Enter the API key used for review requests.",
    password: true,
    ignoreFocusOut: true,
    placeHolder: "sk-..."
  });

  if (apiKey === undefined) {
    return;
  }

  const trimmed = apiKey.trim();
  if (!trimmed) {
    throw new Error("API Key cannot be empty.");
  }

  await context.secrets.store(SECRET_KEY, trimmed);
}

export async function getApiKey(context: vscode.ExtensionContext): Promise<string | undefined> {
  return context.secrets.get(SECRET_KEY);
}
