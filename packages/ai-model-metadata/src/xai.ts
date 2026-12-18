/**! --------------------------------------------------------------------------------------
 *   Copyright (c) Liu Yue @hangxingliu. All rights reserved.
 *   Licensed under the MIT License. Details in `LICENSE` file in the project root.
 *   Authors:  Liu Yue <hangxingliu@gmail.com>
 *   ORCID:    https://orcid.org/0009-0007-6518-185X
 *   --------------------------------------------------------------------------------------   */
import { KnownModelProvider, type ModelMetadata } from "./types.js";

/**
 * The prompt token threshold of the xAI long context pricing.
 * A request whose prompt reaches this threshold is billed at the higher rate for all tokens in the request.
 */
const LONG_CONTEXT_THRESHOLD = 200_000;

function createTokenPrice(normal: number, longContext: number) {
  return [
    { gt: LONG_CONTEXT_THRESHOLD, price: longContext },
    { gt: 0, price: normal },
  ] as const satisfies ModelMetadata["cost1MInputTokens"];
}

/**
 * `grok-4.6` and `grok-4.7` accept `low`, `medium`, `high` (default) and `xhigh`.
 * Reasoning cannot be disabled on these models.
 * @see https://docs.grok.com/developers/model-capabilities/text/reasoning
 * @see https://docs.grok.com/developers/models/grok-4.7
 */
const GROK_THINKING_LEVELS_WITH_XHIGH = {
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "xhigh",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * `grok-4.5` accepts `low`, `medium` and `high` (default).
 * A request that sends `xhigh` is treated as `high`, so `max` maps to `high`.
 * Reasoning cannot be disabled.
 * @see https://docs.grok.com/developers/model-capabilities/text/reasoning
 * @see https://docs.grok.com/developers/models/grok-4.5
 */
const GROK_4_5_THINKING_LEVELS = {
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "high",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * `grok-4.3` accepts `none`, `low`, `medium`, `high` and `xhigh`.
 * `none` disables reasoning. The default effort is `low`.
 * @see https://docs.grok.com/developers/models/grok-4.3
 */
const GROK_4_3_THINKING_LEVELS = {
  off: "none",
  minimal: "low",
  low: "low",
  medium: "medium",
  high: "high",
  max: "xhigh",
} satisfies ModelMetadata["thinkingLevels"];

/**
 * https://docs.grok.com/developers/pricing
 * https://docs.grok.com/developers/models
 */
export const XAI_MODELS = [
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.7",
    prefixes: ["grok-4.7"],
    //
    cost1MInputTokens: createTokenPrice(2, 4),
    cost1MOutputTokens: createTokenPrice(6, 12),
    cost1MCachedTokens: createTokenPrice(0.5, 1),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 500_000,
    //
    thinking: true,
    thinkingLevels: GROK_THINKING_LEVELS_WITH_XHIGH,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.6",
    prefixes: ["grok-4.6"],
    //
    cost1MInputTokens: createTokenPrice(2, 4),
    cost1MOutputTokens: createTokenPrice(6, 12),
    cost1MCachedTokens: createTokenPrice(0.5, 1),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 500_000,
    //
    thinking: true,
    thinkingLevels: GROK_THINKING_LEVELS_WITH_XHIGH,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.5",
    /** `grok-build-latest` is an alias of this model, not of `grok-build-0.1` */
    prefixes: ["grok-4.5", "grok-build-latest"],
    //
    cost1MInputTokens: createTokenPrice(2, 4),
    cost1MOutputTokens: createTokenPrice(6, 12),
    cost1MCachedTokens: createTokenPrice(0.3, 0.6),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 500_000,
    //
    thinking: true,
    thinkingLevels: GROK_4_5_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.3",
    prefixes: ["grok-4.3"],
    //
    cost1MInputTokens: createTokenPrice(1.25, 2.5),
    cost1MOutputTokens: createTokenPrice(2.5, 5),
    cost1MCachedTokens: createTokenPrice(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    //
    thinking: true,
    thinkingLevels: GROK_4_3_THINKING_LEVELS,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-build-0.1",
    /** `grok-code-fast-1`, `grok-code-fast` and `grok-code-fast-1-0825` are aliases of this model */
    prefixes: ["grok-build", "grok-code-fast"],
    //
    cost1MInputTokens: createTokenPrice(1, 2),
    cost1MOutputTokens: createTokenPrice(2, 4),
    cost1MCachedTokens: createTokenPrice(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 256_000,
    //
    thinking: "force",
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.20-multi-agent-latest",
    prefixes: ["grok-4.20-multi-agent"],
    //
    cost1MInputTokens: createTokenPrice(1.25, 2.5),
    cost1MOutputTokens: createTokenPrice(2.5, 5),
    cost1MCachedTokens: createTokenPrice(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: true,
    thinkingLevels: {
      minimal: "low",
      low: "low",
      medium: "medium",
      high: "high",
      max: "xhigh",
    },
    thinkingLevelProps: "reasoning.effort",
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.20-non-reasoning-latest",
    prefixes: ["grok-4.20-non-reasoning", "grok-4.20-0309-non-reasoning"],
    //
    cost1MInputTokens: createTokenPrice(1.25, 2.5),
    cost1MOutputTokens: createTokenPrice(2.5, 5),
    cost1MCachedTokens: createTokenPrice(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: false,
  },
  {
    provider: KnownModelProvider.XAI,
    name: "grok-4.20-reasoning-latest",
    prefixes: ["grok-4.20-reasoning", "grok-4.20"],
    //
    cost1MInputTokens: createTokenPrice(1.25, 2.5),
    cost1MOutputTokens: createTokenPrice(2.5, 5),
    cost1MCachedTokens: createTokenPrice(0.2, 0.4),
    cost1MCachedTokensWrite: 0,
    maxInputTokens: 1_000_000,
    thinking: "force",
  },
] as const satisfies ModelMetadata[];
