import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { login as saveToken } from '../lib/auth';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return setError('아이디/비밀번호를 입력하세요.');
    setError(null);
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { username, password });
      saveToken(data.token);
      navigate('/todos');
    } catch (err) {
      setError('로그인에 실패했습니다. 정보를 확인해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <div className="bg-white/70 backdrop-blur rounded-3xl p-8 shadow-xl ring-1 ring-gray-100">
            <div className="mb-6 flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500" />
              <div className="font-semibold">TodoFlow</div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">반가워요! 계속하려면 로그인하세요</h1>
                <p className="text-gray-600 mt-1 text-sm">계정이 없으신가요? <Link className="text-emerald-700 underline" to="/signup">회원가입</Link></p>
              </div>
              <div className="flex gap-2 items-center">
                <Link to="/" className="inline-flex items-center h-10 px-4 rounded-lg hover:bg-gray-100 leading-none">홈으로</Link>
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              {error && <div className="text-sm text-red-600">{error}</div>}

              <label className="block">
                <span className="text-sm text-gray-700">아이디</span>
                <input className="mt-1 w-full border rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="your_id" value={username} onChange={e => setUsername(e.target.value)} />
              </label>

              <label className="block">
                <span className="text-sm text-gray-700">비밀번호</span>
                <div className="mt-1 relative">
                  <input className="w-full border rounded-lg px-3 py-3 pr-24 focus:outline-none focus:ring-2 focus:ring-emerald-500" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                  <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-sm px-3 h-8 inline-flex items-center rounded hover:bg-gray-100" onClick={() => setShowPw(p => !p)}>{showPw ? '숨기기' : '표시'}</button>
                </div>
              </label>

              <button disabled={loading} className="w-full bg-emerald-600 text-white h-11 rounded-lg hover:bg-emerald-700 disabled:opacity-50">{loading ? '로그인 중...' : '로그인'}</button>

              <div className="text-xs text-gray-500 text-center">회사/팀 계정은 관리자에게 문의하세요.</div>
            </form>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-gray-100">
            <img className="w-full h-[340px] md:h-[520px] object-cover" src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1470&auto=format&fit=crop" alt="workspace" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <div className="text-lg font-semibold">오늘을 정리하는 가장 깔끔한 방법</div>
              <div className="text-sm text-white/80">검색 · 정렬 · 태그 · 알림까지 한 번에</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



