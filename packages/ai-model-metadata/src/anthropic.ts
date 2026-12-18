/**! --------------------------------------------------------------------------------------
 *   Copyright (c) Liu Yue @hangxingliu. All rights reserved.
 *   Licensed under the MIT License. Details in `LICENSE` file in the project root.
 *   Authors:  Liu Yue <hangxingliu@gmail.com>
 *   ORCID:    https://orcid.org/0009-0007-6518-185X
 *   --------------------------------------------------------------------------------------   */
import { KnownModelProvider, type ModelMetadata } from "./types.js";
import { ANTHROPIC_EFFORT_LEVELS, ANTHROPIC_EFFORT_PROP } from "./anthropic-common.js";

/**
 * - https://platform.claude.com/docs/en/about-claude/models/overview
 * - https://platform.claude.com/docs/en/about-claude/pricing
 * - https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing
 *
 * `claude-mythos-5-2`, `claude-mythos-5-1` and `claude-mythos-5` are limited to organizations
 * verified through Anthropic's verification programs. They share the prices, limits and effort
 * levels of `claude-fable-5-2`, `claude-fable-5-1` and `claude-fable-5`.
 * Cache reads on Fable 5.2, Mythos 5.2, Fable 5.1 and Mythos 5.1 are 0.025x the input price.
 * Cache reads on Opus 5.5 and Sonnet 5.5 are 0.05x. Every other model here uses the usual 0.1x
 * multiplier.
 * `claude-haiku-5-5` uses a higher price for every token kind once the prompt exceeds 100,000
 * tokens. That prompt length includes cache reads and cache writes.
 */
export const ANTHROPIC_MODELS = [
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-fable-5-2",
    prefixes: ["claude-fable-5-2"],
    //
    cost1MInputTokens: 8,
    cost1MOutputTokens: 40,
    /** 0.025x the input price. The usual cache-read multiplier is 0.1x */
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: { shortLife: 10, longLife: 16 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-mythos-5-2",
    prefixes: ["claude-mythos-5-2"],
    //
    cost1MInputTokens: 8,
    cost1MOutputTokens: 40,
    /** 0.025x the input price, same as `claude-fable-5-2` */
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: { shortLife: 10, longLife: 16 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-opus-5-5",
    prefixes: ["claude-opus-5-5"],
    //
    cost1MInputTokens: 4,
    cost1MOutputTokens: 20,
    /** 0.05x the input price. The usual cache-read multiplier is 0.1x */
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: { shortLife: 5, longLife: 8 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-fable-5-1",
    prefixes: ["claude-fable-5-1"],
    //
    cost1MInputTokens: 10,
    cost1MOutputTokens: 50,
    /** 0.025x the input price. The usual cache-read multiplier is 0.1x */
    cost1MCachedTokens: 0.25,
    cost1MCachedTokensWrite: { shortLife: 12.5, longLife: 20 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-mythos-5-1",
    prefixes: ["claude-mythos-5-1"],
    //
    cost1MInputTokens: 10,
    cost1MOutputTokens: 50,
    /** 0.025x the input price, same as `claude-fable-5-1` */
    cost1MCachedTokens: 0.25,
    cost1MCachedTokensWrite: { shortLife: 12.5, longLife: 20 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-fable-5",
    prefixes: ["claude-fable-5"],
    //
    cost1MInputTokens: 10,
    cost1MOutputTokens: 50,
    cost1MCachedTokens: 1,
    cost1MCachedTokensWrite: { shortLife: 12.5, longLife: 20 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-mythos-5",
    prefixes: ["claude-mythos-5"],
    //
    cost1MInputTokens: 10,
    cost1MOutputTokens: 50,
    cost1MCachedTokens: 1,
    cost1MCachedTokensWrite: { shortLife: 12.5, longLife: 20 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-opus-5",
    prefixes: ["claude-opus-5"],
    //
    cost1MInputTokens: 5,
    cost1MOutputTokens: 25,
    cost1MCachedTokens: 0.5,
    cost1MCachedTokensWrite: { shortLife: 6.25, longLife: 10 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-sonnet-5-5",
    prefixes: ["claude-sonnet-5-5"],
    //
    cost1MInputTokens: 2,
    cost1MOutputTokens: 10,
    /** 0.05x the input price, same multiplier as `claude-opus-5-5` */
    cost1MCachedTokens: 0.1,
    cost1MCachedTokensWrite: { shortLife: 2.5, longLife: 4 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-sonnet-5",
    prefixes: ["claude-sonnet-5"],
    //
    cost1MInputTokens: 2,
    cost1MOutputTokens: 10,
    cost1MCachedTokens: 0.2,
    cost1MCachedTokensWrite: { shortLife: 2.5, longLife: 4 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  //
  //
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-opus-4-8",
    prefixes: ["claude-opus-4-8"],
    //
    cost1MInputTokens: 5,
    cost1MOutputTokens: 25,
    cost1MCachedTokens: 0.5,
    cost1MCachedTokensWrite: { shortLife: 6.25, longLife: 10 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-opus-4-7",
    prefixes: ["claude-opus-4-7", "claude-opus-4-6"],
    //
    cost1MInputTokens: 5,
    cost1MOutputTokens: 25,
    cost1MCachedTokens: 0.5,
    cost1MCachedTokensWrite: { shortLife: 6.25, longLife: 10 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-sonnet-4-6",
    prefixes: ["claude-sonnet-4-6"],
    //
    cost1MInputTokens: 3,
    cost1MOutputTokens: 15,
    cost1MCachedTokens: 0.3,
    cost1MCachedTokensWrite: { shortLife: 3.75, longLife: 6 },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-haiku-5-5",
    prefixes: ["claude-haiku-5-5"],
    // A prompt over 100,000 tokens (input + cache reads + cache writes) is billed at the higher rate.
    cost1MInputTokens: [
      { gt: 100_000, price: 0.5 },
      { gt: 0, price: 0.1 },
    ],
    cost1MOutputTokens: [
      { gt: 100_000, price: 2.5 },
      { gt: 0, price: 0.5 },
    ],
    cost1MCachedTokens: [
      { gt: 100_000, price: 0.05 },
      { gt: 0, price: 0.01 },
    ],
    cost1MCachedTokensWrite: {
      shortLife: [
        { gt: 100_000, price: 0.625 },
        { gt: 0, price: 0.125 },
      ],
      longLife: [
        { gt: 100_000, price: 1 },
        { gt: 0, price: 0.2 },
      ],
    },
    maxInputTokens: 1_000_000,
    maxOutputTokens: 128_000,
    thinking: true,
    thinkingLevels: ANTHROPIC_EFFORT_LEVELS,
    thinkingLevelProps: ANTHROPIC_EFFORT_PROP,
  },
  {
    provider: KnownModelProvider.ANTHROPIC,
    name: "claude-haiku-4-5-20251001",
    prefixes: ["claude-haiku-4-5"],
    //
    cost1MInputTokens: 1,
    cost1MOutputTokens: 5,
    cost1MCachedTokens: 0.1,
    cost1MCachedTokensWrite: { shortLife: 1.25, longLife: 2 },
    maxInputTokens: 200_000,
    maxOutputTokens: 64_000,
    /** Only the extended thinking mode is available, the `effort` parameter is not supported */
    thinking: true,
  },
] as const satisfies ModelMetadata[];
