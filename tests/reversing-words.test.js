import { describe, expect, test } from "vitest";
import { trimWord, reverseWord } from "../js/reversing-words";


describe("reversing-words", () => {
    test("Trimming words", () => {
        expect("     word     ").toBe("word");
        expect("word").toBe("word");
        expect("").toBe("");
        expect("   word   word   ").toBe("word word")
    });


    test("Reversing words", () => {
        expect("Hello World").toBe("World Hello");
        expect("Hi There.").toBe("There. Hi");
        expect("   espacios al rededor   ").toBe("rededor al espacios");
        expect("Muchos      espacios       intermedios").toBe("intermedios espacios Muchos");
        expect("").toBe("");
        expect("    ").toBe("");
    });

});