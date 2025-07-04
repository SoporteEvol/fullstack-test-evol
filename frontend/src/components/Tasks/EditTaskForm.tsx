import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { X } from "../svg/X";
import { useUpdateTaskMutation } from "../../service/tasks/TaskApi";

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  tags: string[];
  dueDate: string;
}

interface Props {
  task: Task;
  allTags: string[];
}

const validationSchema = Yup.object().shape({
  title: Yup.string().required("El título es obligatorio"),
  description: Yup.string(),
  completed: Yup.boolean(),
  tags: Yup.array().of(Yup.string()),
  dueDate: Yup.date().required("La fecha límite es obligatoria"),
});

function formatDateForInput (isoDate: string) {
  return isoDate ? isoDate.slice(0, 10) : "";
}

function parseDateFromInput (dateString: string) {
  return new Date(dateString).toISOString();
}

export function EditTaskForm ({ task, allTags }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [updateTask] = useUpdateTaskMutation();
  const handleSubmit = async (values: typeof task) => {
    await updateTask(values);
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Editar
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900 font-bold"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar modal"
            >
              <X />
            </button>

            <h2 className="text-xl font-bold mb-4">Editar Tarea</h2>

            <Formik
              initialValues={{
                id: task.id,
                title: task.title,
                description: task.description,
                completed: task.completed,
                tags: task.tags || [],
                dueDate: formatDateForInput(task.dueDate),
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                const updatedTask = {
                  ...values,
                  dueDate: parseDateFromInput(values.dueDate),
                };
                handleSubmit(updatedTask);
                setIsOpen(false);
              }}
            >
              {({ isSubmitting, values, setFieldValue }) => (
                <Form className="space-y-4">
                  <div>
                    <label htmlFor="title" className="block font-semibold">
                      Título
                    </label>
                    <Field
                      id="title"
                      name="title"
                      type="text"
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="description" className="block font-semibold">
                      Descripción
                    </label>
                    <Field
                      id="description"
                      name="description"
                      as="textarea"
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="completed"
                        className="form-checkbox h-5 w-5 text-blue-600"
                      />
                      <span>Completada</span>
                    </label>
                  </div>

                  <div>
                    <label htmlFor="tags" className="block font-semibold mb-2">
                      Tags (Selecciona múltiples)
                    </label>
                    <div className="border border-gray-300 rounded p-2 max-h-40 overflow-y-auto">
                      {allTags.map((tag) => (
                        <div key={tag} className="flex items-center mb-2">
                          <input
                            id={`tag-${tag}`}
                            type="checkbox"
                            checked={values.tags.includes(tag)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFieldValue("tags", [...values.tags, tag]);
                              } else {
                                setFieldValue(
                                  "tags",
                                  values.tags.filter((t) => t !== tag)
                                );
                              }
                            }}
                            className="h-4 w-4 text-blue-600 rounded"
                          />
                          <label
                            htmlFor={`tag-${tag}`}
                            className="ml-2 text-gray-700"
                          >
                            {tag}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="dueDate" className="block font-semibold">
                      Fecha límite
                    </label>
                    <Field
                      id="dueDate"
                      name="dueDate"
                      type="date"
                      className="w-full border border-gray-300 rounded px-3 py-2"
                    />
                    <ErrorMessage
                      name="dueDate"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex justify-end gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      Guardar
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </>
  );
}