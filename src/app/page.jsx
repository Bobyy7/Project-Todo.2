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
      ...todos, //spread operator
    ]);
  };

  const deleteAjillah = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  let numberOfTodos = todos.length;

  const deleteAll = () => { setTodos([]);};

const checklist = (id) => {
  setTodos(
    todos.map((todo) =>
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    )
  );
};

  return (
    <div className="">
      <div className="flex gap-10">
        <input
          onChange={(change) => {
            setText(change.target.value);
          }}
          type="text"
        />
        <button onClick={todoAjillah}>Add</button>
        <p>{numberOfTodos}</p>
      </div>
      <button onClick={checklist}></button>
      {todos.map((todo) => {
        return (
          <div className="flex justify-between" key={todo.id}>
            {todo.name}
            <button onClick={() => deleteAjillah(todo.id)}>delete</button>
          </div>
        );
      })}
      <Main />
      <button onClick={deleteAll}>delete all</button>
    </div>
  );
}
