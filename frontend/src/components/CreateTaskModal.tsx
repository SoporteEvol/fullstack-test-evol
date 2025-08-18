import React from "react";
import { Formik, Form, Field, ErrorMessage, type FormikHelpers } from "formik";
import * as Yup from "yup";
import ConfirmModal from "./ConfirmModal";

export interface CreateTaskValues {
  title: string;
  description?: string;
  completed?: boolean;
  tagsInput?: string;
  dueDate?: string;
}

const validationSchema = Yup.object({
  title: Yup.string().required("Título requerido").min(1).max(255),
  description: Yup.string().max(2000),
  completed: Yup.boolean(),
  tagsInput: Yup.string(),
  dueDate: Yup.date().nullable(),
});

interface Props {
  visible: boolean;
  loading?: boolean;
  onCreate: (
    values: CreateTaskValues,
    helpers: FormikHelpers<CreateTaskValues>
  ) => void;
  onCancel: () => void;
}

const initialValues: CreateTaskValues = {
  title: "",
  description: "",
  completed: false,
  tagsInput: "",
  dueDate: "",
};

const CreateTaskModal: React.FC<Props> = ({
  visible,
  loading,
  onCreate,
  onCancel,
}) => {
  return (
    <ConfirmModal
      visible={visible}
      title="Crear nueva tarea"
      message={""}
      confirmText="Crear"
      cancelText="Cancelar"
      loading={loading}
      onCancel={onCancel}
      onConfirm={() => {}}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values, helpers) => {
          const tags = values.tagsInput
            ? values.tagsInput
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            : [];
          const submitValues = {
            title: values.title,
            description: values.description,
            completed: values.completed,
            tags,
            dueDate: values.dueDate,
          };
          onCreate(submitValues, helpers);
        }}
      >
        {({ handleSubmit, isSubmitting }) => (
          <Form className="flex flex-col gap-4 mt-2" onSubmit={handleSubmit}>
            <div>
              <label className="block text-left text-gray-300 mb-1">
                Título *
              </label>
              <Field
                name="title"
                className="w-full px-3 py-2 rounded bg-gray-800 text-gray-100 border border-gray-700"
              />
              <ErrorMessage
                name="title"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
            <div>
              <label className="block text-left text-gray-300 mb-1">
                Descripción
              </label>
              <Field
                name="description"
                as="textarea"
                rows={2}
                className="w-full px-3 py-2 rounded bg-gray-800 text-gray-100 border border-gray-700"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
            <div className="flex items-center gap-2">
              <Field
                type="checkbox"
                name="completed"
                className="h-4 w-4 accent-gray-600"
              />
              <label className="text-gray-300">Completada</label>
            </div>
            <div>
              <label className="block text-left text-gray-300 mb-1">
                Tags (separados por coma)
              </label>
              <Field
                name="tagsInput"
                as="input"
                className="w-full px-3 py-2 rounded bg-gray-800 text-gray-100 border border-gray-700"
              />
              <ErrorMessage
                name="tagsInput"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
            <div>
              <label className="block text-left text-gray-300 mb-1">
                Fecha límite
              </label>
              <Field
                name="dueDate"
                type="date"
                className="w-full px-3 py-2 rounded bg-gray-800 text-gray-100 border border-gray-700"
              />
              <ErrorMessage
                name="dueDate"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
            <div className="flex justify-end gap-2 mt-2">
              <button
                type="button"
                className="px-4 py-2 rounded bg-gray-700 text-gray-100 hover:bg-gray-600 transition"
                onClick={onCancel}
                disabled={isSubmitting || loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
                disabled={isSubmitting || loading}
              >
                Crear
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </ConfirmModal>
  );
};

export default CreateTaskModal;
