import { describe, it, expect } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  it("merges two ascending arrays and one descending array", () => {
    expect(merge([0, 3, 7], [1, 2, 8], [9, 4, 0])).toEqual([0, 0, 1, 2, 3, 4, 7, 8, 9]);
  });

  it("returns an empty array when all inputs are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("works when only one array has values", () => {
    expect(merge([1, 2, 3], [], [])).toEqual([1, 2, 3]);
    expect(merge([], [4, 5], [])).toEqual([4, 5]);
    expect(merge([], [], [5, 3, 1])).toEqual([1, 3, 5]);
  });

  it("keeps duplicates", () => {
    expect(merge([0, 2], [2], [2, 0])).toEqual([0, 0, 2, 2, 2]);
  });

  it("handles arrays of different lengths", () => {
    expect(merge([100], [0, 1, 2, 3], [50])).toEqual([0, 1, 2, 3, 50, 100]);
  });

  it("handles single-element arrays", () => {
    expect(merge([2], [0], [1])).toEqual([0, 1, 2]);
  });

  it("does not modify the input arrays", () => {
    const collection_1 = [0, 4];
    const collection_2 = [1, 3];
    const collection_3 = [5, 2];

    merge(collection_1, collection_2, collection_3);

    expect(collection_1).toEqual([0, 4]);
    expect(collection_2).toEqual([1, 3]);
    expect(collection_3).toEqual([5, 2]);
  });
});
