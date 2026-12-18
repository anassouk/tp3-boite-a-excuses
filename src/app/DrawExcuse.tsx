"use client";

import { useState } from "react";
import { CATEGORIE_LABELS } from "@/lib/categories";
import type { Excuse } from "@/lib/excuses";
import { formatAuteur } from "@/lib/format";

type Drawn = { excuse: Excuse | null } | "error" | null;

/** Bouton « Dégaine une excuse » (F5) : le tirage est fait côté serveur. */
export default function DrawExcuse() {
  const [drawn, setDrawn] = useState<Drawn>(null);
  const [pending, setPending] = useState(false);

  async function draw() {
    setPending(true);
    try {
      const response = await fetch("/api/excuses/random", {
        cache: "no-store",
      });
      setDrawn(response.ok ? await response.json() : "error");
    } catch {
      setDrawn("error");
    } finally {
      setPending(false);
    }
  }

  function renderDrawn() {
    if (drawn === null || drawn === "error") {
      return null;
    }

    if (!drawn.excuse) {
      return (
        <div className="drawn" role="status">
          <p className="empty">Aucune excuse pour le moment.</p>
        </div>
      );
    }

    return (
      <div className="drawn" role="status">
        <p className="excuse-text">« {drawn.excuse.texte} »</p>
        <p className="excuse-meta">
          <span className="badge">
            {CATEGORIE_LABELS[drawn.excuse.categorie]}
          </span>{" "}
          par {formatAuteur(drawn.excuse.auteur)}
        </p>
      </div>
    );
  }

  return (
    <section className="panel">
      <button type="button" onClick={draw} disabled={pending}>
        {pending ? "Tirage…" : "Dégaine une excuse"}
      </button>
      {drawn === "error" && (
        <p className="form-error">Impossible de tirer une excuse.</p>
      )}
      {renderDrawn()}
    </section>
  );
}
