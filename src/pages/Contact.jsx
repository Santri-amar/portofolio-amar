import { Card, CardBody, Col, Container, Row } from "reactstrap";

const Contact = () => {
  return (
    <section className="pb-4 pb-md-5">
      <Container>
        <Card className="page-card">
          <CardBody className="p-4 p-md-5">
            <p className="hero-kicker mb-2">CONTACT</p>
            <h1 className="hero-title mb-3">Let&apos;s work together</h1>
            <p className="hero-subtitle mb-4">
              Kalau kamu punya ide project web, kamu bisa hubungi saya lewat
              kontak di bawah ini.
            </p>

            <Row className="g-4">
              <Col md="7">
                <h2 className="h5 mb-3">Informasi Kontak</h2>
                <p className="mb-2">
                  Email:{" "}
                  <a href="mailto:ahmadfaisalamar11@gmail.com">
                    ahmadfaisalamar11@gmail.com
                  </a>
                </p>
                <p className="mb-2">
                  Instagram:{" "}
                  <a
                    href="https://www.instagram.com/sntri_z/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    @sntri_z
                  </a>
                </p>
                <p className="mb-0">
                  GitHub:{" "}
                  <a
                    href="https://github.com/Santri-amar"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/Santri-amar
                  </a>
                </p>
              </Col>

              <Col md="5">
                <h2 className="h5 mb-3">Quick Links</h2>
                <ul className="mb-0 ps-3">
                  <li className="mb-2">
                    <a
                      href="mailto:ahmadfaisalamar11@gmail.com"
                      className="text-decoration-none"
                    >
                      Kirim Email
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="https://www.instagram.com/sntri_z/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-decoration-none"
                    >
                      Buka Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Santri-amar"
                      target="_blank"
                      rel="noreferrer"
                      className="text-decoration-none"
                    >
                      Buka GitHub
                    </a>
                  </li>
                </ul>
              </Col>
            </Row>
          </CardBody>
        </Card>
      </Container>
    </section>
  );
};

export default Contact;
