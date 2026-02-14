import { Card, CardBody, Col, Container, Row } from "reactstrap";

const About = () => {
  return (
    <section className="pb-4 pb-md-5">
      <Container>
        <Card className="page-card">
          <CardBody className="p-4 p-md-5">
            <p className="hero-kicker mb-2">ABOUT ME</p>
            <h1 className="hero-title mb-3">
              Building clean interface and useful user experience
            </h1>
            <p className="hero-subtitle mb-4">
              Saya adalah pelajar Front End yang sedang fokus memperkuat dasar
              React, API integration, dan desain UI modern.
            </p>

            <Row className="g-4">
              <Col md="7">
                <h2 className="h5 mb-3">Profil Singkat</h2>
                <p className="mb-2">
                  Nama saya Ahmad Faisal Amar. Saya suka membuat tampilan website
                  yang terstruktur, rapi, dan responsif.
                </p>
                <p className="mb-2">
                  Saat ini saya sedang membangun project portofolio agar siap
                  masuk ke dunia kerja Front End.
                </p>
                <p className="mb-0">
                  Fokus saya: latihan konsisten, memahami alur kode, lalu
                  meningkatkan kualitas desain.
                </p>
              </Col>

              <Col md="5">
                <h2 className="h5 mb-3">Skills</h2>
                <div className="d-flex flex-wrap gap-2">
                  <span className="badge text-bg-light border">HTML</span>
                  <span className="badge text-bg-light border">CSS</span>
                  <span className="badge text-bg-light border">JavaScript</span>
                  <span className="badge text-bg-light border">React</span>
                  <span className="badge text-bg-light border">Axios</span>
                  <span className="badge text-bg-light border">Bootstrap</span>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Container>
    </section>
  );
};

export default About;
