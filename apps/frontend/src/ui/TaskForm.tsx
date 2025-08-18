import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

// TagValue puede ser texto plano (string), un array de strings (multiselect futuro) o vacío
type TagValue = string | string[] | undefined

// Definición de los valores del formulario
interface Values {
  title: string
  description?: string
  dueDate?: string
  tags?: TagValue
}

/**
 * Normaliza cualquier valor de tags a string[]
 * - Si viene como array -> trim y filtrado
 * - Si viene como string -> se separa por comas
 * - Si viene vacío -> []
 */
const toTagsArray = (v: TagValue): string[] => {
  if (Array.isArray(v)) return v.map(String).map(s => s.trim()).filter(Boolean)
  return String(v ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
}

/**
 * Convierte el valor de tags a string (para mostrar en el input de texto)
 * Ejemplo: ["frontend", "backend"] => "frontend, backend"
 */
const toTagsText = (v: TagValue): string => {
  if (Array.isArray(v)) return v.join(', ')
  return String(v ?? '')
}

// Esquema de validación con Yup
const schema = Yup.object({
  title: Yup.string().required('Requerido'),
  description: Yup.string().optional(),
  dueDate: Yup.string().optional(),
  tags: Yup.mixed().optional(), // mixed para permitir string o string[]
})

/**
 * TaskForm
 * Formulario reutilizable de creación/edición de tareas.
 * Maneja título, descripción, fecha y etiquetas.
 * Usa Formik + Yup para validación y normalización de valores.
 */
export default function TaskForm({
  onSubmit,
  initialValues,
}: {
  onSubmit: (v: any) => void
  initialValues?: Values
}) {
  // Normalizo initialValues para evitar crashes y mostrar valores correctos en inputs
  const init: Values = {
    title: initialValues?.title ?? '',
    description: initialValues?.description ?? '',
    dueDate: initialValues?.dueDate ?? '',
    tags: toTagsText(initialValues?.tags), // siempre string para el input
  }

  return (
    <Formik
      initialValues={init}
      validationSchema={schema}
      // onSubmit normaliza los datos antes de enviarlos al padre
      onSubmit={(v, { resetForm }) => {
        onSubmit({
          title: v.title,
          description: v.description || undefined,
          dueDate: v.dueDate || undefined,
          tags: toTagsArray(v.tags), // <-- normalización clave
        })
        resetForm()
      }}
      enableReinitialize
    >
      {({ isSubmitting }) => (
        <Form className="grid gap-3 md:grid-cols-6">
          {/* Campo título */}
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Título</label>
            <Field name="title" className="w-full border rounded px-3 py-2" />
            <ErrorMessage name="title" component="div" className="text-xs text-red-600"/>
          </div>

          {/* Campo fecha */}
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Vence</label>
            <Field name="dueDate" type="date" className="w-full border rounded px-3 py-2" />
          </div>

          {/* Campo etiquetas */}
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">Etiquetas (coma)</label>
            <Field
              name="tags"
              placeholder="frontend, backend"
              className="w-full border rounded px-3 py-2"
            />
          </div>

          {/* Campo descripción */}
          <div className="md:col-span-6">
            <label className="block text-sm mb-1">Descripción</label>
            <Field as="textarea" name="description" rows={3} className="w-full border rounded px-3 py-2" />
          </div>

          {/* Botón de guardar */}
          <div className="md:col-span-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded bg-black text-white text-sm disabled:opacity-60"
            >
              Guardar
            </button>
          </div>
        </Form>
      )}
    </Formik>
  )
}
