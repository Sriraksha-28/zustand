"use client";

import { useTodoStore } from "@/store/todoStore";
import { useState } from "react";

export default function TodoPage() {
  const { todos, addTodo, updateTodo, deleteTodo } = useTodoStore();
  const [text, setText] = useState("");

  return (
    <div>
      <h1 className="bg-green-500 text-white w-full h-10 text-2xl font-bold text-center">Todo Manager</h1>

      <input onChange={(e) => setText(e.target.value)} />
      <button onClick={() => addTodo(text)}>Add</button>

      {todos.map((t) => (
        <div key={t.id}>
          <input
            defaultValue={t.text}
            onBlur={(e) => updateTodo(t.id, e.target.value)}
          />

          <button onClick={() => deleteTodo(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
