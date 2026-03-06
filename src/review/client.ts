import { ReviewConfig } from "../config";
import { ReviewMessage } from "./prompt";
import { UserFacingError } from "../utils/errors";

export interface AiReviewClientOptions {
  apiKey: string;
  config: ReviewConfig;
  fetchImpl?: typeof fetch;
}

interface ChatResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

export class AiReviewClient {
  private readonly apiKey: string;
  private readonly config: ReviewConfig;
  private readonly fetchImpl: typeof fetch;

  constructor(options: AiReviewClientOptions) {
    this.apiKey = options.apiKey;
    this.config = options.config;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  async generateReview(messages: ReviewMessage[]): Promise<string> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.config.timeoutMs);

    try {
      const response = await this.fetchImpl(this.config.apiBaseUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.config.model,
          messages
        }),
        signal: controller.signal
      });

      if (!response.ok) {
        const text = await response.text();
        throw new UserFacingError(`AI request failed (${response.status}): ${text || response.statusText}`);
      }

      const json = (await response.json()) as ChatResponse;
      const content = json.choices?.[0]?.message?.content?.trim();
      if (!content) {
        const apiError = json.error?.message;
        throw new UserFacingError(apiError || "AI response did not include review content.");
      }

      return content;
    } catch (error) {
      if (error instanceof UserFacingError) {
        throw error;
      }

      if (error instanceof Error && error.name === "AbortError") {
        throw new UserFacingError(`AI request timed out after ${this.config.timeoutMs} ms.`);
      }

      throw new UserFacingError(`AI request failed: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      clearTimeout(timer);
    }
  }
}
