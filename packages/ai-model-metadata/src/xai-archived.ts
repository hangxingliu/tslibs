/**! --------------------------------------------------------------------------------------
 *   Copyright (c) Liu Yue @hangxingliu. All rights reserved.
 *   Licensed under the MIT License. Details in `LICENSE` file in the project root.
 *   Authors:  Liu Yue <hangxingliu@gmail.com>
 *   ORCID:    https://orcid.org/0009-0007-6518-185X
 *   --------------------------------------------------------------------------------------   */
import { KnownModelProvider, type ModelMetadata } from "./types.js";

/**
 * Effort levels of `grok-4.3`, which serves the retired slugs below.
 * @see https://docs.grok.com/developers/models/grok-4.3
 */
const ROUTED_GROK_4_3_THINKING_LEVELS = {
  off: "none",
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "xhigh",
} satisfies ModelMetadata["thinkingLevels"];

/** Short-context and long-context prices of `grok-4.3`. The threshold is 200,000 prompt tokens. */
function grok43Price(normal: number, longContext: number) {
  return [
    { gt: 200_000, price: longContext },
    { gt: 0, price: normal },
  ] as const satisfies ModelMetadata["cost1MInputTokens"];
}

/**
 * https://docs.grok.com/developers/models
 * https://docs.grok.com/developers/migration/may-15-retirement
 *
 * Since May 15, 2026 the retired text slugs below are served by `grok-4.3` and billed at its
 * prices. Reasoning slugs default to `low`. Non-reasoning slugs default to `none`.
 * `grok-code-fast-1` is not listed here. The active catalog maps it to `grok-build-0.1`.
 */
export const XAI_ARCHIVED_MODELS = [
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4-1-fast-non-reasoning",
    prefixes: ["grok-4-fast-non-reasoning", "grok-4-1-fast-non-reasoning"],
    //
    cost1MInputTokens: grok43Price(1.25, 2.5),
    cost1MOutputTokens: grok43Price(2.5, 5),
    cost1MCachedTokens: grok43Price(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: true,
    thinkingLevels: ROUTED_GROK_4_3_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4-1-fast-reasoning",
    prefixes: ["grok-4-fast-reasoning", "grok-4-fast", "grok-4-1-fast-reasoning", "grok-4-1-fast"],
    //
    cost1MInputTokens: grok43Price(1.25, 2.5),
    cost1MOutputTokens: grok43Price(2.5, 5),
    cost1MCachedTokens: grok43Price(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: true,
    thinkingLevels: ROUTED_GROK_4_3_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4-0709",
    prefixes: ["grok-4"],
    //
    cost1MInputTokens: grok43Price(1.25, 2.5),
    cost1MOutputTokens: grok43Price(2.5, 5),
    cost1MCachedTokens: grok43Price(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: true,
    thinkingLevels: ROUTED_GROK_4_3_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-3",
    prefixes: ["grok-3"],
    //
    cost1MInputTokens: grok43Price(1.25, 2.5),
    cost1MOutputTokens: grok43Price(2.5, 5),
    cost1MCachedTokens: grok43Price(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: true,
    thinkingLevels: ROUTED_GROK_4_3_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-3-mini",
    prefixes: ["grok-3-mini"],
    //
    cost1MInputTokens: 0.3,
    cost1MOutputTokens: 0.5,
    cost1MCachedTokens: 0.075,
    cost1MCachedTokensWrite: 0,
    thinking: "force",
  },
] as const satisfies ModelMetadata[];
