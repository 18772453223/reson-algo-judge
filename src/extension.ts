import * as vscode from "vscode";
import { setApiKey } from "./secrets";
import { executeReviewWorkflow } from "./review/workflow";
import { toErrorMessage } from "./utils/errors";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("aiReview.setApiKey", async () => {
      try {
        await setApiKey(context);
        void vscode.window.showInformationMessage("Reson Judge API Key saved securely and will be reused across workspaces on this machine.");
      } catch (error) {
        console.error("[ai-review]", error);
        void vscode.window.showErrorMessage(toErrorMessage(error));
      }
    }),
    vscode.commands.registerCommand("aiReview.reviewCurrentCppFile", async () => {
      await executeReviewWorkflow(context);
    })
  );
}

export function deactivate(): void {}
