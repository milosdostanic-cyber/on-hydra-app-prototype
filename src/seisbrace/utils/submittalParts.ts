import type { SeisBraceSubmittalPartInput } from '../../submittal/types';
import { PIPE_ATTACHMENTS, STRUCTURAL_ATTACHMENTS, SWIVEL_TYPES } from '../data/partsCatalog';
import { SEED_BRACE_PART_PICKS } from '../data/seisbraceMockData';
import type { Brace } from '../types';

export type DesignSubmittalParts = {
  /** One row per part, quantities summed over all braces that use it. */
  parts: SeisBraceSubmittalPartInput[];
  /** Braces that have parts and count toward the package. */
  includedBraceCount: number;
  /** Braces left out because no parts are picked yet (incomplete or never finished step 5). */
  skippedBraceCount: number;
  /** Fingerprint of `parts`; changes when a part or quantity changes. */
  signature: string;
};

function partPicks(brace: Brace) {
  if (brace.status !== 'COMPLETE') return null;
  const cfg = brace.config;
  const seed = SEED_BRACE_PART_PICKS[brace.id];
  const swivelTypeId = cfg?.swivelTypeId ?? seed?.swivelTypeId ?? null;
  const pipeAttachmentId = cfg?.pipeAttachmentId ?? seed?.pipeAttachmentId ?? null;
  const structuralAttachmentId = cfg?.structuralAttachmentId ?? seed?.structuralAttachmentId ?? null;
  if (!swivelTypeId && !pipeAttachmentId && !structuralAttachmentId) return null;
  return { swivelTypeId, pipeAttachmentId, structuralAttachmentId };
}

/**
 * Parts of a whole SeisBrace design for Submittal Manager (SUBMGR-26 prototype): swivel, pipe
 * attachment and structural attachment of every complete brace, times the brace quantity.
 * Part keys are SeisBrace ids for now; the PIM Sync epic (INT-1) links them to PIM products later.
 */
export function designSubmittalParts(braces: Brace[]): DesignSubmittalParts {
  const rows = new Map<string, SeisBraceSubmittalPartInput>();
  let includedBraceCount = 0;
  let skippedBraceCount = 0;

  const add = (partKey: string, displayName: string, figureNumber: string, qty: number) => {
    const row = rows.get(partKey);
    if (row) row.qty += qty;
    else rows.set(partKey, { partKey, displayName, figureNumber, qty });
  };

  for (const brace of braces) {
    const picks = partPicks(brace);
    if (!picks) {
      skippedBraceCount += 1;
      continue;
    }
    includedBraceCount += 1;
    const qty = brace.qty && brace.qty > 0 ? brace.qty : 1;
    const swivel = SWIVEL_TYPES.find((s) => s.id === picks.swivelTypeId);
    if (swivel) add(`sb-${swivel.id}`, swivel.name, swivel.figureNumber, qty);
    const pipe = PIPE_ATTACHMENTS.find((p) => p.id === picks.pipeAttachmentId);
    if (pipe) add(`sb-${pipe.id}`, `${pipe.name} (${pipe.size})`, pipe.figureNumber, qty);
    const structural = STRUCTURAL_ATTACHMENTS.find((s) => s.id === picks.structuralAttachmentId);
    if (structural) add(`sb-${structural.id}`, structural.name, structural.structuralAttachmentFigure, qty);
  }

  const parts = [...rows.values()];
  const signature = parts.map((p) => `${p.partKey}:${p.qty}`).sort().join('|');
  return { parts, includedBraceCount, skippedBraceCount, signature };
}
