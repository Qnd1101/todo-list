import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!username || !password) return setError('아이디/비밀번호를 입력하세요.');
    if (password !== confirm) return setError('비밀번호가 일치하지 않습니다.');
    try {
      await api.post('/auth/signup', { username, password });
      navigate('/login');
    } catch (err: any) {
      setError(err?.response?.data?.error ?? '회원가입 실패');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 to-white p-6">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-5">
        <h1 className="text-2xl font-bold">회원가입</h1>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <input className="w-full border rounded-lg px-3 py-2" placeholder="아이디" value={username} onChange={e => setUsername(e.target.value)} />
        <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="비밀번호" value={password} onChange={e => setPassword(e.target.value)} />
        <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="비밀번호 확인" value={confirm} onChange={e => setConfirm(e.target.value)} />
        <button className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700">가입하기</button>
        <div className="text-sm text-center text-gray-600">
          이미 계정이 있으신가요? <Link className="text-emerald-700 underline" to="/login">로그인</Link>
        </div>
      </form>
    </div>
  );
}


