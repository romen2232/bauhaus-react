import { isMix, MIXES, parseMix, pickMix, serializeMix, type Mix } from "./mix";

const sameMix = (a: Mix, b: Mix) => a.every((look, i) => look === b[i]);

test("there are exactly six mixes, each a permutation of the three looks", () => {
  expect(MIXES).toHaveLength(6);
  for (const mix of MIXES) expect([...mix].sort()).toEqual(["playful", "soft", "swiss"]);
  expect(new Set(MIXES.map(serializeMix)).size).toBe(6);
});

describe("pickMix", () => {
  test("every mix is reachable when there is no previous mix", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 600; i++) seen.add(serializeMix(pickMix(null, () => i / 600)));
    expect(seen.size).toBe(6);
  });

  test("never returns the previous mix, and reaches all five others", () => {
    for (const previous of MIXES) {
      const seen = new Set<string>();
      for (let i = 0; i < 500; i++) {
        const picked = pickMix(previous, () => i / 500);
        expect(sameMix(picked, previous)).toBe(false);
        seen.add(serializeMix(picked));
      }
      expect(seen.size).toBe(5);
    }
  });

  test("boundary random values stay in range", () => {
    for (const r of [0, Number.EPSILON, 0.5, 1 - Number.EPSILON, 0.9999999999]) {
      expect(isMix(pickMix(null, () => r))).toBe(true);
      expect(isMix(pickMix(MIXES[0], () => r))).toBe(true);
    }
    expect(isMix(pickMix(null, () => 1))).toBe(true);
    expect(isMix(pickMix(null, () => Number.NaN))).toBe(true);
  });

  test("an invalid previous mix is ignored", () => {
    for (const previous of [undefined, "playful", ["soft", "soft", "soft"], ["playful", "swiss"], 42]) {
      expect(isMix(pickMix(previous, () => 0.3))).toBe(true);
    }
    expect(pickMix(["soft", "soft", "soft"], () => 0)).toEqual(MIXES[0]);
  });
});

describe("storage format", () => {
  test("round-trips", () => {
    for (const mix of MIXES) expect(parseMix(serializeMix(mix))).toEqual(mix);
  });
  test("rejects anything else", () => {
    for (const value of [null, "", "playful", "playful,swiss", "soft,soft,soft", "a,b,c", "playful,swiss,soft,soft"]) {
      expect(parseMix(value)).toBeNull();
    }
  });
});
