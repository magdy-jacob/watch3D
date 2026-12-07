import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import WatchStage from "@/components/WatchStage";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Story from "@/components/Story";
import Featured from "@/components/Featured";
import Collection from "@/components/Collection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="page-bg grain relative min-h-svh overflow-x-clip">
      <Backdrop />
      <WatchStage />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Highlights />
        <Story />
        <Featured />
        <Collection />
      </main>
      <Footer />
    </div>
  );
}
