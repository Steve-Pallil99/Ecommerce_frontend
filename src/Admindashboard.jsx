import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Row from 'react-bootstrap/Row';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, Tooltip, CartesianGrid } from 'recharts';

function Admindashboard() {
  const [userCount, setUserCount] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const [idata, setIdata] = useState(0); 

  useEffect(() => {
    fetch("http://localhost:3000/DashboardCount", {
      headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(data => {
        setUserCount(data.userCount);
        setItemCount(data.itemCount);
      })
      .catch(() => {
        setUserCount(0);
        setItemCount(0);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/ChartData", {
      headers: { "Authorization": "Bearer " + localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const formatted = result.chartData.map(entry => ({
            name: monthNames[entry._id - 1],
            count: entry.count
          }));

          setIdata(formatted);
        } else {
          setIdata([]);
        }
      })
      .catch(() => setIdata([]));
  }, []);

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand>Admin Dashboard</Navbar.Brand>
          <Navbar.Toggle aria-controls="admin-navbar-nav" />
          <Navbar.Collapse id="admin-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="/ManageUsers">Manage Users</Nav.Link>
              <Nav.Link href="/ManageItems">Manage Items</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>User Count</Card.Title>
                <Card.Text>There are currently <strong>{userCount}</strong> users.</Card.Text>
                <Button variant="primary">Manage Users</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={6} lg={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>Item Count</Card.Title>
                <Card.Text>There are currently <strong>{itemCount}</strong> items.</Card.Text>
                <Button variant="success">Manage Items</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="justify-content-center mt-4">
          <Col xs={12} md={10} lg={8}>
            <Card className="p-3">
              <Card.Title className="text-center">User Registration Statistics</Card.Title>
              <LineChart width={600} height={350} data={idata} style={{ margin: "0 auto" }}>
                <XAxis dataKey="name" />
                <Tooltip />
                <CartesianGrid stroke="#e0e0e0" />
                <Line type="monotone" dataKey="count" stroke="#0000ff" />
              </LineChart>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Admindashboard;
