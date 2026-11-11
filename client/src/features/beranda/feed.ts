export type FeedState = "memuat" | "normal" | "kosong" | "galat" | "offline" | "cadangan";

/** Interval pengecekan ulang data gempa BMKG, dalam menit. */
export const POLL_MINUTES = 5;

export type FeedView = {
  state: FeedState;
  fetchedAt: Date | null;
  quakeUnavailable: boolean;
  refreshing: boolean;
};
