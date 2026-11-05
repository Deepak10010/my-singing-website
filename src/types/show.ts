export interface Show {
  id: string;
  title: string;
  date: string;
  /** Shown instead of the exact date when only the month is known */
  dateLabel?: string;
  venue: string;
  city: string;
  /** Tickets for upcoming shows; event page or video for past ones */
  ticketUrl: string;
  price: string;
  status: "on-sale" | "sold-out" | "cancelled" | "free" | "past";
  description: string;
}
