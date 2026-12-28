import assert from "node:assert/strict";
import test from "node:test";
import { getStudentSummary } from "./student-summary.ts";

test("summarizes empty student data", () => {
  assert.deepEqual(getStudentSummary([]), {
    total: 0,
    male: 0,
    female: 0,
    other: 0,
  });
});

test("counts gender labels without depending on casing or spacing", () => {
  assert.deepEqual(
    getStudentSummary([
      { id: "1", name: "Alex", gender: "Male", email: "alex@example.com" },
      { id: "2", name: "Sam", gender: " FEMALE ", email: "sam@example.com" },
      { id: "3", name: "Jo", gender: "Non-binary", email: "jo@example.com" },
    ]),
    { total: 3, male: 1, female: 1, other: 1 }
  );
});
