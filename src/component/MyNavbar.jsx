import { useState } from "react";
import { Link, NavLink as RouterNavLink } from "react-router-dom";
import {
  Collapse,
  Container,
  Nav,
  NavItem,
  Navbar,
  NavbarToggler,
} from "reactstrap";

const menuItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const MyNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Navbar expand="md" className="bg-transparent pt-2 pt-md-4 pb-0 border-0">
      <Container
        className="bg-white py-3 px-3 px-md-4 shadow-sm"
        style={{ maxWidth: "1220px" }}
      >
        <Link to="/" className="text-decoration-none d-flex align-items-center">
          <span
            style={{
              width: "50px",
              height: "12px",
              background: "linear-gradient(90deg, #8b8e94, #6d727c)",
              display: "inline-block",
            }}
          />
        </Link>

        <NavbarToggler
          onClick={toggleMenu}
          className="border-0 shadow-none p-1"
          aria-label="Toggle navigation"
        />

        <Collapse isOpen={isOpen} navbar className="justify-content-md-center">
          <Nav
            className="mx-0 mx-md-auto flex-column flex-md-row align-items-start align-items-md-center gap-1 mt-3 mt-md-0"
            navbar
          >
            {menuItems.map((item) => (
              <NavItem key={item.label}>
                <RouterNavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `text-decoration-none text-uppercase fw-semibold px-2 py-1 ${
                      isActive ? "text-danger" : "text-secondary"
                    }`
                  }
                  style={{ fontSize: "10px", letterSpacing: "0.09em" }}
                  end={item.path === "/"}
                >
                  {item.label}
                </RouterNavLink>
              </NavItem>
            ))}
          </Nav>
        </Collapse>

      </Container>
    </Navbar>
  );
};

export default MyNavbar;
