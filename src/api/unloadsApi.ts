const API_URL = 'http://localhost:4000/api/unloads';

export type UnloadMethod = 'triggers' | 'crowbar';

export interface UnloadItem {
  id: string;
  method: UnloadMethod | string;
  text: string;
  createdAt: string;
}

export async function fetchUnloads(): Promise<UnloadItem[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Не удалось загрузить историю выгрузок');
  }
  return response.json();
}

export async function createUnload(
  text: string,
  method: UnloadMethod
): Promise<UnloadItem> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, method }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => null);
    throw new Error(errData?.error ?? 'Ошибка при сохранении выгрузки');
  }

  return response.json();
}

export async function deleteUnload(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => null);
    throw new Error(errData?.error ?? 'Ошибка при удалении выгрузки');
  }
}