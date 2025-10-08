import HeroHeader from '../../components/HeroHeader/HeroHeader';
import OurMissionSection from '../../components/OurMissionSection/OurMissionSection';
import OurMemberSection from '../../components/OurMemberSection/OurMemberSection';
import OurHistorySection from '../../components/OurHistorySection/OurHistorySection';
import OurAchievementsSection from '../../components/OurAchievementsSection/OurAchievementsSection';
import { ourMissionCards, ourMemberCards, ourHistoryCards, ourHistoryContents, achievementCards } from '../../Data/AboutPageData/AboutPageData';

const About = () => {
  return (
    <div>
      <HeroHeader
        lable={'Overview'}
        title={'Welcome to Little Learners Academy'}
        subTitle={'A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential.'}
      />
      <OurMissionSection cards={ourMissionCards}/>
      <OurAchievementsSection cards={achievementCards} />
      <OurMemberSection  cards={ourMemberCards}/>
      <OurHistorySection cards={ourHistoryCards} contents={ourHistoryContents} />
    </div>
  )
}

export default About
