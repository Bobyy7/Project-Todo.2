"use client";
import { Main } from "@/components/main";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const todoAjillah = () => {
    if (text.trim() === "") return;

    setTodos([
      {
        id: todos.length + 1,
        name: text,
        isDone: false,
      },
      ...todos,
    ]);

    setText("");
  };

  const deleteAjillah = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  let numberOfTodos = todos.length;

  const deleteAll = () => {
    setTodos([]);
  };

  const checklist = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-[#EAF0EC] flex justify-center items-center p-6">
      <div className="w-full max-w-150 bg-white rounded-[28px] p-8">
        <div className="flex gap-3 items-center mb-8">
          <div className="flex w-11 h-11 bg-[#E5F2ED] rounded-2xl items-center justify-center text-[#23735A]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 5h8" />
              <path d="M13 12h8" />
              <path d="M13 19h8" />
              <path d="m3 17 2 2 4-4" />
              <rect x="3" y="4" width="6" height="6" rx="1" />
            </svg>
          </div>

          <h1 className="text-[#213D35] text-xl font-semibold">My tasks.</h1>
        </div>

        <div className="bg-[#F4F8F5] border border-[#DCE9E2] rounded-2xl p-2 flex gap-3 mb-2">
          <input
            className="flex-1 min-w-0 text-[#213D35] px-4 py-3 bg-white rounded-xl outline-none placeholder:text-[#9AA9A0]"
            value={text}
            onChange={(change) => setText(change.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") todoAjillah();
            }}
            type="text"
            placeholder="What needs to get done?"
          />

          <button
            className="bg-[#236B53] text-white rounded-xl px-5 py-3 font-medium"
            onClick={todoAjillah}
          >
            + Add task
          </button>
        </div>

        <p className="text-xs text-[#9AA9A0] text-right mb-3">
          ↵ Enter to add a task
        </p>

        <div className="flex justify-between items-center border-b border-[#E5ECE7] pb-4 mb-4">
          <div className="flex gap-6 text-sm">
            <span className="text-[#23735A] font-semibold border-b-2 border-[#23735A] pb-4">
              All
            </span>
            <span className="text-[#89968E]">Active</span>
            <span className="text-[#89968E]">Completed</span>
          </div>

          <span className="bg-[#F0F4F1] text-[#819087] text-xs px-2 py-1 rounded">
            {numberOfTodos}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {todos.map((todo) => {
            return (
              <div
                className="flex justify-between items-center p-4 rounded-xl"
                key={todo.id}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => checklist(todo.id)}
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${
                      todo.isDone
                        ? "bg-[#23735A] border-[#23735A] text-white"
                        : "bg-white border-[#CBD5CE]"
                    }`}
                  >
                    {todo.isDone && <span className="text-xs">✓</span>}
                  </button>

                  <p
                    className={
                      todo.isDone
                        ? "line-through text-[#A3ADA6] text-sm"
                        : "text-[#354B40] text-sm"
                    }
                  >
                    {todo.name}
                  </p>
                </div>

                <button
                  onClick={() => deleteAjillah(todo.id)}
                  className="text-[#9AA9A0]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        {todos.length === 0 && (
          <div className="flex flex-col items-center py-12">
            <div className="w-14 h-14 rounded-full bg-[#F0F6F2] flex items-center justify-center text-[#8BAE9A] text-2xl mb-4">
              ✓
            </div>

            <p className="text-[#52675B] font-semibold text-sm">
              Your list starts here
            </p>

            <p className="text-[#A0AAA3] text-xs mt-2">
              Add your first task above.
            </p>
          </div>
        )}

        {todos.length > 0 && (
          <button onClick={deleteAll} className="text-sm text-[#9AA9A0]">
            Delete all tasks
          </button>
        )}
      </div>
    </div>
  );
}
