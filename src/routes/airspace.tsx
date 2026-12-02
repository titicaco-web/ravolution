import { createFileRoute } from "@tanstack/react-router";
import LanguageSync from "@/components/LanguageSync";
import AirspacePage from "@/pages/AirspacePage";

export const Route = createFileRoute("/airspace")({
  component: () => (
    <LanguageSync>
      <AirspacePage />
    </LanguageSync>
  ),
});
