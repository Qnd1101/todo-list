import { useState } from 'react';

export type TodoFormValues = {
  title: string;
  content?: string;
  dueDate?: string; // ISO local date
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  tags: string[];
};

export default function TodoForm({ initial, onSubmit, onCancel }: {
  initial: TodoFormValues;
  onSubmit: (values: TodoFormValues) => void | Promise<void>;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<TodoFormValues>(initial);

  const set = (k: keyof TodoFormValues, v: any) => setValues(prev => ({ ...prev, [k]: v }));

  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(values); }}>
      <div className="text-lg font-semibold">할 일 편집</div>
      <input className="w-full border rounded-lg px-3 py-2" placeholder="제목" value={values.title} onChange={e => set('title', e.target.value)} required />
      <textarea className="w-full border rounded-lg px-3 py-2" placeholder="설명" rows={4} value={values.content ?? ''} onChange={e => set('content', e.target.value)} />
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm">마감일
          <input className="mt-1 w-full border rounded-lg px-3 py-2" type="date" value={values.dueDate ?? ''} onChange={e => set('dueDate', e.target.value)} />
        </label>
        <label className="block text-sm">우선순위
          <select className="mt-1 w-full border rounded-lg px-3 py-2" value={values.priority} onChange={e => set('priority', e.target.value)}>
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </label>
      </div>
      <label className="block text-sm">상태
        <select className="mt-1 w-full border rounded-lg px-3 py-2" value={values.status} onChange={e => set('status', e.target.value)}>
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>
      </label>
      <label className="block text-sm">태그 (쉼표로 구분)
        <input className="mt-1 w-full border rounded-lg px-3 py-2" value={values.tags.join(', ')} onChange={e => set('tags', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} />
      </label>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="px-4 py-2 rounded-lg hover:bg-gray-100" onClick={onCancel}>취소</button>
        <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-600 text-white">저장</button>
      </div>
    </form>
  );
}
