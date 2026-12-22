export interface Nota {
    id: number;
    id_alumno: number;
    id_curso?: number;
    curso?: string;
    nota: number;
    periodo: string;
    observacion?: string;
}