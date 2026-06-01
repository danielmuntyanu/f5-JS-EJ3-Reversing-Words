import { describe, expect, test } from "vitest";
import { trimWord, reverseWord } from "../js/reversing-words";

describe("reversing-words", () => {

  describe("trimWord()", () => {
    test("should trim spaces before and after the word", () => {
      expect(trimWord("     word     ")).toBe("word");
    });

    test("should return the word the same if no spaces", () => {
      expect(trimWord("word")).toBe("word");
    });

    test("should return an empty string if given empty string", () => {
      expect(trimWord("")).toBe("");
    });
  });

  describe("reverseWord()", () => {
    test("should reverse the order of words", () => {
      expect(reverseWord("Hello World")).toBe("World Hello");
      expect(reverseWord("Hi There.")).toBe("There. Hi");
    });

    test("should handle spaces before and after the sentance", () => {
      expect(reverseWord("   espacios al rededor   ")).toBe("rededor al espacios");
    });

    test("should handle unnecessary spaces between words", () => {
      expect(reverseWord("Muchos      espacios       intermedios")).toBe("intermedios espacios Muchos");
    });

    
  });

  describe("validation", () => {
      test("should return an empty string for empty or whitespace-only input", () => {
        expect(reverseWord("")).toBe("");
        expect(reverseWord("    ")).toBe("");
      });

      test("should return an empty string for non-string input", () => {
        expect(reverseWord(undefined)).toBe("");
        expect(reverseWord(null)).toBe("");
        expect(reverseWord(23)).toBe("");
      });
    });

});