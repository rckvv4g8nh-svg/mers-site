"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin() {
    const { error } = await authClient.signIn.email({
      email,
      password,
    });

    if (error) {
      setMessage("Ошибка входа");
    } else {
      setMessage("Вход выполнен!");
    }
  }

  return (
    <main  style={{ padding: 40 }}>
      <h1>Вход</h1>

      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleLogin}>Войти</button>

      <p>{message}</p>
    </main>
  );
}