import React, { useState } from 'react';
import { Heart, Activity, Home, BookOpen, Bell, User, LogOut, Menu, X } from 'lucide-react';

export default function Navigation({ currentPage, setCurrentPage, onLogout, user }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'diseases', label: 'Heart Diseases', icon: Heart },
        { id: 'guidelines', label: 'Guidelines', icon: BookOpen },
    ];

    return (
        <>
            <nav className="sticky top-0 z-50 glass-effect shadow-lg border-b border-gray-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo & Brand */}
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                                    <Activity className="h-7 w-7 text-white" />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold gradient-text-blue">ECG Diagnostic</h1>
                                <p className="text-xs text-gray-500 font-medium">AI-Powered Analysis</p>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <ul className="hidden md:flex items-center gap-2">
                            {navItems.map((item) => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => setCurrentPage(item.id)}
                                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 ${currentPage === item.id
                                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                            }`}
                                    >
                                        <item.icon className="h-5 w-5" />
                                        <span>{item.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {/* Desktop User Actions */}
                        <div className="hidden md:flex items-center gap-3">
                            {/* Notifications */}
                            <button className="relative p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>

                            {/* User Profile */}
                            <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-all">
                                <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <User className="h-5 w-5 text-white" />
                                </div>
                                <div className="hidden lg:block">
                                    <p className="text-sm font-semibold text-gray-900 leading-tight">
                                        {user?.email?.split('@')[0] || 'User'}
                                    </p>
                                    <p className="text-xs text-gray-500">{user?.email || 'demo@ecg.com'}</p>
                                </div>
                            </div>

                            {/* Logout Button */}
                            <button
                                onClick={onLogout}
                                className="flex items-center gap-2 px-4 py-2.5 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 hover:border-red-300 rounded-xl font-semibold transition-all duration-200"
                            >
                                <LogOut className="h-5 w-5" />
                                <span>Logout</span>
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-200/50 glass-effect">
                        <div className="px-4 py-4 space-y-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setCurrentPage(item.id);
                                        setMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${currentPage === item.id
                                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                            : 'text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    <item.icon className="h-5 w-5" />
                                    <span>{item.label}</span>
                                </button>
                            ))}

                            {/* Mobile User Info */}
                            <div className="pt-4 mt-4 border-t border-gray-200">
                                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl mb-2">
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                        <User className="h-5 w-5 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-gray-900">{user?.email || 'demo@ecg.com'}</p>
                                        <p className="text-xs text-gray-500">Active Session</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => {
                                        onLogout();
                                        setMobileMenuOpen(false);
                                    }}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl font-semibold transition-all"
                                >
                                    <LogOut className="h-5 w-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
