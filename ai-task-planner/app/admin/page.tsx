"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import * as authLib from '@/lib/auth';
import Link from 'next/link';

export default function AdminPage() {
    const router = useRouter();
    const { currentUser, isAdmin, logout } = useAuth();
    const [stats, setStats] = useState<any>(null);
    const [users, setUsers] = useState<any[]>([]);
    const [allTasks, setAllTasks] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'tasks'>('overview');

    useEffect(() => {
        // Redirect if not admin
        if (!currentUser) {
            router.push('/login');
            return;
        }

        if (!isAdmin) {
            router.push('/');
            return;
        }

        // Load admin data
        loadAdminData();
    }, [currentUser, isAdmin, router]);

    const loadAdminData = () => {
        const statistics = authLib.getStatistics();
        const allUsers = authLib.getAllUsers();
        const tasks = authLib.getAllTasks();

        setStats(statistics);
        setUsers(allUsers);
        setAllTasks(tasks);
    };

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    if (!currentUser || !isAdmin) {
        return null;
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-8 animate-fadeIn">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Admin Dashboard
                            </h1>
                            <p className="text-gray-400 mt-2">Selamat datang, {currentUser.name}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                href="/"
                                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all border border-white/20"
                            >
                                User Dashboard
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-lg transition-all border border-red-500/50"
                            >
                                Logout
                            </button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`flex-1 py-2 px-4 rounded-lg transition-all ${activeTab === 'overview'
                                    ? 'bg-purple-500 text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`flex-1 py-2 px-4 rounded-lg transition-all ${activeTab === 'users'
                                    ? 'bg-purple-500 text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Users ({users.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('tasks')}
                            className={`flex-1 py-2 px-4 rounded-lg transition-all ${activeTab === 'tasks'
                                    ? 'bg-purple-500 text-white'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            All Tasks ({allTasks.length})
                        </button>
                    </div>
                </header>

                {/* Overview Tab */}
                {activeTab === 'overview' && stats && (
                    <div className="space-y-6 animate-fadeIn">
                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm">Total Users</p>
                                        <p className="text-3xl font-bold text-blue-400 mt-2">{stats.totalUsers}</p>
                                    </div>
                                    <div className="bg-blue-500/20 p-3 rounded-lg">
                                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm">Total Tasks</p>
                                        <p className="text-3xl font-bold text-purple-400 mt-2">{stats.totalTasks}</p>
                                    </div>
                                    <div className="bg-purple-500/20 p-3 rounded-lg">
                                        <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm">Completed</p>
                                        <p className="text-3xl font-bold text-green-400 mt-2">{stats.completedTasks}</p>
                                    </div>
                                    <div className="bg-green-500/20 p-3 rounded-lg">
                                        <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-sm">Completion Rate</p>
                                        <p className="text-3xl font-bold text-yellow-400 mt-2">{stats.completionRate}%</p>
                                    </div>
                                    <div className="bg-yellow-500/20 p-3 rounded-lg">
                                        <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl">
                            <h2 className="text-xl font-bold text-white mb-4">System Overview</h2>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="text-gray-300">System Status</span>
                                    </div>
                                    <span className="text-green-400 font-semibold">Online</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                        <span className="text-gray-300">Active Users</span>
                                    </div>
                                    <span className="text-blue-400 font-semibold">{users.filter(u => u.role === 'user').length}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                        <span className="text-gray-300">Pending Tasks</span>
                                    </div>
                                    <span className="text-purple-400 font-semibold">{stats.pendingTasks}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl animate-fadeIn">
                        <h2 className="text-xl font-bold text-white mb-4">User Management</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-white/10">
                                        <th className="text-left py-3 px-4 text-gray-400 font-semibold">Name</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-semibold">Email</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-semibold">Role</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-semibold">Tasks</th>
                                        <th className="text-left py-3 px-4 text-gray-400 font-semibold">Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => {
                                        const userTasks = allTasks.filter(t => t.userId === user.id);
                                        return (
                                            <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-4 text-white">{user.name}</td>
                                                <td className="py-3 px-4 text-gray-300">{user.email}</td>
                                                <td className="py-3 px-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'admin'
                                                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50'
                                                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/50'
                                                        }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-gray-300">{userTasks.length}</td>
                                                <td className="py-3 px-4 text-gray-400 text-sm">
                                                    {new Date(user.createdAt).toLocaleDateString('id-ID')}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Tasks Tab */}
                {activeTab === 'tasks' && (
                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 shadow-xl animate-fadeIn">
                        <h2 className="text-xl font-bold text-white mb-4">All Tasks</h2>
                        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {allTasks.length === 0 ? (
                                <div className="text-center py-12 text-gray-400">
                                    <p>Belum ada tugas yang dibuat</p>
                                </div>
                            ) : (
                                allTasks.map((task) => (
                                    <div
                                        key={`${task.userId}_${task.id}`}
                                        className={`bg-white/5 border border-white/10 rounded-lg p-4 transition-all hover:bg-white/10 ${task.isDone ? 'opacity-60' : ''
                                            }`}
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className={`font-semibold text-white ${task.isDone ? 'line-through' : ''}`}>
                                                        {task.title}
                                                    </h3>
                                                    {task.isDone && (
                                                        <span className="px-2 py-0.5 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/50">
                                                            Selesai
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-400 mb-2">{task.description}</p>
                                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                        {task.userName}
                                                    </span>
                                                    <span>{new Date(task.createdAt).toLocaleString('id-ID')}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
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
