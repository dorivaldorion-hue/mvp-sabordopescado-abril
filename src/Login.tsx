import React from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from './firebase';

export default function Login() {
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      window.location.hash = '#/admin';
    } catch (error: any) {
      console.error(error);
      alert('Erro ao fazer login: ' + error.message);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-sm p-4 text-center" style={{ maxWidth: '400px', width: '100%' }}>
        <h3 className="mb-4">Painel Administrativo</h3>
        <p className="text-muted mb-4">Faça login com sua conta Google para prosseguir.</p>
        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Entrar com Google
        </button>
      </div>
    </div>
  );
}
