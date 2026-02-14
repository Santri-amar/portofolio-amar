import { useEffect, useState } from "react";
import axios from "axios";
import { Button, Col, Container, Row, Spinner } from "reactstrap";
import profilePhoto from "../assets/Gemini_Generated_Image_a4npufa4npufa4np.png";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/posts?limit=5");
        setPosts(response.data.posts);
      } catch (err) {
        setError("Gagal mengambil data");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <section className="hero-shell py-4 py-md-5">
      <Container>
        <div className="hero-panel p-4 p-md-5">
          <Row className="align-items-center g-4">
            <Col md="6">
              <p className="hero-kicker mb-2">HELLO</p>
              <h1 className="hero-title mb-3">
                I&apos;m <span className="text-danger">Ahmad Faisal Amar</span>
              </h1>
              <p className="hero-subtitle mb-4">
                Front End learner yang fokus membangun website modern, responsif,
                dan nyaman digunakan.
              </p>

              <Button
                tag="a"
                href="/cv.pdf"
                download
                color="danger"
                className="px-4 rounded-0"
              >
                DOWNLOAD CV
              </Button>
            </Col>

            <Col md="6">
              <div className="hero-photo-wrap text-center">
                <img
                  className="hero-photo img-fluid"
                  src={profilePhoto}
                  alt="Professional portrait"
                />
              </div>
            </Col>
          </Row>

          <div className="mt-4 pt-3 border-top">
            <p className="small text-uppercase fw-semibold mb-2">
              Latest API Posts (Axios)
            </p>

            {loading && (
              <p className="mb-0">
                <Spinner size="sm" className="me-2" />
                Loading data...
              </p>
            )}

            {error && <p className="text-danger mb-0">{error}</p>}

            {!loading && !error && (
              <ul className="mb-0 ps-3">
                {posts.map((post) => (
                  <li key={post.id} className="mb-1">
                    {post.title}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Home;
