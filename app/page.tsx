import { createClient } from "@supabase/supabase-js";
import { getUpcomingEvents } from "@/lib/upcomingEvents";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import ClientFooter from "@/components/ClientFooter";
import Hero from "@/components/Hero";
import LazySections from "../components/LazySections";
import Navbar from "@/components/Navbar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ProjectsEvents from "@/components/ProjectsEvents";
// import Achievements from "@/components/Achievements"; // hidden for now
import HashScrollHandler from "@/components/HashScrollHandler";
import Officers from "@/components/officers/Officers";

// Rebuilt at most once a minute; the hero also refreshes its events in the browser.
export const revalidate = 60;

/** Cookieless anon client: public data only, and it keeps this page static. */
async function upcomingEvents() {
  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return (await getUpcomingEvents(supabase)).data;
  } catch {
    return null; // The browser fetches them instead.
  }
}

export default async function Home() {
  return (
    <main className="w-full relative selection:bg-neon selection:text-navy">
      <HashScrollHandler />
      <ScrollProgressBar />
      <Navbar />
      <Hero initialEvents={await upcomingEvents()} />
      <Banner />
      <LazySections />
      <ProjectsEvents />
      {/* <Achievements /> */}
      <Officers />
      <Contact />
      <ClientFooter />
    </main>
  );
}
