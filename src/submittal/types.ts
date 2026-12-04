/**
 * Submittal Manager domain types (Hydra reframe of the Content ZIP submittal-manager module).
 *
 * The ZIP modeled construction "projects" with submittal packages; in Hydra the construction
 * project is owned by the shell/top bar (`useActiveProject()`), so the importable entity is the
 * submittal package, scoped by construction `projectId`.
 */

export type SubmittalPackagePart = {
  /** Stable row id within the package. */
  id: string;
  /** Catalog part key (links to `/search/parts/:partKey`). */
  partKey: string;
  displayName: string;
  figureNumber: string;
  /** Total quantity across braces. Set only on rows that come from a SeisBrace design. */
  qty?: number;
  /** True when the row was sent from a SeisBrace design (SUBMGR-26). Changed only from SeisBrace. */
  fromSeisBrace?: boolean;
};

/** Link from a package to the SeisBrace design that feeds it (SUBMGR-26 prototype). */
export type SubmittalPackageSeisBraceSource = {
  kind: 'seisbrace';
  seismicDesignId: string;
  /** Design name at the last sync, kept so the package still reads well if the design is deleted. */
  designName: string;
  /** ISO timestamp of the last send or update from SeisBrace. */
  syncedAt: string;
  /** Fingerprint of the parts and quantities at the last sync; a mismatch means the design changed. */
  signature: string;
};

export type SubmittalPackage = {
  id: string;
  /** Construction project this package belongs to (matches `useActiveProject().projectId`). */
  projectId: string;
  name: string;
  /** ISO timestamp of last edit. */
  updatedAt: string;
  parts: SubmittalPackagePart[];
  /** Set when the package is linked to a SeisBrace design. */
  source?: SubmittalPackageSeisBraceSource;
};

/** One aggregated part row sent from a SeisBrace design. */
export type SeisBraceSubmittalPartInput = {
  partKey: string;
  displayName: string;
  figureNumber: string;
  qty: number;
};

/** One part queued into a package during a part-search session (floating cart). */
export type SubmittalCartItem = {
  partKey: string;
  packageId: string;
};
