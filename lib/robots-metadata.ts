import type { Metadata } from "next";

/** Private / transactional routes — never index. */
export const noIndexRobots: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
};

/** Public indexable routes — explicit allow. */
export const indexableRobots: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
};
