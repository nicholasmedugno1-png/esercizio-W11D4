import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router";

const MyHeader = () => {
    return (
        <header className="sticky-top">
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>

          <Navbar.Brand as={Link} to='/'>SpaceFlight News</Navbar.Brand>

          <Nav className="ms-auto">

            <Nav.Link as={NavLink} to='/'>Notizie</Nav.Link>

            <Nav.Link as={NavLink} to='/save'>Salvate (0)</Nav.Link>

          </Nav>
        </Container>
      </Navbar>
      </header>
    )
}
export default MyHeader;