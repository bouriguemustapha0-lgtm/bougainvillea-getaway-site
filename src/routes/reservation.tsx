import { createFileRoute, redirect } from "@tanstack/react-router";

// The old stay-only booking page moved into the home page's offers section.
export const Route = createFileRoute("/reservation")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "offres-reservations", statusCode: 301 });
  },
});
