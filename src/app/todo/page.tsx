"use client";

import { useRef, useState } from "react";
import { MdDeleteForever, MdEditSquare, MdSave, MdCancel } from "react-icons/md";

function TodoPage() {
    const inputRef = useRef<HTMLInputElement>(null);

    const [todos, setTodos] = useState<string[]>([]);
    const [editIdx, setEditIdx] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>("");

    const handleAdd = () => {
        if (inputRef.current && inputRef.current?.value.trim() !== "") {
            setTodos([...todos, inputRef.current.value?.trim()]);
            inputRef.current.value = "";
        }
    };

    const handleEdit = (idx: number) => {
        setEditIdx(idx);
        setEditValue(todos[idx]);
    };

    const handleCancel = () => {
        setEditIdx(null);
        setEditValue("");
    };

    const handleSave = (idx: number) => {
        const updatedTodos = [...todos];
        updatedTodos[idx] = editValue.trim();
        setTodos(updatedTodos);
        setEditIdx(null);
        setEditValue("");
    };

    const handleDelete = (idx: number) => {
        setTodos(todos.filter((v, i) => i !== idx));
        if (editIdx === idx) {
            setEditIdx(null);
            setEditValue("");
        }
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleAdd();
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900" id="container">
            <div
                className="relative h-[33vh] bg-auto bg-no-repeat bg-center"
                style={{ backgroundImage: "url('/images/bg-light.jpg')" }}
            >
                <div className="absolute inset-0 bg-black/30" aria-hidden />
            </div>

            <main className="relative z-20 w-full max-w-2xl mx-auto -mt-20 px-4">
                <section className="bg-white/95 dark:bg-black/60 rounded-3xl shadow-2xl p-6 md:p-10 backdrop-blur-md border border-white/30">
                    <header className="mb-6 flex items-center justify-between">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest text-slate-900 dark:text-slate-100">
                            Todo
                        </h1>
                    </header>

                    <div className="mb-6">
                        <div className="flex gap-3">
                            <input
                                ref={inputRef}
                                onKeyDown={onKeyDown}
                                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-slate-500/80"
                                type="text"
                                placeholder="Add a new todo and press Enter or click Add"
                                aria-label="Create a new todo"
                            />
                            <button
                                onClick={handleAdd}
                                className="rounded-lg bg-linear-to-r from-indigo-600 to-indigo-400 text-white px-4 py-3 font-semibold shadow-md hover:scale-[1.02] transition-transform"
                            >
                                Add
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {todos.length === 0 ? (
                            <div className="text-center py-8 text-slate-600">No todos yet — add one above.</div>
                        ) : (
                            <ul className="space-y-2">
                                {todos.map((val, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-center justify-between bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100"
                                    >
                                        <div className="flex items-center gap-3">
                                            <input type="checkbox" className="h-5 w-5 text-indigo-600" />
                                            <div className="min-w-0">
                                                {editIdx === idx ? (
                                                    <input
                                                        className="w-full rounded-md border px-2 py-1 placeholder-slate-500/80"
                                                        type="text"
                                                        value={editValue}
                                                        onChange={(e) => setEditValue(e.target.value)}
                                                        placeholder="Edit todo"
                                                    />
                                                ) : (
                                                    <span className="block truncate text-slate-800">{val}</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-slate-600">
                                            {editIdx === idx ? (
                                                <>
                                                    <button onClick={() => handleSave(idx)} title="Save" className="p-1 hover:text-green-600">
                                                        <MdSave className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={handleCancel} title="Cancel" className="p-1 hover:text-amber-600">
                                                        <MdCancel className="w-5 h-5" />
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    <button onClick={() => handleEdit(idx)} title="Edit" className="p-1 hover:text-indigo-600">
                                                        <MdEditSquare className="w-5 h-5" />
                                                    </button>
                                                    <button onClick={() => handleDelete(idx)} title="Delete" className="p-1 hover:text-red-600">
                                                        <MdDeleteForever className="w-5 h-5" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default TodoPage;