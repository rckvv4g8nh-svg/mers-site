"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister() {
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
    });

    if (error) {
      setMessage("Ошибка регистрации");
    } else {
      setMessage("Регистрация успешна!");
    }
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>Регистрация</h1>

      <input placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleRegister}>Зарегистрироваться</button>

      <p>{message}</p>
    </main>
  );
}