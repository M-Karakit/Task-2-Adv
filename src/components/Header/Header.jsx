import NavBar from "../NavBar/NavBar.jsx";
import Hero from "../Hero/Hero.jsx";
import Banner from "../Banner/Banner.jsx";

const Header = () => {
    const heroStats = [
        { value: '+7000', label: 'Students Passed Out'},
        { value: '+37', label: 'Awards & Recognitions'},
        { value: '+15', label: 'Experience Educators'}
    ];

  return (
    <header>
      <Banner></Banner>
      <NavBar></NavBar>
      <Hero stats={heroStats}></Hero>
    </header>
  )
}

export default Header
