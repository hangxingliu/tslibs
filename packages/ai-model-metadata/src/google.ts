/**! --------------------------------------------------------------------------------------
 *   Copyright (c) Liu Yue @hangxingliu. All rights reserved.
 *   Licensed under the MIT License. Details in `LICENSE` file in the project root.
 *   Authors:  Liu Yue <hangxingliu@gmail.com>
 *   ORCID:    https://orcid.org/0009-0007-6518-185X
 *   --------------------------------------------------------------------------------------   */
import { KnownModelProvider, type ModelMetadata } from "./types.js";

/**
 * https://aistudio.google.com/docs/thinking#thinking-levels
 *
 * Gemini 4 and Gemini 3 use thinking levels.
 * Gemini 4 Neon and Gemini 4 Hydrogen accept `xhigh`. The wellknown level `max` maps to it.
 * `minimal` is rejected by Gemini 4, Gemini 3.8 Flash and Gemini 3.1 Pro.
 * It is mapped to `low`, the lowest level those models accept.
 * `gemini-3.7-flash` is routed to `gemini-3.8-flash`, and `gemini-4-argon` is routed to
 * `gemini-4-carbon`, so each routed id uses the levels of its target.
 */
const GEMINI_THINKING_LEVELS = {
  minimal: "minimal",
  low: "low",
  medium: "medium",
  high: "high",
  max: "high",
} satisfies ModelMetadata["thinkingLevels"];

const GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL = {
  ...GEMINI_THINKING_LEVELS,
  minimal: "low",
} satisfies ModelMetadata["thinkingLevels"];

/** Gemini 4 Neon and Gemini 4 Hydrogen. `minimal` is not accepted, so it maps to `low`. */
const GEMINI_4_THINKING_LEVELS_WITH_XHIGH = {
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "xhigh",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * - https://aistudio.google.com/docs/models
 * - https://aistudio.google.com/docs/pricing
 *
 * The prices of `gemini-3.8-flash` and `gemini-3.6-flash` listed below are the promotional prices
 * that are valid through December 31, 2026. They will be doubled starting January 1, 2027.
 * Requests to `gemini-3.7-flash` are routed to `gemini-3.8-flash`, and requests to
 * `gemini-3.5-flash` are routed to `gemini-3.6-flash`, so those entries use the same promotional prices.
 *
 * Gemini 4 prices below are the standard paid tier. Cache reads are 0.05x the input price.
 * Explicit caching is not supported. Cache writes stay free until January 12, 2027, then cost
 * 1.25x the input price. Requests to `gemini-4-argon` route to `gemini-4-carbon` and are billed
 * at Carbon rates. `maxOutputTokens` is the default synchronous cap of 65,536 tokens.
 * Long decode can raise that cap to 1,048,576 tokens.
 */
export const GOOGLE_GEMINI_MODELS = [
  // Gemini 4
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-4-carbon",
    prefixes: ["gemini-4-carbon"],
    //
    cost1MInputTokens: 4,
    cost1MOutputTokens: 20,
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: 0,
    // A non-streaming foreground call stops at 32,768 tokens. Streaming uses this cap.
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-4-neon",
    prefixes: ["gemini-4-neon"],
    //
    cost1MInputTokens: 3,
    cost1MOutputTokens: 15,
    cost1MCachedTokens: 0.15,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_4_THINKING_LEVELS_WITH_XHIGH,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-4-hydrogen",
    prefixes: ["gemini-4-hydrogen"],
    //
    cost1MInputTokens: 1.5,
    cost1MOutputTokens: 7.5,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_4_THINKING_LEVELS_WITH_XHIGH,
  },
  // Gemini 4 Argon. Requests to this id are routed to `gemini-4-carbon`.
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-4-argon",
    prefixes: ["gemini-4-argon"],
    //
    cost1MInputTokens: 4,
    cost1MOutputTokens: 20,
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: 0,
    // Same synchronous cap as Carbon, including the 32,768 non-streaming foreground limit.
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL,
  },
  // Gemini 3.8
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.8-flash",
    prefixes: ["gemini-3.8-flash"],
    //
    cost1MInputTokens: 0.75,
    cost1MOutputTokens: 3.75,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL,
  },
  // Gemini 3.7. Requests to this id are routed to `gemini-3.8-flash`.
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.7-flash",
    prefixes: ["gemini-3.7-flash"],
    //
    cost1MInputTokens: 0.75,
    cost1MOutputTokens: 3.75,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL,
  },
  // Gemini 3.6
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.6-flash",
    prefixes: ["gemini-3.6-flash"],
    //
    cost1MInputTokens: 0.75,
    cost1MOutputTokens: 3.75,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS,
  },
  // Gemini 3.5
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.5-flash-lite",
    prefixes: ["gemini-3.5-flash-lite"],
    //
    cost1MInputTokens: 0.3,
    cost1MOutputTokens: 2.5,
    cost1MCachedTokens: 0.03,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.5-flash",
    prefixes: ["gemini-3.5-flash"],
    // Requests to this id are routed to `gemini-3.6-flash` and billed at its promotional prices.
    cost1MInputTokens: 0.75,
    cost1MOutputTokens: 3.75,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS,
  },
  // Gemini 3.1
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.1-pro-preview",
    prefixes: ["gemini-3.1-pro"],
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
    thinkingLevels: GEMINI_THINKING_LEVELS_WITHOUT_MINIMAL,
  },
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3.1-flash-lite",
    prefixes: ["gemini-3.1-flash-lite", "gemini-3.1-flash"],
    //
    cost1MInputTokens: 0.25,
    cost1MOutputTokens: 1.5,
    cost1MCachedTokens: 0.025,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS,
  },
  // Gemini 3
  {
    provider: KnownModelProvider.GOOGLE,
    name: "gemini-3-flash-preview",
    prefixes: ["gemini-3-flash"],
    //
    cost1MInputTokens: 0.5,
    cost1MOutputTokens: 3,
    cost1MCachedTokens: 0.05,
    cost1MCachedTokensWrite: 0,
    maxOutputTokens: 65_536,
    maxInputTokens: 1_048_576,
    //
    thinking: true,
    thinkingLevels: GEMINI_THINKING_LEVELS,
  },
] as const satisfies ModelMetadata[];
