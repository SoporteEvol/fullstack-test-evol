import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useCreateTaskMutation } from "../../service/tasks/TaskApi";
import { MultiSelect } from "../ui/MultiSelect";

interface Props {
  tags: string[];
}

interface FormValues {
  title: string;
  tags: string[];
  dueDate: string;
  description: string;
  completed: boolean;
}

const validationSchema = Yup.object().shape({
  title: Yup.string().required("La tarea es requerida"),
  description: Yup.string().required("La description es requerida"),
  tags: Yup.array().of(Yup.string()).min(1, "Selecciona al menos una categoría"),
  dueDate: Yup.string()
    .required("La fecha límite es requerida")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Formato inválido (YYYY-MM-DD)"),
});

export function TaskForm ({ tags }: Props) {
  const initialValues: FormValues = { title: "", tags: [], dueDate: "", description: "", completed: false };
  const [createTask, { isLoading }] = useCreateTaskMutation();
  const handleSubmit = async (values: FormValues) => {
    try {
      await createTask({
        ...values,
        completed: false,
      }).unwrap();
    } catch (error) {
      console.error("Error al crear la tarea:", error);
    }
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, { resetForm }) => {
        handleSubmit(values);
        resetForm();
      }}
    >
      {({ isSubmitting }) => (
        <Form className="flex items-center gap-3 p-6 bg-white rounded-xl shadow-xl w-full flex-wrap md:flex-nowrap">
          <div className="flex-1 min-w-[200px]">
            <Field
              type="text"
              name="title"
              placeholder="¿Qué necesitas hacer?"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <ErrorMessage
              name="title"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <Field
              type="text"
              name="description"
              placeholder="¿De que trata la tarea?"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <ErrorMessage
              name="description"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div className="min-w-[150px]">
            <MultiSelect name="tags" options={tags} />
            <ErrorMessage
              name="tags"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div className="min-w-[150px]">
            <Field
              type="date"
              name="dueDate"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <ErrorMessage
              name="dueDate"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition disabled:opacity-50"
          >
            {isLoading ? "Creando..." : "+ Agregar"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
