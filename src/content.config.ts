import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const curso = defineCollection({
  loader: file('src/data/curso.yaml'),
  schema: z.object({
    nombre: z.string(),
    subtitulo: z.string(),
    cuatrimestre: z.string(),
    semanaActual: z.number(),
    mail: z.string(),
    clasesUrl: z.string(),
    descripcion: z.string(),
    horarios: z.array(
      z.object({
        tipo: z.string(),
        dias: z.string(),
        horario: z.string(),
        aula: z.string(),
      })
    ),
  }),
});

const novedades = defineCollection({
  loader: file('src/data/novedades.yaml'),
  schema: z.object({
    id: z.string(),
    fecha: z.string(),
    tipo: z.enum(['info', 'entrega', 'parcial', 'material']),
    titulo: z.string(),
    detalle: z.string(),
    destacada: z.boolean().default(false),
  }),
});

const cronograma = defineCollection({
  loader: file('src/data/cronograma.yaml'),
  schema: z.object({
    id: z.string(),
    semana: z.number(),
    unidad: z.string(),
    clases: z.array(
      z.object({
        fecha: z.string(),
        teorica: z.object({
          numero: z.string().optional(),
          titulo: z.string(),
          subtitulo: z.string().optional(),
          slides: z.string().optional(),
          pdf: z.string().optional(),
        }),
        lecturas: z
          .object({
            obligatorias: z.array(z.string()).default([]),
            opcionales: z.array(z.string()).default([]),
          })
          .default({ obligatorias: [], opcionales: [] }),
        practica: z
          .object({
            titulo: z.string(),
            detalle: z.string().optional(),
            link: z.string().optional(),
          })
          .optional(),
        entrega: z
          .object({
            tipo: z.enum(['tp', 'parcial', 'lab']),
            titulo: z.string(),
            vence: z.string().optional(),
            detalle: z.string().optional(),
            rowspan: z.number().default(1),
          })
          .optional(),
      })
    ),
  }),
});

const bibliografia = defineCollection({
  loader: file('src/data/bibliografia.yaml'),
  schema: z.object({
    id: z.string(),
    categoria: z.enum(['principal', 'complementaria', 'referencia']),
    sigla: z.string(),
    titulo: z.string(),
    autores: z.string(),
    editorial: z.string(),
    edicion: z.string(),
    notas: z.string(),
    enlace: z.string().optional(),
  }),
});

const docentes = defineCollection({
  loader: file('src/data/docentes.yaml'),
  schema: z.object({
    id: z.string(),
    grupo: z.enum(['Profesores', 'Jefes de Trabajos Prácticos', 'Ayudantes']),
    nombre: z.string(),
    rol: z.string(),
    consultas: z.string().optional(),
    iniciales: z.string(),
  }),
});

const practicas = defineCollection({
  loader: file('src/data/practicas.yaml'),
  schema: z.object({
    id: z.string(),
    tipo: z.enum(['guia', 'tp']),
    numero: z.string(),
    titulo: z.string(),
    tema: z.string(),
    fechaEntrega: z.string().optional(),
    estado: z.enum(['disponible', 'proximamente']),
    descripcion: z.string(),
    recursos: z
      .array(
        z.object({
          etiqueta: z.string(),
          url: z.string(),
        })
      )
      .default([]),
  }),
});

const recursos = defineCollection({
  loader: file('src/data/recursos.yaml'),
  schema: z.object({
    id: z.string(),
    categoria: z.string(),
    nombre: z.string(),
    descripcion: z.string(),
    enlace: z.string(),
    etiqueta: z.string().optional(),
  }),
});

export const collections = {
  curso,
  novedades,
  cronograma,
  bibliografia,
  docentes,
  practicas,
  recursos,
};
