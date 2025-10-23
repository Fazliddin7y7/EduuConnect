import "../App.css";
import styled from "styled-components";
import EduLogo from "../assets/logo.png";
import bgImg from "../assets/bgImg.png";
import HeroImgg from "../assets/HeroImage.png";

const Wrapper = styled.div`
  width: 100vw;
  min-height: 100vh;
  background-image: url(${bgImg});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.2);
    z-index: 0;
  }
`;

const Header = styled.header`
  width: 100%;
  position: fixed;  
  top: 0;
  left: 0;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background:white;
  z-index: 100;
`;

const Text1 = styled.h1`
  font-size: 20px;
  color: blue;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: blue;
  cursor: pointer;
`;

const Imgg = styled.img`
  width: 45px;
  height: 45px;
  object-fit: contain;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
`;

const NavLink = styled.a`
  font-size: 16px;
  text-decoration: none;
  color: #222222;
  cursor: pointer;
  margin-right: 40px;
  transition: 0.2s ease;
  font-weight: 500;

  &:hover {
    opacity: 0.6;
  }
`;

const HeroSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 120px;
  margin: 0 8%;
  z-index: 1;
  position: relative;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
  }
`;

const HeroContent = styled.div`
  max-width: 520px;
  margin-left:50px;
  z-index: 1;

  h1 {
    font-size: 46px;
    font-weight: 700;
    color: #0b1e6d;
    line-height: 1.2;
  }

  p {
    margin-top: 18px;
    font-size: 17px;
    color: #2d2d2d;
    line-height: 1.5;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 18px;
  margin-top: 24px;
`;

const PrimaryButton = styled.button`
  padding: 12px 26px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  background: #2563eb;
  color: #fff;
  font-size: 14px;

  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const PrimaryButtonn = styled.button`
  padding: 12px 26px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  margin-right:20px;
  cursor: pointer;
  background: #2563eb;
  color: #fff;
  font-size: 14px;
  margin-right:40px;
  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const SecondaryButton = styled.button`
  padding: 12px 26px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  border: 2px solid #2563eb;
  color: #2563eb;
  font-size: 16px;
  transition: 0.3s;

  &:hover {
    background: rgba(37,99,235,0.1);
  }
`;

const HeroImage = styled.img`
  width: 520px;
  max-width: 90%;
  margin-right:50px;
  margin-top: 80px;
  border-radius:20px;
  object-fit: contain;
  z-index: 1;
  @media (max-width: 900px) {
    margin-left: 0;
    margin-top: 40px;
  }
`;

/* ---------------- Section 1 : ABOUT ---------------- */

const AboutSection = styled.section`
  position: relative;
  z-index: 1;
  margin: 120px 8% 0 8%;
  padding: 60px 40px;
  border-radius: 20px;
  backdrop-filter: blur(12px);
  background: rgba(255,255,255,0.45);

  @media (max-width: 900px) {
    padding: 40px 20px;
  }
`;

const AboutTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  color: #0b1e6d;
  text-align: center;
  margin-bottom: 40px;
`;

const AboutGrid = styled.div`
  display: flex;
  gap: 28px;
  justify-content: center;
  flex-wrap: wrap;
`;

const AboutItem = styled.div`
  flex: 1 1 240px;
  max-width: 300px;
  text-align: center;
  padding: 20px;
`;

const AboutIcon = styled.div`
  font-size: 38px;
  margin-bottom: 14px;
`;

const AboutText = styled.p`
  font-size: 16px;
  color: #2b2b2b;
`;

/* ---------------- Section 2 : COURSES ---------------- */

const CoursesSection = styled.section`
  position: relative;
  z-index: 1;
  margin: 120px 8% 0 8%;
  text-align: center;
`;

const CoursesTitle = styled.h2`
  font-size: 36px;
  font-weight: 700;
  color: #0b1e6d;
  margin-bottom: 50px;
`;

const CoursesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 34px;
  justify-content: center;
`;

const CourseCard = styled.div`
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(10px);
  padding: 28px;
  border-radius: 18px;
  max-width: 300px;
  width: 100%;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px) scale(1.02);
    box-shadow: 0 10px 25px rgba(0,0,0,0.18);
  }
