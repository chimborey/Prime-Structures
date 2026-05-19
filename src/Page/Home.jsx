import Home_Construrction from "../Components/Homes/Home_Construrction";
import Home_Contact from "../Components/Homes/Home_Contact";
import Home_Hero from "../Components/Homes/Home_Hero";
import Home_Projects from "../Components/Homes/Home_Projects";
import Home_Services from "../Components/Homes/Home_Services";
import Home_Testimonails from "../Components/Homes/Home_Testimonails";
import Home_Working from "../Components/Homes/Home_Working";





export default function Home() {
      return (
            <>
                  {/* Home_Hero Section for Components in the HomeComponent */}
                  <Home_Hero />
                  {/* Home_Construrction Section for Components in the HomeComponent */}
                  <Home_Construrction />
                  {/* Home_Service Section for Components in the HomeComponent */}
                  <Home_Services />
                  {/* Home_Projects Section for Components in the HomeComponent */}
                  <Home_Projects />
                  {/* Home_Working Section for Components in the HomeComponent */}
                  <Home_Working />
                  {/* Home_Testimonails Section for Components in the HomeComponent */}
                  <Home_Testimonails />
                  {/* Home_Contact Section for Components in the HomeComponent */}
                  <Home_Contact />
            </>
      )
}