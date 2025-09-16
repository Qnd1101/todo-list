import { useEffect, useMemo, useState } from 'react';
import api from '../lib/api';
import ProtectedRoute from '../components/ProtectedRoute';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import TodoForm, { TodoFormValues } from '../components/TodoForm';

type Todo = {
  id: number;
  title: string;
  content?: string;
  dueDate?: string;
  createdAt: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  tags?: string[];
};

type Page<T> = {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

function TodosInner() {
  const [data, setData] = useState<Page<Todo> | null>(null);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(20);
  const [sort, setSort] = useState('createdAt,desc');
  const isDemo = new URLSearchParams(location.search).get('demo') === '1';
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState<Todo | null>(null);

  const DEMO_KEY = 'demo_todos';
  const readDemo = (): Todo[] => JSON.parse(localStorage.getItem(DEMO_KEY) || '[]');
  const writeDemo = (arr: Todo[]) => localStorage.setItem(DEMO_KEY, JSON.stringify(arr));

  const applySort = (arr: Todo[]): Todo[] => {
    const [field, dirRaw] = sort.split(',');
    const dir = (dirRaw || 'desc').toLowerCase() === 'asc' ? 1 : -1;
    const priorityWeight: Record<'LOW' | 'MEDIUM' | 'HIGH', number> = { LOW: 0, MEDIUM: 1, HIGH: 2 };
    return [...arr].sort((a, b) => {
      let av: any = (a as any)[field];
      let bv: any = (b as any)[field];
      if (field === 'priority') { av = priorityWeight[a.priority]; bv = priorityWeight[b.priority]; }
      const toNum = (v: any) => typeof v === 'string' && /\d{4}-\d{2}-\d{2}T/.test(v) ? new Date(v).getTime() : v;
      av = toNum(av); bv = toNum(bv);
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (av < bv) return -1 * dir; if (av > bv) return 1 * dir; return 0;
    });
  };

  const paginate = (arr: Todo[]): Page<Todo> => ({
    content: arr.slice(page * size, page * size + size),
    totalElements: arr.length,
    totalPages: Math.max(1, Math.ceil(arr.length / size)),
    number: page,
    size
  });

  const fetchList = async () => {
    if (isDemo) {
      const existing = applySort(readDemo());
      if (existing.length === 0) {
        const seed: Todo[] = Array.from({ length: 15 }).map((_, i) => ({
          id: i + 1,
          title: `데모 작업 ${i + 1}`,
          content: i % 2 === 0 ? '설명 텍스트 예시입니다.' : undefined,
          createdAt: new Date().toISOString(),
          dueDate: i % 3 === 0 ? new Date(Date.now() + i * 86400000).toISOString() : undefined,
          priority: (['LOW','MEDIUM','HIGH'] as const)[i % 3],
          status: (['TODO','IN_PROGRESS','DONE'] as const)[i % 3],
          tags: i % 2 === 0 ? ['Tag 1'] : ['Tag 2']
        }));
        writeDemo(seed);
        setData(paginate(applySort(seed)));
        return;
      }
      setData(paginate(existing));
      return;
    }
    const { data } = await api.get<Page<Todo>>('/todos', { params: { page, size, sort } });
    setData(data);
  };

  useEffect(() => { fetchList(); }, [page, size, sort]);

  const canPrev = useMemo(() => (data?.number ?? 0) > 0, [data]);
  const canNext = useMemo(() => (data && data.number < data.totalPages - 1) ?? false, [data]);

  const onCreate = async () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const saveForm = async (values: TodoFormValues) => {
    if (isDemo) {
      const arr = readDemo();
      if (editing) {
        const idx = arr.findIndex(x => x.id === editing.id);
        if (idx >= 0) {
          arr[idx] = {
            ...arr[idx],
            ...values,
            dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined
          } as Todo;
        }
      } else {
        const next: Todo = {
          id: (arr[arr.length - 1]?.id ?? 0) + 1,
          title: values.title,
          content: values.content,
          createdAt: new Date().toISOString(),
          dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
          priority: values.priority,
          status: values.status,
          tags: values.tags
        };
        arr.unshift(next);
      }
      writeDemo(arr);
      setEditorOpen(false);
      setPage(0);
      setData(paginate(applySort(arr)));
      return;
    }
    try {
      if (editing) {
        await api.put(`/todos/${editing.id}`, {
          title: values.title,
          content: values.content,
          dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
          priority: values.priority,
          status: values.status,
          tags: values.tags
        });
      } else {
        await api.post('/todos', {
          title: values.title,
          content: values.content,
          dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
          priority: values.priority,
          status: values.status,
          tags: values.tags
        });
      }
      setEditorOpen(false);
      setPage(0);
      fetchList();
    } catch (e) {
      alert('저장 중 오류가 발생했습니다.');
    }
  };

  const toggleStatus = (t: Todo) => {
    if (!isDemo) return;
    const arr = readDemo();
    const idx = arr.findIndex(x => x.id === t.id);
    if (idx >= 0) {
      const order: Todo['status'][] = ['TODO','IN_PROGRESS','DONE'];
      const nextStatus = order[(order.indexOf(arr[idx].status) + 1) % order.length];
      arr[idx].status = nextStatus;
      writeDemo(arr);
      setData(paginate(applySort(arr)));
    }
  };

  const updateTitle = (t: Todo, title: string) => {
    if (!isDemo) return;
    const arr = readDemo();
    const idx = arr.findIndex(x => x.id === t.id);
    if (idx >= 0) {
      arr[idx].title = title;
      writeDemo(arr);
      setData(paginate(applySort(arr)));
    }
  };

  const removeTodo = async (t: Todo) => {
    if (isDemo) {
      const arr = readDemo().filter(x => String(x.id) !== String(t.id));
      writeDemo(arr);
      const sorted = applySort(arr);
      const newTotalPages = Math.max(1, Math.ceil(sorted.length / size));
      const newPage = Math.min(page, newTotalPages - 1);
      if (newPage !== page) setPage(newPage);
      setData({
        content: sorted.slice(newPage * size, newPage * size + size),
        totalElements: sorted.length,
        totalPages: newTotalPages,
        number: newPage,
        size
      });
      return;
    }
    try {
      await api.delete(`/todos/${t.id}`);
      // 삭제 후 현재 페이지가 비면 이전 페이지로 보정
      await fetchList();
      if (data && data.content.length === 1 && page > 0) {
        setPage(page - 1);
        await fetchList();
      }
    } catch (e) {
      alert('삭제 중 오류가 발생했습니다. 다시 시도해 주세요.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">오늘의 보드</h1>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <label className="text-sm">정렬:</label>
        <select className="border rounded px-2 py-1" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="createdAt,desc">최신 등록</option>
          <option value="createdAt,asc">오래된 등록</option>
          <option value="dueDate,asc">마감 임박</option>
          <option value="dueDate,desc">마감 느림</option>
          <option value="priority,desc">중요도 높음</option>
          <option value="priority,asc">중요도 낮음</option>
        </select>
        <button className="ml-auto px-3 py-1.5 rounded bg-emerald-600 text-white" onClick={onCreate}>+ 새 작업</button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.content.map(t => (
          <div key={t.id} className="rounded-xl bg-white shadow p-4 ring-1 ring-gray-100 hover:shadow-md transition">
            <div className="flex items-start justify-between gap-3">
              <input
                className="font-medium text-gray-900 w-full bg-transparent border-b border-transparent focus:border-emerald-300 focus:outline-none"
                defaultValue={t.title}
                onBlur={(e) => updateTitle(t, e.target.value)}
              />
              <span className={`text-xs px-2 py-0.5 rounded-full ${t.priority === 'HIGH' ? 'bg-red-50 text-red-700' : t.priority === 'MEDIUM' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{t.priority}</span>
            </div>
            {t.content && <div className="mt-1 text-sm text-gray-600 line-clamp-2">{t.content}</div>}
            <div className="mt-2 text-xs text-gray-500 flex items-center gap-2">
              <span>등록 {new Date(t.createdAt).toLocaleDateString()}</span>
              {t.dueDate && <span>· 마감 {new Date(t.dueDate).toLocaleDateString()}</span>}
            </div>
            {t.tags && t.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {t.tags.map(tag => (
                  <span key={tag} className="text-xs bg-gray-100 px-2 py-0.5 rounded">{tag}</span>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm rounded bg-gray-100 hover:bg-gray-200" onClick={() => toggleStatus(t)}>상태: {t.status}</button>
              <button className="px-3 py-1.5 text-sm rounded bg-gray-100 hover:bg-gray-200" onClick={() => { setEditing(t); setEditorOpen(true); }}>편집</button>
              <button className="px-3 py-1.5 text-sm rounded bg-rose-50 text-rose-700 hover:bg-rose-100" onClick={() => removeTodo(t)}>삭제</button>
            </div>
          </div>
        ))}
        {!data && <div className="p-6 text-center text-gray-500">로딩 중...</div>}
      </div>

      <div className="flex items-center gap-2">
        <button disabled={!canPrev} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50" onClick={() => setPage(p => Math.max(0, p - 1))}>이전</button>
        <span className="text-sm">{(data?.number ?? 0) + 1} / {data?.totalPages ?? 1}</span>
        <button disabled={!canNext} className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50" onClick={() => setPage(p => p + 1)}>다음</button>
        <select className="ml-auto border rounded px-2 py-1" value={size} onChange={e => setSize(parseInt(e.target.value))}>
          {[10,20,50,100].map(s => <option key={s} value={s}>{s}개</option>)}
        </select>
      </div>

      <Modal open={editorOpen} onClose={() => setEditorOpen(false)}>
        <TodoForm
          initial={{
            title: editing?.title ?? '',
            content: editing?.content ?? '',
            dueDate: editing?.dueDate ? new Date(editing.dueDate).toISOString().slice(0,10) : '',
            priority: editing?.priority ?? 'MEDIUM',
            status: editing?.status ?? 'TODO',
            tags: editing?.tags ?? []
          }}
          onSubmit={saveForm}
          onCancel={() => setEditorOpen(false)}
        />
      </Modal>
    </div>
  );
}

export default function Todos() {
  return (
    <ProtectedRoute>
      <Layout>
        <TodosInner />
      </Layout>
    </ProtectedRoute>
  );
}