`;

const CourseEmoji = styled.div`
  font-size: 40px;
  margin-bottom: 14px;
`;

const CourseText = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 16px;
`;

const EnrollButton = styled.button`
  padding: 10px 22px;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  font-size: 15px;
  margin-top: 8px;
  background: linear-gradient(135deg,#2563eb,#3b82f6);
  color: #fff;
  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

/* ---------------- FOOTER ---------------- */

const Footer = styled.footer`
  margin-top: 140px;
  width: 177vh;
  background: #0b0b0b;
  color: #fff;
  padding: 60px 8%;
  position: relative;
  z-index: 2;
`;

const FooterGrid = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const FooterCol = styled.div`
  min-width: 200px;
  margin-bottom: 20px;

  h4 {
    font-size: 18px;
    margin-bottom: 18px;
  }

  p, a {
    color: #d4d4d4;
    font-size: 15px;
    text-decoration: none;
    display: block;
    margin-bottom: 8px;
  }
`;

const Home = () => {
  return (
    <>
      <Wrapper>

        <Header>
          <Logo><Imgg src={EduLogo} /><Text1>Edu Connect</Text1></Logo>
          <Nav>
            <NavLink>Home</NavLink>
            <NavLink>About</NavLink>
            <NavLink>Contact</NavLink>
            <PrimaryButtonn>Explore Courses</PrimaryButtonn>
          </Nav>
        </Header>

        <HeroSection>
          <HeroContent>
            <h1>Empower Your Learning Journey</h1>
            <p>Discover world-class courses, connect with expert instructors,
              and unlock your potential with our comprehensive learning platform.</p>
            <Buttons>
              <PrimaryButton>Explore Courses</PrimaryButton>
              <SecondaryButton>Watch Demo</SecondaryButton>
            </Buttons>
          </HeroContent>

          <HeroImage src={HeroImgg} alt="students studying" />
        </HeroSection>

        {/* ABOUT SECTION */}
        <AboutSection>
          <AboutTitle>Why Choose Edu Connect?</AboutTitle>
          <AboutGrid>
            <AboutItem>
              <AboutIcon>🚀</AboutIcon>
              <AboutText>Boost your career with expert-led programs.</AboutText>
            </AboutItem>
            <AboutItem>
              <AboutIcon>🎯</AboutIcon>
              <AboutText>Learn anytime, anywhere with flexible schedules.</AboutText>
            </AboutItem>
            <AboutItem>
              <AboutIcon>🤝</AboutIcon>
              <AboutText>Connect with mentors and global learners.</AboutText>
            </AboutItem>
          </AboutGrid>
        </AboutSection>

        {/* COURSES SECTION */}
        <CoursesSection>
          <CoursesTitle>Featured Courses</CoursesTitle>
          <CoursesGrid>
            <CourseCard>
              <CourseEmoji>💻</CourseEmoji>
              <CourseText>Web Development</CourseText>
                <CourseText>500.000. So'm</CourseText>
              <EnrollButton>Enroll Now</EnrollButton>
            </CourseCard>

            <CourseCard>
              <CourseEmoji>🎨</CourseEmoji>
              <CourseText>UI/UX Design</CourseText>
                <CourseText>800.000. So'm</CourseText>
              <EnrollButton>Enroll Now</EnrollButton>
            </CourseCard>

            <CourseCard>
              <CourseEmoji>📈</CourseEmoji>
              <CourseText>Business & Marketing</CourseText>
              <CourseText>1.000.000. So'm</CourseText>
              <EnrollButton>Enroll Now</EnrollButton>
            </CourseCard>
          </CoursesGrid>
        </CoursesSection>

        {/* FOOTER */}
        <Footer>
          <FooterGrid>
            <FooterCol>
              <h4>Edu Connect</h4>
              <p>Building the future of education.</p>
            </FooterCol>

            <FooterCol>
              <h4>Links</h4>
              <a>Home</a>
              <a>About</a>
              <a>Contact</a>
            </FooterCol>

            <FooterCol>
              <h4>Contact</h4>
              <p>info@educonnect.com</p>
              <p>+998 90 000 00 00</p>
            </FooterCol>
          </FooterGrid>
        </Footer>

      </Wrapper>
    </>
  )
};

export default Home;
