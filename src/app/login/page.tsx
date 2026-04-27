'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import './login.css';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push('/');
      router.refresh();
    } else {
      setError('비밀번호가 틀렸습니다.');
    }
  };

  return (
    <div className="loginContainer">
      <div className="loginCard card">
        <h1 className="title">신혼여행 가계부 💍</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="password"
            className="input"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" className="button">
            입장하기
          </button>
        </form>
      </div>
    </div>
  );
}
