import { expect, it } from "vitest";
import { run } from "./Terminal";
import { designs } from "./data";
it("lists the supported commands", () =>
  expect(run("help", []).split(/\s+/)).toHaveLength(24));
it("reads only virtual files", () => {
  expect(run("cat about.txt", [])).toContain("Linux");
  expect(run("cat ../../private", [])).toContain("Try cat");
});
it("handles unknown input safely", () => {
  for (const input of ["constructor", "<script>", "__proto__", "sudo"])
    expect(run(input, [])).toMatch(/not found/);
});
it("formats history", () =>
  expect(run("history", ["date", "history"])).toEqual("1  date\n2  history"));
it("describes all diagram nodes", () => {
  for (const d of designs) {
    expect(d.notes.length).toBe(d.nodes.length);
    expect(new Set(d.edges.flat()).size).toBe(d.nodes.length);
  }
});
it("labels every service and connects consecutive architecture steps", () => {
  for (const { nodes, captions, track, edges } of designs) {
    expect(captions).toHaveLength(nodes.length);
    for (let i = 1; i < track.length; i++)
      expect(edges).toContainEqual([track[i - 1], track[i]]);
  }
});
