"use client";

import { useSession, authClient } from "@/lib/auth-client";
import Link from "next/link";

export default function Home() {
  const { data: session, isPending } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Next Auth Demo</h1>
          {session && (
            <button
              onClick={async () => {
                await authClient.signOut();
                window.location.href = "/";
              }}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              Sair
            </button>
          )}
        </div>
      </nav>

      <main className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white mb-8">Hello World</h1>

          {isPending ? (
            <p className="text-xl text-slate-300">Carregando...</p>
          ) : session ? (
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 max-w-md mx-auto">
              <p className="text-xl text-slate-200 mb-4">
                Logado como <span className="font-bold text-green-400">{session.user.email || session.user.name}</span>
              </p>
              <div className="text-sm text-slate-400 space-y-2">
                <p>
                  <strong>Nome:</strong> {session.user.name}
                </p>
                <p>
                  <strong>Email:</strong> {session.user.email}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xl text-slate-300 mb-8">Você não está logado</p>
              <Link href="/login" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition inline-block">
                Ir para Login
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
