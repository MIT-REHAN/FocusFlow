"use client";

import AddTodo from "@/components/AddTodo";
import Navbar from "@/components/Navbar";
import TodosMessage from "@/components/TodosMessage";
import { Settings, ChevronDown, User, Calendar, Linkedin, Twitter } from "lucide-react";

export default function Page() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <main className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-start items-center">
      <div className="w-full max-w-xl glass-panel rounded-[24px] overflow-hidden shadow-2xl">
        
        {/* macOS Style Window Titlebar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/5 bg-white/20">
          {/* Traffic Lights */}
          <div className="flex gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e] block"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123] block"></span>
            <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29] block"></span>
          </div>
          
          {/* Title Dropdown */}
          <div className="flex items-center gap-1.5 cursor-pointer hover:bg-black/5 px-3 py-1 rounded-lg transition-all duration-200">
            <span className="text-sm font-medium text-gray-700 select-none">Todo</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
          </div>

          {/* Settings Button */}
          <button className="text-gray-500 hover:text-gray-700 hover:bg-black/5 p-1.5 rounded-lg transition-all duration-200">
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Welcome User & Date */}
          <div className="flex items-center justify-between pb-4 border-b border-black/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center shadow-md shadow-sky-500/10">
                <User className="text-white w-5 h-5" />
              </div>
              <div>
                <h1 className="font-semibold text-lg tracking-tight text-gray-800 flex items-center gap-1.5">
                  Hello, <span className="text-indigo-600 font-bold">Rehan</span>
                  <span className="flex items-center gap-1.5 ml-1">
                    <a
                      href="https://www.linkedin.com/in/rehan-azim-64602a224/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-indigo-600 transition-colors duration-200"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://x.com/for_rehanazim"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-indigo-600 transition-colors duration-200"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                    </a>
                  </span>
                </h1>
                <p className="text-xs text-gray-500">Here are your tasks for today</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-black/5 px-2.5 py-1 rounded-full text-[11px] font-medium text-gray-600 border border-black/5">
              <Calendar className="w-3 h-3 text-indigo-500" />
              <span>{today}</span>
            </div>
          </div>

          {/* Navigation Filter Tabs */}
          <Navbar />

          {/* Input Form */}
          <AddTodo />

          {/* Tasks List */}
          <TodosMessage />
        </div>
      </div>
    </main>
  );
}
