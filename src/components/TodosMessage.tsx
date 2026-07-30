"use client";

import { useTodos } from "@/context/todo";
import { useSearchParams } from "next/navigation";
import React from "react";
import { Trash2, Square, CheckSquare, ListTodo } from "lucide-react";

type Props = {};

const TodosMessage = (props: Props) => {
  const {
    todos,
    toggleTodoCompleted,
    handleTodoDelete,
    handleSelectAll,
    handleDeleteAll,
  } = useTodos();

  const searchParams = useSearchParams();
  const todosFilter = searchParams.get("todos");

  let filteredTodos = todos;

  if (todosFilter === "active") {
    filteredTodos = filteredTodos.filter((todo) => !todo.completed);
  } else if (todosFilter === "completed") {
    filteredTodos = filteredTodos.filter((todo) => todo.completed);
  }

  const allCompleted = todos.length > 0 && todos.every((t) => t.completed);

  return (
    <section className="space-y-3">
      {/* List controls */}
      {todos.length > 0 && (
        <div className="flex justify-between items-center px-1 text-[11px] text-gray-500 font-semibold uppercase tracking-wider">
          <button
            onClick={handleSelectAll}
            className="hover:text-indigo-600 transition-colors duration-200"
          >
            {allCompleted ? "Deselect All" : "Select All"}
          </button>
          <button
            onClick={handleDeleteAll}
            className="hover:text-red-500 transition-colors duration-200"
          >
            Clear Completed
          </button>
        </div>
      )}

      {/* Todos list */}
      {filteredTodos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center space-y-2.5">
          <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-gray-400">
            <ListTodo className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-gray-700">No tasks here</p>
            <p className="text-[11px] text-gray-400">
              {todosFilter === "active"
                ? "You have no active tasks left!"
                : todosFilter === "completed"
                ? "You haven't completed any tasks yet."
                : "Add some tasks to get started!"}
            </p>
          </div>
        </div>
      ) : (
        <ul className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
                todo.completed
                  ? "bg-black/[0.01] border-black/5 opacity-60"
                  : "bg-white/50 border-black/5 hover:border-black/10 hover:bg-white/70"
              }`}
            >
              <div
                onClick={() => toggleTodoCompleted(todo.id)}
                className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
              >
                <div className="text-gray-400 hover:text-indigo-600 transition-colors duration-200 shrink-0">
                  {todo.completed ? (
                    <CheckSquare className="w-4 h-4 text-indigo-600" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <span
                  className={`text-xs font-medium text-gray-700 truncate ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.task}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleTodoDelete(todo.id)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all duration-200 shrink-0 ml-3"
                title="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default TodosMessage;
