'use client';
import { useEffect, useState } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import { getApi, postApi, deleteApi, putApi } from '@/services/api';

export default function TodoPage() {
  const { todos, setTodos, addTodo, updateTodo, deleteTodo } = useTodoStore();
  const [title, setTitle] = useState('');

  
  useEffect(() => {
    getApi('/api/todos').then((data) => setTodos(data));
  }, [setTodos]);

  
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    try {
      const newTodo = await postApi('/api/todos', { title, description: "", status: false });
      addTodo(newTodo);
      setTitle('');
    } catch (error) {
      console.error("Ekleme hatası:", error);
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Medyanes 360 - Todo App</h1>
      
      {/* Ekleme Formu */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-8">
        <input 
          className="border p-2 flex-1 rounded text-black" 
          placeholder="Yapılacak işi girin..."
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
        />
        <button className="bg-blue-600 px-4 py-2 text-white rounded hover:bg-blue-700">
          Ekle
        </button>
      </form>

      {/* Listeleme, Güncelleme ve Silme (CRUD Akışı) */}
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between p-4 bg-white border rounded shadow-sm text-black">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                checked={todo.status} 
                onChange={async () => {
                  // Güncelleme işlemi (PUT) [cite: 40]
                  const updated = await putApi(`/api/todos/${todo.id}`, { ...todo, status: !todo.status });
                  updateTodo(todo.id, updated); // Zustand state güncelleme [cite: 35]
                }}
              />
              <span className={todo.status ? "line-through text-gray-400" : "font-medium"}>
                {todo.title}
              </span>
            </div>
            
            <button 
              onClick={async () => {
                // Silme işlemi (DELETE) [cite: 41]
                await deleteApi(`/api/todos/${todo.id}`);
                deleteTodo(todo.id); // Zustand state güncelleme [cite: 35]
              }}
              className="text-red-500 hover:text-red-700 font-semibold"
            >
              Sil
            </button>
          </li>
        ))}
      </ul>
      
      {todos.length === 0 && (
        <p className="text-gray-500 text-center">Henüz bir görev eklenmedi.</p>
      )}
    </div>
  );
}