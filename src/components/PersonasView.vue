<script setup lang="ts">

// importar librerias
import { onMounted, ref } from 'vue'

// importar servicios
import {
    listarPersonas,
    actualizarPersona,
    eliminarPersona,
    registrarPersona
} from '../services/persona.service';


// importar interfaces
import type { Persona } from '../types/persona';

// iniciar variables
const personas = ref<Persona[]>([]);

const nuevaPersona = ref<Persona>({
    id: 0,
    nombre: '',
    apellido: '',
    edad: 0
})



// -----------------funciones ------------

// listar personas
async function cargarPersonas() {
    const respuesta = await listarPersonas();
    personas.value = respuesta.data;
}

// crear persona
async function crearPersona() {
    
    await registrarPersona(nuevaPersona.value);

    nuevaPersona.value ={
        id: 0,
        nombre: '',
        apellido: '',
        edad: 0
    }

    await cargarPersonas();
}


// actualizar persona
async function guardarPersona(id:number,persona:Persona) {
    await actualizarPersona(id, persona);
    await cargarPersonas();
}


// eliminar persona
async function borrarPersona(id:number) {
    await eliminarPersona(id);
    await cargarPersonas();
}

onMounted(()=>{
    cargarPersonas();
})
</script>


<template>
    <section>
        <h1>Gestion de personas</h1>

        <form @submit.prevent="crearPersona">

            <input 
            v-model="nuevaPersona.nombre"
            placeholder="Nombre"
            required
            type="text">

            <input 
            v-model="nuevaPersona.apellido"
            placeholder="Apellidos"
            required
            type="text">

            <input
            v-model.number="nuevaPersona.edad"
            placeholder="Edad"
            required
            type="number">

            <button type="submit">Registrar persona</button>
        </form>

        <h2>Listado de personas</h2>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Apellidos</th>
                    <th>Edad</th>
                    <th>opciones</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="persona in personas" :key="persona.id">

                    <td>{{persona.id}}</td>
                    <td>
                        <input v-model="persona.nombre">
                    </td>
                    <td>
                        <input v-model="persona.apellido">
                    </td>
                    <td>
                        <input v-model.number="persona.edad">
                    </td>
                    <td>
                        <button @click="guardarPersona(persona.id, persona)">
                            Guardar
                        </button>

                        <button @click="borrarPersona(persona.id)">Eliminar</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </section>
</template>

<style scoped>

    section{
        padding: 20px;
    }

    h1,h2 {
        color:  #1e293b;
        margin-bottom: 20px;
    }

    form {
        display: flex;
        gap:10px;
        margin-bottom: 30px;
    }

    input {
        padding: 9px;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
    }

    button {
        padding: 9px 14px;
        border: none;
        border-radius: 5px;
        background-color: #2563eb;
        color: white;
        cursor: pointer;
        margin: 3px;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        background: wheat;
    }

    th, td {
        padding: 12px;
        border: 1px solid #e2e8f0;
        text-align: left;
    }


</style>