import * as path from "node:path";
import * as vscode from "vscode";
import { getReviewConfig } from "../config";
import { getApiKey } from "../secrets";
import { UserFacingError, toErrorMessage } from "../utils/errors";
import { fileExists, getReviewMarkdownPath, isCppDocument, writeTextFile } from "../utils/fs";
import { AiReviewClient } from "./client";
import { ensureMarkdownStructure } from "./markdown";
import { buildReviewMessages } from "./prompt";

export async function runReviewWorkflow(context: vscode.ExtensionContext): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    throw new UserFacingError("No active editor. Open a C++ file and try again.");
  }

  const document = editor.document;
  if (!isCppDocument(document)) {
    throw new UserFacingError("The active file is not a C++ source file.");
  }

  if (document.isUntitled) {
    throw new UserFacingError("Please save the C++ file before running AI Review.");
  }

  const code = document.getText().trim();
  if (!code) {
    throw new UserFacingError("The current C++ file is empty.");
  }

  const apiKey = await getApiKey(context);
  if (!apiKey) {
    throw new UserFacingError("API Key is not set. Run 'Reson Judge: Save API Key' first.");
  }

  const config = getReviewConfig();
  if (!config.apiBaseUrl) {
    throw new UserFacingError("Setting 'aiReview.apiBaseUrl' cannot be empty.");
  }
  if (!config.model) {
    throw new UserFacingError("Setting 'aiReview.model' cannot be empty.");
  }

  const markdownPath = getReviewMarkdownPath(document.fileName);
  if (!config.skipOverwriteConfirm && await fileExists(markdownPath)) {
    const overwrite = await vscode.window.showWarningMessage(
      `Review file already exists: ${path.basename(markdownPath)}. Overwrite it?`,
      { modal: true },
      "Overwrite"
    );

    if (overwrite !== "Overwrite") {
      return;
    }
  }

  const client = new AiReviewClient({ apiKey, config });
  const messages = buildReviewMessages({
    fileName: path.basename(document.fileName),
    code,
    outputLanguage: config.outputLanguage
  });

  const markdown = await vscode.window.withProgress(
    {
      location: vscode.ProgressLocation.Notification,
      title: "Reson Judge",
      cancellable: false
    },
    async () => {
      const response = await client.generateReview(messages);
      return ensureMarkdownStructure(response);
    }
  );

  await writeTextFile(markdownPath, markdown);

  const reviewDocument = await vscode.workspace.openTextDocument(markdownPath);
  await vscode.window.showTextDocument(reviewDocument, {
    preview: false,
    viewColumn: vscode.ViewColumn.Beside
  });
}

export async function executeReviewWorkflow(context: vscode.ExtensionContext): Promise<void> {
  try {
    await runReviewWorkflow(context);
  } catch (error) {
    const message = toErrorMessage(error);
    console.error("[ai-review]", error);
    void vscode.window.showErrorMessage(message);
  }
}
