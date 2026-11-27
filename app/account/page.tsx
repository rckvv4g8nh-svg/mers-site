"use client";

import { authClient } from "@/lib/auth-client";

export default function AccountPage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <p>Загрузка...</p>;
  }

  if (!session) {
    return (
      <main style={{ padding: 40 }}>
        <h1>Вы не вошли в аккаунт</h1>
        <a href="/login">Войти</a>
      </main>
    );
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>Мой аккаунт</h1>

      <p>Имя: {session.user.name}</p>
      <p>Email: {session.user.email}</p>

      <button onClick={() => authClient.signOut()}>
        Выйти
      </button>
    </main>
  );
}