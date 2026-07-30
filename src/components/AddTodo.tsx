"use client";

import { useTodos as useTodo } from "@/context/todo";
import { useFormik } from "formik";
import { Loader2, Plus } from "lucide-react";
import * as yup from "yup";

type Props = {};

const taskSchema = yup.object().shape({
  todo: yup.string().min(3, "Task must be at least 3 characters").required("A valid task is required"),
});

const AddTodo = (props: Props) => {
  const { handleAddTodo, isLoading } = useTodo();

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFormik({
    initialValues: {
      todo: "",
    },
    validationSchema: taskSchema,
    onSubmit: (values, formikHelpers) => {
      handleAddTodo(values.todo);
      formikHelpers.resetForm();
    },
  });

  const hasError = errors.todo && touched.todo;

  return (
    <form className="space-y-2 mt-2" onSubmit={handleSubmit}>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="flex-1 relative">
          <input
            className={`w-full px-4 py-2.5 rounded-xl text-sm placeholder:text-gray-400 bg-white/50 border focus:outline-none transition-all duration-200 text-gray-800 ${
              hasError
                ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                : "border-black/5 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20"
            }`}
            type="text"
            name="todo"
            placeholder="Add a new task..."
            value={values.todo}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl text-sm transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-sm shadow-indigo-600/10 flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50 disabled:pointer-events-none"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          Add
        </button>
      </div>
      {hasError && (
        <p className="text-xs text-red-500 pl-1">{errors.todo}</p>
      )}
    </form>
  );
};

export default AddTodo;
