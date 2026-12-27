
function About() {
  const values = [
    {
      number: "01",
      title: "Innovation",
      description:
        "We embrace modern ideas and technology to create better digital solutions.",
    },
    {
      number: "02",
      title: "Quality",
      description:
        "We focus on building reliable, user-friendly and high-quality products.",
    },
    {
      number: "03",
      title: "Commitment",
      description:
        "We value our clients' goals and work towards delivering meaningful results.",
    },
  ];

  return (
    <main className="about-page">

      {/* About Hero */}

      <section className="about-hero container">
        <div className="about-content">
          <p className="about-tagline">
            ABOUT OUR COMPANY
          </p>

          <h1>
            Turning Ideas Into
            <br />
            <span>Digital Solutions.</span>
          </h1>

          <p className="about-description">
            AISHA INFOTECH is a technology-focused digital
            solutions company dedicated to helping businesses
            build, grow and succeed in the digital world.
          </p>

          <p className="about-description">
            We focus on creating modern websites, web
            applications, mobile apps and custom software
            solutions that meet real business needs.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}

      <section className="about-mission-section">
        <div className="container">
          <div className="row g-4">

            <div className="col-12 col-md-6">
              <div className="about-info-card h-100">
                <span>OUR MISSION</span>
                <h2>
                  Making Technology Work for Businesses.
                </h2>
                <p>
                  Our mission is to provide practical,
                  innovative and accessible digital solutions
                  that help businesses improve their presence,
                  productivity and growth.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="about-info-card h-100">
                <span>OUR VISION</span>
                <h2>
                  Creating a Smarter Digital Future.
                </h2>
                <p>
                  Our vision is to become a trusted digital
                  technology partner for businesses by
                  delivering meaningful and modern technology
                  experiences.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Core Values */}

      <section className="about-values-section container">
        <div className="about-section-heading">
          <p>WHAT DEFINES US</p>
          <h2>Our Core Values</h2>
          <span>
            The principles that guide our work and relationships.
          </span>
        </div>

        <div className="row g-4">
          {values.map((value) => (
            <div className="col-12 col-md-6 col-lg-4" key={value.number}>
              <div className="about-value-card h-100">
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}

export default About;
