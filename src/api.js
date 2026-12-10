import axios from 'axios';
const http = axios.create({baseURL:'/api'});
export const listar = async () => (await http.get('/productos')).data;
export const sesion = async () => (await http.get('/sesion')).data;
async function enviar(method,url,data) {
    const {csrf} = await sesion();
    return http.request({method,url,data,headers:{'X-CSRF-TOKEN':csrf}});
}
export const ingresar = (username,password) => enviar('post','/login',new URLSearchParams({username,password}));
export const salir = () => enviar('post','/logout');
export const guardar = ({id,...datos}) => id ? enviar('put','/productos/'+id,datos) : enviar('post','/productos',datos);
export const eliminar = id => enviar('delete','/productos/'+id);
