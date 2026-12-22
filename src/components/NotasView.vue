<script setup lang="ts">
// importar librerias
import { onMounted, ref} from 'vue'

// importar servicios
import { 
    actualizarNota, 
    crearNota, 
    eliminarNota, 
    listarNotaAlumno, 
    listarNotas
} from '../services/notas.service';

// importar interfaces
import type { Nota } from '../types/notas';


// declaracion de variables
const notas = ref<Nota[]>([]);
const nuevaNota = ref<Nota>({
    id: 0,
    id_alumno: 0,
    curso: '',
    nota: 0,
    periodo: ""
});

//---------- FUNCIONES -------------- //
async function cargarNotas() {
    const result = await listarNotas();
    console.log(result);
    notas.value = result.dato;
}


async function f_crearNota() {
    const result = await crearNota(nuevaNota.value);
    console.log(result);
    nuevaNota.value = {
        id: 0,
        id_alumno: 0,
        curso: '',
        nota: 0,
        periodo: ''
    };
    await cargarNotas()
}

async function f_actualizarNota(id:number, nota: Nota) {

    await actualizarNota(id, nota);
    cargarNotas();

}

async function f_eliminarNota(id:number) {
    await eliminarNota(id);
    await cargarNotas();
}


//---------- INICIO ----------------- //
onMounted(()=>{
    cargarNotas();
})

</script>

<template>
    <section>
        <h1>Gestión de notas</h1>

        <!-- Formulario para registrar notas -->
        <form @submit.prevent="f_crearNota">

            <input
                v-model.number="nuevaNota.id_alumno"
                placeholder="ID del alumno"
                type="number"
                required
            >

            <input
                v-model="nuevaNota.curso"
                placeholder="Curso"
                type="text"
                required
            >

            <input
                v-model.number="nuevaNota.nota"
                placeholder="Nota"
                type="number"
                required
            >

            <input
                v-model="nuevaNota.periodo"
                placeholder="Periodo"
                type="text"
                required
            >

            <button type="submit">Registrar nota</button>
        </form>

        <h2>Listado de notas</h2>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>ID Alumno</th>
                    <th>Curso</th>
                    <th>Nota</th>
                    <th>Periodo</th>
                    <th>Opciones</th>
                </tr>
            </thead>

            <tbody>
    <tr v-for="nota in notas" :key="nota.id">

        <td>{{ nota.id }}</td>

        <td>{{ nota.id_alumno }}</td>

        <td>{{ nota.curso ?? nota.id_curso }}</td>

        <td>
            <input
                v-model.number="nota.nota"
                type="number"
                min="0"
                max="20"
            >
        </td>

        <td>{{ nota.periodo }}</td>

        <td>
            <button @click="f_actualizarNota(nota.id, nota)">
                Guardar
            </button>

            <button @click="f_eliminarNota(nota.id)">
                Eliminar
            </button>
        </td>

    </tr>
</tbody>

        </table>
    </section>
</template>

<style scoped>
    section {
        padding: 20px;
    }

    h1, h2 {
        color: #1e293b;
        margin-bottom: 20px;
    }

    form {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 30px;
    }

    input {
        padding: 9px;
        border: 1px solid #cbd5e1;
        border-radius: 4px;
        outline: none;
    }

    input:focus {
        border-color: #2563eb;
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

    button:hover {
        background-color: #1d4ed8;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        background-color: white;
    }

    th, td {
        padding: 12px;
        border: 1px solid #e2e8f0;
        text-align: left;
    }

    th {
        background-color: #1e293b;
        color: white;
    }

    tbody tr:hover {
        background-color: #f1f5f9;
    }
</style>