import { SectionRise } from "@/components/SectionRise";
import { SwipeNudge } from "@/components/SwipeNudge";
import { AiArrival } from "@/components/AiArrival";
import { WaSourceTag } from "@/components/WaSourceTag";
import { OpenAnchor } from "@/components/OpenAnchor";
import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { WhatsAppFab, type FabChat } from "./WhatsAppFab";
import { ConsultOffer } from "./ConsultOffer";
import { CONSULTATION } from "@/lib/consultation";

export function Layout({
  children,
  waMessage,
  footerImage,
  fabChat,
  levelLink = false,
}: {
  children: ReactNode;
  waMessage?: string;
  footerImage?: string;
  /** Replaces the phone bar's generic chat button (and keeps the consultation). */
  fabChat?: FabChat;
  /** Course pages: the closing band also offers the 1-minute level check. */
  levelLink?: boolean;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:rounded-lg focus:bg-sunshine focus:px-3 focus:py-2 focus:font-display focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content" className="flex-1" data-snippet={CONSULTATION.copilotSnippet}>
        {children}
      </main>
      <SectionRise />
      <SwipeNudge />
      <OpenAnchor />
      <ConsultOffer message={waMessage} levelLink={levelLink} />
      <Footer image={footerImage} />
      <WhatsAppFab message={waMessage} chat={fabChat} />
      <AiArrival />
      <WaSourceTag />
    </div>
  );
}
