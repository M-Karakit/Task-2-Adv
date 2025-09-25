import Banner from './components/Banner/Banner';
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Main from './components/Main/Main'


function App() {
  const footerColumns = [
    {
      title: 'Home',
      links: ['Features', 'Our Testimonials', 'FAQ']
    },
    {
      title: 'About Us',
      links: ['Our Mission', 'Our Vision', 'Awards and Recognitions', 'History', 'Teachers']
    },
    {
      title: 'Academics',
      links: ['Special Features', 'Gallery']
    },
    {
      title: 'Contact Us',
      links: ['Information', 'Map & Direction']
    },
  ];

  const footerInfo = [
    {
      icon: '/assets/imgs/mail.svg',
      text: 'hello@littlelearners.com'
    },
    {
      icon: '/assets/imgs/phone.svg',
      text: '+91 91813 23 2309'
    },
    {
      icon: '/assets/imgs/location.svg',
      text: 'Somewhere in the World'
    }
  ];

  const socialIcons = [
    {
      icon: '/assets/imgs/facebook.svg'
    },
    {
      icon: '/assets/imgs/twitter.svg'
    },
    {
      icon: '/assets/imgs/linkedin.svg'
    },
  ]

  return (
    <>
      <Header></Header>
      <Main></Main>
      <Footer
        info={footerInfo}
        columns={footerColumns}
        socialIcons={socialIcons}
      >
      </Footer>
    </>

  )
}

export default App
