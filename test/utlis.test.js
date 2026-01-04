import { expect } from "chai";
import { multiply } from "../utils.js";

describe("Utility Functions", function () {
  describe("multiply function", function () {
    it("should return 6 when multiplying 2 and 3", function () {
      expect(multiply(2, 3)).to.equal(6);
    });
  });
});
