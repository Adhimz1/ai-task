"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import * as authLib from '@/lib/auth';

interface Task {
    id: number;
    title: string;
    description: string;
    isDone: boolean;
    createdAt: Date;
}

export default function Home() {
    const router = useRouter();
    const { currentUser, isAdmin, logout } = useAuth();
    const [taskTitle, setTaskTitle] = useState("");
    const [taskDescription, setTaskDescription] = useState("");
    const [aiSuggestion, setAiSuggestion] = useState("");
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [showStats, setShowStats] = useState(false);

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!currentUser) {
            router.push('/login');
        } else {
            // Load user's tasks from localStorage
            const userTasks = authLib.getUserTasks(currentUser.userId);
            setTasks(userTasks);
        }
    }, [currentUser, router]);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        if (currentUser) {
            authLib.saveUserTasks(currentUser.userId, tasks);
        }
    }, [tasks, currentUser]);

    // Simulasi AI Assistant
    const handleGenerateSuggestion = () => {
        if (!taskTitle.trim()) {
            alert("Silakan masukkan judul tugas terlebih dahulu!");
            return;
        }

        setIsGenerating(true);

        // Simulasi delay API call
        setTimeout(() => {
            const suggestions: { [key: string]: string } = {
                "belajar": "Saran AI: Mulai dengan konsep dasar selama 30 menit, lalu praktik langsung 1 jam. Jangan lupa istirahat 10 menit setiap jam.",
                "olahraga": "Saran AI: Lakukan pemanasan 5-10 menit, latihan inti 20-30 menit, dan pendinginan 5 menit. Jaga hidrasi!",
                "coding": "Saran AI: Pecah masalah menjadi bagian kecil, tulis pseudocode dulu, lalu implementasi bertahap. Commit setiap fitur selesai.",
                "meeting": "Saran AI: Siapkan agenda, catat poin penting, dan buat action items. Alokasikan waktu untuk Q&A di akhir.",
                "default": `Saran AI: Untuk tugas "${taskTitle}", disarankan:\n1. Buat rencana detail dengan timeline\n2. Fokus pada prioritas utama\n3. Evaluasi progress secara berkala\n4. Dokumentasikan hasil kerja`
            };

            const lowerTitle = taskTitle.toLowerCase();
            let suggestion = suggestions.default;

            for (const key in suggestions) {
                if (lowerTitle.includes(key)) {
                    suggestion = suggestions[key];
                    break;
                }
            }

            setAiSuggestion(suggestion);
            setTaskDescription(suggestion);
            setIsGenerating(false);
        }, 1500);
    };

    const handleAddTask = () => {
        if (!taskTitle.trim()) {
            alert("Judul tugas tidak boleh kosong!");
            return;
        }

        const newTask: Task = {
            id: Date.now(),
            title: taskTitle,
            description: taskDescription || "Tidak ada deskripsi",
            isDone: false,
            createdAt: new Date()
        };

        setTasks([newTask, ...tasks]);
        setTaskTitle("");
        setTaskDescription("");
        setAiSuggestion("");
    };

    const toggleTaskStatus = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isDone: !task.isDone } : task
        ));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };


    const completedTasks = tasks.filter(t => t.isDone).length;
    const totalTasks = tasks.length;

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    // Don't render if not authenticated
    if (!currentUser) {
        return null;
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-10">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="text-center mb-12 animate-fadeIn">
                    {/* User Profile Bar */}
                    <div className="flex items-center justify-between mb-6 bg-white/5 backdrop-blur-lg rounded-lg p-4 border border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                {currentUser.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-left">
                                <p className="text-white font-semibold">{currentUser.name}</p>
                                <p className="text-gray-400 text-sm">{currentUser.email}</p>
                            </div>
                            {isAdmin && (
                                <span className="ml-2 px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/50">
                                    Admin
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            {isAdmin && (
                                <Link
                                    href="/admin"
                                    className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 px-4 py-2 rounded-lg transition-all border border-purple-500/50 flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                    Admin Panel
                                </Link>
                            )}
                            <button
                                onClick={handleLogout}
                                className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-lg transition-all border border-red-500/50"
                            >
                                Logout
                            </button>
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        AI Task Planner
                    </h1>
                    <p className="text-gray-300 text-lg">
                        Kelola tugas Anda dengan bantuan AI yang cerdas
                    </p>
                    <div className="mt-4 flex justify-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            Logged in as {currentUser.role}
                        </span>
                    </div>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl animate-fadeIn">
                        <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            Buat Tugas Baru
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Judul Tugas
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="Contoh: Belajar Next.js"
                                    value={taskTitle}
                                    onChange={(e) => setTaskTitle(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleGenerateSuggestion()}
                                />
                            </div>

                            <button
                                onClick={handleGenerateSuggestion}
                                disabled={isGenerating}
                                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                            >
                                {isGenerating ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        Minta Saran AI
                                    </>
                                )}
                            </button>

                            {aiSuggestion && (
                                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 rounded-lg p-4 animate-fadeIn">
                                    <div className="flex items-start gap-3">
                                        <svg className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                        <p className="text-gray-200 text-sm whitespace-pre-line flex-1">{aiSuggestion}</p>
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Deskripsi (Opsional)
                                </label>
                                <textarea
                                    className="w-full bg-white/5 border border-white/20 rounded-lg p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all min-h-[100px]"
                                    placeholder="Tambahkan detail atau gunakan saran AI..."
                                    value={taskDescription}
                                    onChange={(e) => setTaskDescription(e.target.value)}
                                />
                            </div>

                            <button
                                onClick={handleAddTask}
                                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                            >
                                Simpan Tugas
                            </button>
                        </div>
                    </div>

                    {/* Task List Section */}
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl animate-fadeIn">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                Daftar Tugas
                            </h2>
                            <button
                                onClick={() => setShowStats(!showStats)}
                                className="text-sm bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg transition-all"
                            >
                                {showStats ? 'Sembunyikan' : 'Statistik'}
                            </button>
                        </div>

                        {showStats && (
                            <div className="grid grid-cols-2 gap-4 mb-6 animate-fadeIn">
                                <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4">
                                    <div className="text-3xl font-bold text-blue-400">{totalTasks}</div>
                                    <div className="text-sm text-gray-300">Total Tugas</div>
                                </div>
                                <div className="bg-green-500/20 border border-green-400/30 rounded-lg p-4">
                                    <div className="text-3xl font-bold text-green-400">{completedTasks}</div>
                                    <div className="text-sm text-gray-300">Selesai</div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {tasks.length === 0 ? (
                                <div className="text-center py-12 text-gray-400">
                                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p>Belum ada tugas. Buat tugas pertama Anda!</p>
                                </div>
                            ) : (
                                tasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className={`bg-white/5 border border-white/10 rounded-lg p-4 transition-all hover:bg-white/10 ${task.isDone ? 'opacity-60' : ''
                                            }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <button
                                                onClick={() => toggleTaskStatus(task.id)}
                                                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all ${task.isDone
                                                    ? 'bg-green-500 border-green-500'
                                                    : 'border-gray-400 hover:border-green-400'
                                                    }`}
                                            >
                                                {task.isDone && (
                                                    <svg className="w-full h-full text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                )}
                                            </button>

                                            <div className="flex-1 min-w-0">
                                                <h3 className={`font-semibold text-white mb-1 ${task.isDone ? 'line-through' : ''}`}>
                                                    {task.title}
                                                </h3>
                                                <p className="text-sm text-gray-400 line-clamp-2">
                                                    {task.description}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-2">
                                                    {new Date(task.createdAt).toLocaleString('id-ID')}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => deleteTask(task.id)}
                                                className="flex-shrink-0 text-red-400 hover:text-red-300 transition-colors"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer - Admin Info */}
                <footer className="mt-12 text-center text-gray-400 text-sm animate-fadeIn">
                    <div className="bg-white/5 backdrop-blur-lg rounded-lg p-4 border border-white/10 inline-block">
                        <p className="mb-2">
                            <strong className="text-purple-400">Aktor yang terlibat:</strong>
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                                <strong>User</strong> - Pengguna yang mengelola tugas
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                                <strong>AI Assistant</strong> - Memberikan saran cerdas
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                                <strong>Admin</strong> - Memantau statistik sistem
                            </span>
                        </div>
                    </div>
                </footer>
            </div>

            <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.7);
        }
      `}</style>
        </main>
    );
}
