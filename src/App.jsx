// import { Route, Routes } from "react-router-dom"
import CaseStudies from "./pages/CaseStudies"
import Company from "./pages/Company"
import ContactUs from "./pages/ContactUs"
import LandingPage from "./pages/LandingPage"
import Services from "./pages/Services"
import Team from "./pages/Team"
import Testimonials from "./pages/Testimonials"
import WorkingProcess from "./pages/WorkingProcess"
import AboutUs from "./pages/AboutUs"
import Nav from "./pages/Nav"
const App = () => {
  return (
    <div className="h-screen w-full font-[font1] px-[5vw] xl:px-[7vw] ">
       {/* <Routes>
        <Route path='/Services' element={<Services />} />
        <Route path='/Aboutus' element={<></>} />
        <Route path='/UseCases' element={<></>} />
        <Route path='/Pricing' element={<></>} />
        <Route path='/reqestQuote' element={<></>} />
      </Routes> */}
      <Nav/>
      <LandingPage/>
      <Company/>
      <Services/>
      <CaseStudies/>
      <WorkingProcess/>
      <Team/>
      <Testimonials/>
      <ContactUs/>
      <AboutUs/>
    </div>
  )
}

export default App
