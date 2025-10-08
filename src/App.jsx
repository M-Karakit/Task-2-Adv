import { Route, Routes } from 'react-router-dom';
import Home from "./Pages/Home/Home.jsx";
import NavBar from "./components/NavBar/NavBar.jsx";
import Banner from "./components/Banner/Banner.jsx";
import Footer from "./components/Footer/Footer.jsx";
import {footerColumns, footerInfo, socialIcons} from "./Data/FooterData/FooterData.jsx";
import About from "./Pages/About/About.jsx";
import Academics from "./Pages/Academics/Academics.jsx";

function App() {

  return (
    <>
        <Banner></Banner>
        <NavBar></NavBar>
        <Routes>
          <Route path='/' element= {<Home />} />
          <Route path='/about' element= {<About />} />
          <Route path='/academic' element= {<Academics />} />
        </Routes>
        <Footer info={footerInfo} columns={footerColumns} socialIcons={socialIcons}></Footer>
    </>

  )
}

export default App
