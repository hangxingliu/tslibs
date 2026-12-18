/**! --------------------------------------------------------------------------------------
 *   Copyright (c) Liu Yue @hangxingliu. All rights reserved.
 *   Licensed under the MIT License. Details in `LICENSE` file in the project root.
 *   Authors:  Liu Yue <hangxingliu@gmail.com>
 *   ORCID:    https://orcid.org/0009-0007-6518-185X
 *   --------------------------------------------------------------------------------------   */
import { KnownModelProvider, type ModelMetadata } from "./types.js";

/**
 * Levels of `gemini-3.8-flash`. Requests to `gemini-2.5-pro` are routed to that model.
 * @see https://aistudio.google.com/docs/deprecations#gemini-2.5-pro-models
 */
const ROUTED_GEMINI_38_THINKING_LEVELS = {
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "high",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * Levels of `gemini-3.5-flash-lite`. Requests to `gemini-2.5-flash` are routed to that model.
 * @see https://aistudio.google.com/docs/deprecations#gemini-2.5-flash-models
 */
const ROUTED_GEMINI_35_FLASH_LITE_THINKING_LEVELS = {
  minimal: "minimal",
  low: "low",
  medium: "medium",
  high: "high",
  max: "high",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * `gemini-2.5-flash-lite` accepts `low`, `medium` and `high`. Thinking is off unless a level is set.
 * @see https://aistudio.google.com/docs/thinking#thinking-levels
 */
const GEMINI_25_FLASH_LITE_THINKING_LEVELS = {
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "high",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * - https://aistudio.google.com/docs/models
 * - https://aistudio.google.com/docs/pricing
 * - https://aistudio.google.com/docs/deprecations
 */
export const GOOGLE_GEMINI_ARCHIVED_MODELS = [
  /** This preview endpoint has been shut down, use `gemini-3.1-pro-preview` instead */
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3-pro-preview",
    prefixes: ["gemini-3-pro"],
    //
    cost1MInputTokens: [
      { gt: 200_000, price: 4 },
      { gt: 0, price: 2 },
    ],
    cost1MOutputTokens: [
      { gt: 200_000, price: 18 },
      { gt: 0, price: 12 },
    ],
    cost1MCachedTokens: [
      { gt: 200_000, price: 0.4 },
      { gt: 0, price: 0.2 },
    ],
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-2.5-pro",
    prefixes: ["gemini-2.5-pro"],
    // Routed to `gemini-3.8-flash` and billed at its promotional prices through December 31, 2026.
    cost1MInputTokens: 0.75,
    cost1MOutputTokens: 3.75,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: ROUTED_GEMINI_38_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-2.5-flash",
    prefixes: ["gemini-2.5-flash"],
    // Routed to `gemini-3.5-flash-lite` and billed at its standard prices.
    cost1MInputTokens: 0.3,
    cost1MOutputTokens: 2.5,
    cost1MCachedTokens: 0.03,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: ROUTED_GEMINI_35_FLASH_LITE_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-2.5-flash-lite",
    prefixes: ["gemini-2.5-flash-lite"],
    //
    cost1MInputTokens: 0.1,
    cost1MOutputTokens: 0.4,
    cost1MCachedTokens: 0.01,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_25_FLASH_LITE_THINKING_LEVELS,
  },
] as const satisfies ModelMetadata[];
