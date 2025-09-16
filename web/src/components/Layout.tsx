import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, logout } from '../lib/auth';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const demo = useMemo(() => new URLSearchParams(location.search).get('demo') === '1', []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-20 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-3">
          <button aria-label="menu" className="p-2 rounded hover:bg-gray-100" onClick={() => setOpen(true)}>
            <div className="w-5 h-0.5 bg-gray-900 mb-1" />
            <div className="w-5 h-0.5 bg-gray-900 mb-1" />
            <div className="w-5 h-0.5 bg-gray-900" />
          </button>
          <Link to="/" className="font-semibold">TodoFlow</Link>
          <div className="ml-auto flex items-center gap-2">
            <Link to={demo ? '/todos?demo=1' : '/todos'} className="px-3 py-1.5 rounded hover:bg-gray-100">할 일</Link>
            {isAuthenticated() ? (
              <button className="px-3 py-1.5 rounded bg-gray-900 text-white" onClick={() => { logout(); navigate('/'); }}>로그아웃</button>
            ) : (
              <Link className="px-3 py-1.5 rounded bg-gray-900 text-white" to="/login">로그인</Link>
            )}
          </div>
        </div>
      </header>

      <aside className={`fixed inset-y-0 left-0 z-30 w-72 bg-white border-r transform transition-transform ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-14 flex items-center px-4 border-b">
          <span className="font-semibold">메뉴</span>
          <button className="ml-auto p-2 rounded hover:bg-gray-100" onClick={() => setOpen(false)}>닫기</button>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/todos" className="block px-3 py-2 rounded hover:bg-gray-100">오늘</Link>
          <a className="block px-3 py-2 rounded hover:bg-gray-100">일정</a>
          <a className="block px-3 py-2 rounded hover:bg-gray-100">태그</a>
          <a className="block px-3 py-2 rounded hover:bg-gray-100">설정</a>
        </nav>
      </aside>

      {open && <div className="fixed inset-0 z-20 bg-black/30" onClick={() => setOpen(false)} />}

      <main className="max-w-6xl mx-auto p-4 md:p-6">
        {children}
      </main>
    </div>
  );
}


