import type { Persona } from '../types/persona';
import {api} from './api';

// obtener todas las personas
export function listarPersonas(){
    return api('/personas')
}


// registrar persona
export function registrarPersona(persona:Persona){

    return api('/personas', {
        method:'POST',
        body: JSON.stringify(persona)
    });

}

export function actualizarPersona(id:number, persona: Persona){

    return api(`/personas/${id}`,{
        method:'PUT',
        body: JSON.stringify(persona)
    })
}

export function eliminarPersona(id:number){

    return api(`/personas/${id}`,{
        method:'DELETE'
    })
}