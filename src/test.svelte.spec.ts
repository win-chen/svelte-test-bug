import { flushSync } from "svelte";
import { describe, expect, it } from "vitest";

describe("svelte", () => {
  it("runes", () => {
    let state = $state("hello");
    let der = $derived(state.length);

    state = "bye";
    flushSync();

    expect(der).toBe(3);
  });

  it("effect.root", () => {
    const cleanup = $effect.root(() => {
      expect(true).toBe(false);
    });
    cleanup();
  });

  /** Copied from https://svelte.dev/docs/svelte/testing */
  function logger(getValue: () => any) {
    let log: any[] = [];

    $effect(() => {
      log.push(getValue());
    });

    return log;
  }
  /** Copied from https://svelte.dev/docs/svelte/testing */
  it("Effect", () => {
    const cleanup = $effect.root(() => {
      let count = $state(0);

      // logger uses an $effect to log updates of its input
      let log = logger(() => count);

      // effects normally run after a microtask,
      // use flushSync to execute all pending effects synchronously
      flushSync();
      expect(log).toEqual([0]);

      count = 1;
      flushSync();

      expect(log).toEqual([0, 1]);
    });

    cleanup();
  });
});
