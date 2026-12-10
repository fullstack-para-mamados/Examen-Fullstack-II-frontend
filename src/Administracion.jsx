import {useState} from 'react';
import {Form,Button,Table} from 'react-bootstrap';
import {guardar,eliminar} from './api';
import {validarProducto} from './utils/validarProducto';
import semillas from './data/productos';
const inicial = {nombre:'',precio:'',categoria:'Videojuego',imagen:semillas[0].imagen};
export default function Administracion({productos,recargar}) {
    const [form,setForm] = useState(inicial);
    const [mensaje,setMensaje] = useState('');
    const [ocupado,setOcupado] = useState(false);
    const cambiar = e => setForm({...form,[e.target.name]:e.target.value});
    async function operar(accion) {
        setOcupado(true);
        setMensaje('');
        try { await accion(); setForm(inicial); await recargar(); setMensaje('Catálogo actualizado.'); }
        catch { setMensaje('No se pudo completar la operación. Revisa la conexión y la sesión.'); }
        finally {setOcupado(false);}
    }
    function enviar(e) {
        e.preventDefault();
        const error = validarProducto(form);
        if (error) return setMensaje(error);
        operar(()=>guardar({...form,precio:Number(form.precio)}));
    }
    return <main className="container py-4"><h1>Administrar catálogo</h1>
        <Form onSubmit={enviar}><fieldset disabled={ocupado}><legend>{form.id?'Editar videojuego':'Nuevo videojuego'}</legend>
        {['nombre','precio','categoria'].map(campo=><Form.Group key={campo} controlId={'producto-'+campo} className="mb-2">
            <Form.Label>{{nombre:'Nombre',precio:'Precio en pesos',categoria:'Categoría'}[campo]}</Form.Label>
            <Form.Control name={campo} value={form[campo]} onChange={cambiar} placeholder={{nombre:'Ej. Elden Ring',precio:'39990',categoria:'Videojuego'}[campo]} />
        </Form.Group>)}
        <Form.Group controlId="portada"><Form.Label>Portada</Form.Label><Form.Select name="imagen" value={form.imagen} onChange={cambiar}>
        {semillas.map(p=><option key={p.id} value={p.imagen}>{p.nombre}</option>)}</Form.Select></Form.Group>
        <Button type="submit" className="my-2">Guardar</Button> <Button variant="secondary" onClick={()=>setForm(inicial)}>Cancelar</Button>
        </fieldset></Form><p role="status">{mensaje}</p>
        <Table responsive striped><thead><tr><th>Juego</th><th>Precio</th><th>Acciones</th></tr></thead><tbody>
        {productos.map(p=><tr key={p.id}><td>{p.nombre}</td><td>{p.precio}</td><td>
        <Button disabled={ocupado} onClick={()=>setForm({...p})}>Editar</Button>{' '}
        <Button disabled={ocupado} variant="danger" onClick={()=>window.confirm('¿Eliminar '+p.nombre+'?') && operar(()=>eliminar(p.id))}>Eliminar</Button>
        </td></tr>)}</tbody></Table></main>;
}
