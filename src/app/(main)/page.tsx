import HeroSection from "./(home)/HeroSection";
import Footer from "@/components/ui/bar/Footer";
import SpecialDishes from "./(home)/SpecialDishes";
import WelcomeSection from "./(home)/WelcomeSection";
import ExpertChef from "./(home)/ExpertChef";
import Testimonials from "./(home)/Testimonials";
import Newsletter from "./(home)/Newsletter";
import { MotionProvider } from "@/lib/motion";
import { getSpecialDishes } from "@/db/queries";

export default async function Home() {
  // Cached read from Neon; the dashboard refreshes it when something is saved
  const specialDishes = await getSpecialDishes();

  return (
    <MotionProvider>
      <div className="">
        <HeroSection/>
        <SpecialDishes dishes={specialDishes}/>
        <WelcomeSection/>
        <ExpertChef/>
        <Testimonials/>
        <Newsletter/>
        <Footer/>
      </div>
    </MotionProvider>
  );
}
