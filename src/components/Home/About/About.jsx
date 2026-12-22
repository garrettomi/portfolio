import AboutText from "./AboutText/AboutText";
import AboutComposition from "./AboutComposition/AboutComposition";

const ABOUT_TEXT_FIRST_SECTION = (
  <>
    Hi, I'm Garrett and I'm a software engineer originally from the San
    Francisco Bay Area, now living in Japan for over seven years. As a 4th
    generation Japanese American, or yonsei, moving to Japan was my way to get
    closer to my ancestral roots until it actually became my new home. I live in
    seaside Kamakura with my wife, son and now newborn daughter since we
    preferred the beaches and mountains with the hustle and bustle of Tokyo
    accessible and an arm's reach (you can read more about my move{" "}
    <a
      href="https://japan-dev.com/blog/living-and-working-remotely-from-kamakura"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      here
    </a>
    ). If I'm not coding, you can find me roasting coffee at home, going for a
    run along the coast, or reading something related to metafiction or history.
    On a side note, hit me up if you want to know my favorite coffee shops in
    the area.
  </>
);
const ABOUT_TEXT_SECOND_SECTION = (
  <>
    It started with a pandemic. I'm sure you know which one I'm talking about.
    But anyways, it literally took something as disruptive as a pandemic to
    shake up my life in education and make think outside the box. Coding. I was
    always convinced that I was a “right-brained” thinker, that numbers and
    computers were scary. But scarier than numbers and computers were the
    thoughts of a never-ending pandemic and non-stop zoom rooms and the
    overplayed question that even today still lives rent-free in my brain: “is
    this the new normal?” So I began building, starting with HTML and CSS. Basic
    static pages mounted on git pages. And mind you, this was all before LLM's
    and AI were even publicly accessible so this revelation really felt magical.
    Magical enough for me to go headfirst into the world of programming and take
    a deep dive away from the world of education. Since then, it's been a
    never-ending journey of humbling myself and learning; discovering what I can
    do with my newfound talents to make technical work accessible for everyone
    in the room — including “right-brained only” people like myself. Read about
    my full journey{" "}
    <a
      href="https://japan-dev.com/blog/landing-my-first-developer-job-as-a-coding-bootcamp-grad"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      here
    </a>
    .
  </>
);

const About = () => {
  return (
    <section className="section-about" id="about">
      <div className="u-center-text u-margin-bottom-big">
        <h2 className="heading-secondary">About Me</h2>
      </div>
      <div className="row">
        <div className="col-1-of-2">
          <h3 className="heading-tertiary u-margin-bottom-small">Who am I?</h3>
          <AboutText text={ABOUT_TEXT_FIRST_SECTION} />
          <h3 className="heading-tertiary u-margin-bottom-small">
            From educator to engineer
          </h3>
          <AboutText text={ABOUT_TEXT_SECOND_SECTION} />
        </div>
        <div className="col-1-of-2">
          <AboutComposition />
        </div>
      </div>
    </section>
  );
};

export default About;
