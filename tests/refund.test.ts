import { refund } from "../services/refund-service/refund.js";
import { describe, test, expect } from "vitest";
 
describe("Refund logic", () => {
  test("refund returns same amount", () => {
    expect(refund(100)).toBe(100);
  });
 
  test("refund handles zero", () => {
    expect(refund(0)).toBe(0);
  });
});
