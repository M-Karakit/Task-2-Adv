import Hero from "../../components/Hero/Hero.jsx";
import OurBenefitSection from "../../components/OurBenefitSection/OurBenefitSection.jsx";
import OurTestimonialSection from "../../components/OurTestimonialSection/OurTestimonialSection.jsx";
import FaqSection from "../../components/FaqSection/FaqSection.jsx";
import NavigateSection from "../../components/NavigateSection/NavigateSection.jsx";
import {heroStats} from "../../Data/Home/Home.jsx";

const Home = () => {
    return (
        <div>
            <Hero stats={heroStats}></Hero>
            <OurBenefitSection></OurBenefitSection>
            <OurTestimonialSection></OurTestimonialSection>
            <FaqSection></FaqSection>
            <NavigateSection></NavigateSection>
        </div>
    );
};

export default Home;
