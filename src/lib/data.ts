import { getCollection, getEntry } from 'astro:content';

export async function getCourseData() {
  const cursoEntry = await getEntry('curso', 'actual');
  if (!cursoEntry) {
    throw new Error('No se encontró src/data/curso.yaml (clave "actual")');
  }

  const [novedades, cronograma, bibliografia, docentes, practicas, recursos] =
    await Promise.all([
      getCollection('novedades'),
      getCollection('cronograma'),
      getCollection('bibliografia'),
      getCollection('docentes'),
      getCollection('practicas'),
      getCollection('recursos'),
    ]);

  return {
    curso: cursoEntry.data,
    novedades: novedades.map((e) => e.data),
    cronograma: cronograma
      .map((e) => e.data)
      .sort((a, b) => a.semana - b.semana),
    bibliografia: bibliografia.map((e) => e.data),
    docentes: docentes.map((e) => e.data),
    practicas: practicas.map((e) => e.data),
    recursos: recursos.map((e) => e.data),
  };
}
