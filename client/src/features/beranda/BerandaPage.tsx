import { useNavigate } from "react-router-dom";
import { useEventsContext } from "@/features/kejadian/EventsProvider";
import AlertStrip from "./AlertStrip";
import Hero from "./Hero";
import LatestEvents from "./LatestEvents";
import LimitsList from "./LimitsList";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import SituationBoard from "./SituationBoard";
import WorkflowSteps from "./WorkflowSteps";
import type { FeedView } from "./feed";

const wrap = "mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8";

export default function BerandaPage() {
  const navigate = useNavigate();
  const { state, events, fetchedAt, quakeUnavailable, refreshing, refresh } = useEventsContext();
  const view: FeedView = { state, fetchedAt, quakeUnavailable, refreshing };

  return (
    <div className="min-h-screen bg-bg">
      <a
        href="#konten"
        className="sr-only z-[2000] rounded-input bg-surface px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Lewati ke konten
      </a>
      <SiteHeader />
      {state !== "memuat" && state !== "kosong" && (
        <AlertStrip events={events} onShow={(id) => navigate(`/pantau?id=${encodeURIComponent(id)}`)} />
      )}

      <main id="konten">
        <div className={`${wrap} grid gap-8 pt-8 pb-12 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-16`}>
          <Hero />
          <div className="lg:col-span-7">
            <SituationBoard view={view} events={events} onRefresh={refresh} />
          </div>
        </div>

        <div className={wrap}>
          <div className="border-t border-line py-12 lg:py-16">
            <WorkflowSteps />
          </div>
        </div>

        <div className={wrap}>
          <LatestEvents view={view} events={events} />
        </div>

        <div className={`${wrap} pb-12 lg:pb-16`}>
          <div className="border-t border-line py-12 lg:py-16">
            <LimitsList />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
