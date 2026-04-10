export interface Show {
  id: string;
  title: string;
  date: string;
  venue: string;
  city: string;
  ticketUrl: string;
  price: string;
  status: "on-sale" | "sold-out" | "cancelled" | "free";
  description: string;
}
