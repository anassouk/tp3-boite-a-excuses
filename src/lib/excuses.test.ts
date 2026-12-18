import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", () => ({ query: vi.fn() }));

import { query } from "./db";
import { getRandomExcuse, listExcuses } from "./excuses";

const mockedQuery = vi.mocked(query);

describe("excuses", () => {
  beforeEach(() => {
    mockedQuery.mockReset();
  });

  it("listExcuses sans catégorie lit toutes les excuses, les plus récentes d'abord", async () => {
    mockedQuery.mockResolvedValue([]);
    await listExcuses();
    expect(mockedQuery).toHaveBeenCalledWith(expect.stringContaining("ORDER BY created_at DESC"));
  });

  it("getRandomExcuse renvoie l'excuse tirée par la base", async () => {
    const excuse = { id: 1, texte: "Ça marchait sur ma machine" };
    mockedQuery.mockResolvedValue([excuse]);
    await expect(getRandomExcuse()).resolves.toBe(excuse);
  });

  it("getRandomExcuse renvoie null si la table est vide", async () => {
    mockedQuery.mockResolvedValue([]);
    await expect(getRandomExcuse()).resolves.toBeNull();
  });
});