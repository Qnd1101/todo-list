import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-emerald-500" />
            <span className="text-xl font-semibold">TodoFlow</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link className="px-4 py-2 text-sm rounded hover:bg-gray-100" to="/login">로그인</Link>
            <Link className="px-4 py-2 text-sm rounded bg-emerald-600 text-white hover:bg-emerald-700" to="/signup">회원가입</Link>
          </nav>
        </header>

        <main className="mt-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              오늘을 정리하는 가장 깔끔한 방법
              <span className="block text-emerald-600">TodoFlow</span>
            </h1>
            <p className="text-gray-600 text-lg">
              빠른 검색, 강력한 정렬, 태그와 우선순위. 모바일부터 데스크톱까지
              반응형으로 완벽하게 동작합니다.
            </p>
            <div className="flex gap-3">
              <Link to="/signup" className="px-5 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">시작하기</Link>
              <Link to="/todos?demo=1" className="px-5 py-3 rounded-lg bg-gray-900 text-white hover:bg-black">데모 보기</Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white shadow-xl p-6 ring-1 ring-gray-100">
            <img className="rounded-xl" src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop" alt="preview" />
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="p-3 rounded-lg bg-emerald-50 text-emerald-700">빠른 정렬</div>
              <div className="p-3 rounded-lg bg-cyan-50 text-cyan-700">태그 관리</div>
              <div className="p-3 rounded-lg bg-amber-50 text-amber-700">마감 알림</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


