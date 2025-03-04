import React, { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { User } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import { MdOutlineAccountBalance } from "react-icons/md";
import "../Component/header.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Navbar bg="primary" variant="dark" expand="md" className="shadow-lg custom-navbar">
      <Container style={{marginLeft:"15%"}}>
        <MdOutlineAccountBalance className="header-icon" />
        <Navbar.Brand href="/">Accounting Software</Navbar.Brand>
        <Navbar.Toggle onClick={() => setIsOpen(!isOpen)} />
        <Navbar.Collapse in={isOpen}>
          <Nav className="ms-auto">
            <Nav.Link href="/registrationPage">Registration</Nav.Link>
            <Nav.Link href="/loginPage">Login</Nav.Link>              
          </Nav>
          <Button variant="outline-light" className="account-icon">
            <User size={24} />
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
