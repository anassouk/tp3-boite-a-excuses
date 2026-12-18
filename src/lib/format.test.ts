import { describe, expect, it } from "vitest";
import { formatAuteur, formatPseudo } from "./format";

describe("format", () => {
  it("retourne Anonyme si l'auteur est null", () => {
    expect(formatAuteur(null)).toBe("Anonyme");
    expect(formatPseudo(null)).toBe("Anonyme");
  });

  it("retourne le nom de l'auteur sinon", () => {
    expect(formatAuteur("Anass")).toBe("Anass");
    expect(formatPseudo("Nino")).toBe("Nino");
  });
});
