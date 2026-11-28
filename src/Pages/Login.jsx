import { useState } from 'react'
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap'
import Swal from 'sweetalert2'

const Login = () => {
  
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  

  const handleSubmit = (event) => {
    event.preventDefault()

    
    

    if (password !== passwordConfirmation) {
      setMessage('Las contraseñas no coinciden.')
      Swal.fire({
        icon: 'error',
        title: 'Las contraseñas no coinciden',
        text: 'Verificá ambos campos antes de crear la cuenta.',
        confirmButtonColor: '#198754',
      })
      return
    }

  }

  const toggleMode = () => {
    setIsRegistering((prev) => !prev)
    setPassword('')
    setPasswordConfirmation('')
    setMessage('')
  }

  return (
    <>
      <main>
        <Container fluid className="min-vh-100 d-flex align-items-center bg-success-subtle py-5">
          <Row className="justify-content-center w-100">
            <Col xs={12} sm={10} md={7} lg={5} xl={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body className="p-4 p-md-5">
                  <h1 className="h3 mb-2 text-center">
                    {isRegistering ? 'Crear cuenta' : 'Iniciar sesión'}
                  </h1>
                  <p className="text-secondary mb-4 text-center">
                    {isRegistering ? 'Completa tus datos para registrarte' : 'Ingresa tus datos para continuar'}
                  </p>

                  <Form key={isRegistering ? 'register' : 'login'} onSubmit={handleSubmit}>
                    {isRegistering && (
                      <Form.Group className="mb-3" controlId="registerName">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Tu nombre"
                          autoComplete="name"
                          required
                        />
                      </Form.Group>
                    )}

                    <Form.Group className="mb-3" controlId="loginEmail">
                      <Form.Label>Correo electrónico</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="nombre@ejemplo.com"
                        autoComplete="email"
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="loginPassword">
                      <Form.Label>Contraseña</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Tu contraseña"
                        autoComplete={isRegistering ? 'new-password' : 'current-password'}
                        minLength={isRegistering ? 8 : undefined}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                      />
                    </Form.Group>

                    {isRegistering && (
                      <Form.Group className="mb-3" controlId="passwordConfirmation">
                        <Form.Label>Confirmar contraseña</Form.Label>
                        <Form.Control
                          type="password"
                          placeholder="Repetí tu contraseña"
                          autoComplete="new-password"
                          onChange={(event) => setPasswordConfirmation(event.target.value)}
                          required
                        />
                      </Form.Group>
                    )}

                    {message && <Alert variant="info">{message}</Alert>}

                    <div className="d-flex justify-content-center">
                      <Button className="w-50" variant="success" type="submit">
                        {isRegistering ? 'Crear cuenta' : 'Ingresar'}
                      </Button>
                    </div>
                  </Form>

                  <div className="text-center mt-4">
                    <span className="text-secondary">
                      {isRegistering ? '¿Ya tenés cuenta?' : '¿No estás registrado?'}
                    </span>{' '}
                    <Button variant="link" className="p-0" type="button" onClick={toggleMode}>
                      {isRegistering ? 'Iniciar sesión' : 'Crear cuenta'}
                    </Button>
                  </div>

                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </>
  )
}

export default Login