import {useEffect,useState} from 'react';
import {Routes,Route,Navigate,Link,useNavigate} from 'react-router-dom';
import {Container,Form,Button,Navbar,Nav} from 'react-bootstrap';
import {ingresar,salir,sesion,listar} from './api';
import App from './App';
import Administracion from './Administracion';
function Login({alIngresar}) {
    const [error,setError] = useState('');
    const navegar = useNavigate();
    async function enviar(e) {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        try {await ingresar(datos.get('usuario'),datos.get('clave')); await alIngresar(); navegar('/admin');}
        catch {setError('No se pudo ingresar. Revisa tus credenciales y la conexión.');}
    }
    return <main className="container py-4"><h1>Ingreso de administración</h1><Form onSubmit={enviar}>
    <Form.Group controlId="usuario"><Form.Label>Usuario</Form.Label><Form.Control name="usuario" autoComplete="username" required /></Form.Group>
    <Form.Group controlId="clave"><Form.Label>Contraseña</Form.Label><Form.Control name="clave" type="password" autoComplete="current-password" required /></Form.Group>
    <Button type="submit" className="mt-3">Ingresar</Button><p role="alert">{error}</p></Form></main>;
}
export default function Tienda() {
    const [productos,setProductos] = useState(null);
    const [admin,setAdmin] = useState(false);
    const [error,setError] = useState('');
    const recargar = async () => setProductos(await listar());
    const autenticar = async () => setAdmin((await sesion()).autenticado);
    async function iniciar() {
        setError('');
        try {await autenticar(); await recargar();} catch {setError('No se pudo conectar con el servidor.');}
    }
    useEffect(()=>{iniciar();},[]);
    if(error) return <Container><p role="alert">{error}</p><Button onClick={iniciar}>Reintentar</Button></Container>;
    if(productos===null) return <p>Cargando catálogo…</p>;
    return <><Navbar bg="light"><Container><Nav><Nav.Link as={Link} to="/">Catálogo</Nav.Link>
    <Nav.Link as={Link} to="/admin">Administración</Nav.Link></Nav>
    {admin && <Button onClick={async()=>{try {await salir(); setAdmin(false);} catch {setError('Error al cerrar sesión.');}}}>Cerrar sesión</Button>}</Container></Navbar>
    <Routes><Route path="/" element={<App productos={productos}/>}/><Route path="/login" element={<Login alIngresar={autenticar}/>}/>
    <Route path="/admin" element={admin?<Administracion productos={productos} recargar={recargar}/>:<Navigate to="/login" replace/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/></Routes></>;
}
