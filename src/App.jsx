import { useTheme } from "@heroui/react";
import Navbar from "./Navbar/Navbar";
import Hero from "./Hero/Hero";
import Features from "./Features/Features";
import Testimonials from "./Testimonials/Testimonials";
import Pricing from "./Pricing/Pricing";
import TakeFlight from "./TakeFlight/TakeFlight";
import Footer from "./Footer/Footer";

function App() {
  const { resolvedTheme, theme, setTheme } = useTheme("system");
  console.log(theme, resolvedTheme);
  // if()
  // if (!localStorage.getItem("heroui-theme")) {
  //   console.log("user msh mkhtar");
  //   console.log(resolvedTheme);
  //   localStorage.setItem("heroui-theme", "light");
  // }
  // console.log(document.startViewTransition());

  return (
    <>
      <Navbar theme={resolvedTheme} setTheme={setTheme} />
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <TakeFlight />
      <Footer />
    </>
  );
}

export default App;
