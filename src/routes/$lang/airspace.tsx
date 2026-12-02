import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import AirspacePage from "@/pages/AirspacePage";

export const Route = createFileRoute("/$lang/airspace")({
  head: ({ params }) => ({
    meta: [
      { title: "Drone Detection & Airspace Security — Ravolution AB" },
      { name: "description", content: "Monitor, analyse and secure your airspace against drones and other UAVs. A passive system that detects the drone and locates its operator in real time, for airports, ports and critical infrastructure. Represented by Ravolution AB." },
      { property: "og:title", content: "Drone Detection & Airspace Security — Ravolution AB" },
      { property: "og:description", content: "Detect the drone. Locate the operator. Secure your airspace against unwanted UAV activity." },
      { property: "og:url", content: `https://ravolution.se/${params.lang}/airspace` },
    ],
  }),
  component: () => (
    <LanguageSync>
      <AirspacePage />
    </LanguageSync>
  ),
});
