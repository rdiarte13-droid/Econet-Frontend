
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Button,
  Card,
  Col,
  Container,
  Form,
  Row
} from 'react-bootstrap'

const Login = () => {
  const navigate = useNavigate()
  const [isRegistering, setIsRegistering] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')

  const [message, setMessage] = useState('')

  // Obtener los usuarios guardados en el navegador
  const obtenerUsuarios = () => {
    try {
      return JSON.parse(localStorage.getItem('econet_usuarios')) || []
    } catch {
      return []
    }
  }

  // Registrar o iniciar sesión
  const handleSubmit = (event) => {
    event.preventDefault()

    const correo = email.trim().toLowerCase()
    const usuarios = obtenerUsuarios()

    if (isRegistering) {

      // Comprobar que las contraseñas coincidan
      if (password !== passwordConfirmation) {
        setMessage('Las contraseñas no coinciden.')
        return
      }

      // Comprobar si el correo ya está registrado
      const usuarioExiste = usuarios.find(
        (usuario) => usuario.email === correo
      )

      if (usuarioExiste) {
        setMessage('Este correo ya está registrado.')
        return
      }

      // Crear el nuevo usuario
      const nuevoUsuario = {
        name: name,
        email: correo,
        password: password
      }

      usuarios.push(nuevoUsuario)

      // Guardar los usuarios en el navegador
      localStorage.setItem(
        'econet_usuarios',
        JSON.stringify(usuarios)
      )

      setMessage('¡Cuenta creada correctamente! Ya podés iniciar sesión.')

      setIsRegistering(false)
      setPassword('')
      setPasswordConfirmation('')

    } else {

      // Buscar el usuario registrado
      const usuarioEncontrado = usuarios.find(
        (usuario) =>
          usuario.email === correo &&
          usuario.password === password
      )

      if (!usuarioEncontrado) {
        setMessage('Correo o contraseña incorrectos.')
        return
      }

      navigate('/')
    }
  }

  // Cambiar entre registro e inicio de sesión
  const toggleMode = () => {
    setIsRegistering((prev) => !prev)

    setName('')
    setEmail('')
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
                    {isRegistering
                      ? 'Completa tus datos para registrarte'
                      : 'Ingresa tus datos para continuar'}
                  </p>

                  <Form
                    key={isRegistering ? 'register' : 'login'}
                    onSubmit={handleSubmit}
                  >

                    {isRegistering && (
                      <Form.Group className="mb-3" controlId="registerName">

                        <Form.Label>Nombre</Form.Label>

                        <Form.Control
                          type="text"
                          placeholder="Tu nombre"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => setName(event.target.value)}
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
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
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
                        value={password}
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
                          value={passwordConfirmation}
                          onChange={(event) => setPasswordConfirmation(event.target.value)}
                          required
                        />

                      </Form.Group>
                    )}

                    {message && (
                      <Alert variant="info">
                        {message}
                      </Alert>
                    )}

                    <div className="d-flex justify-content-center">

                      <Button className="w-50" variant="success" type="submit">
                        {isRegistering ? 'Crear cuenta' : 'Ingresar'}
                      </Button>

                    </div>

                  </Form>

                  <div className="text-center mt-4">

                    <span className="text-secondary">
                      {isRegistering
                        ? '¿Ya tenés cuenta?'
                        : '¿No estás registrado?'}
                    </span>{' '}

                    <Button
                      variant="link"
                      className="p-0"
                      type="button"
                      onClick={toggleMode}
                    >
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
