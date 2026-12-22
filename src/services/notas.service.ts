import type { Nota } from '../types/notas';
import { api } from './api';

export function listarNotas(){
    return api('/notas');
}

export function listarNotaAlumno(id_alumno: number) {
    return api(`/notas/${id_alumno}`,{
        method: 'GET'
    });
}

export function crearNota(nota:Nota) {
    return api('/notas', {
        method: 'POST',
        body: JSON.stringify(nota)
    })
    
}

export function actualizarNota(id: number,nota:Nota) {
    return api(`/notas/${id}`,{
        method: 'PUT',
        body: JSON.stringify(nota)
    })
}

export function eliminarNota(id:number) {
    return api(`/notas/${id}`,{
        method:'DELETE'
    })
}