import { useState } from 'react';

type TabKey = 'unload' | 'raw' | 'refine';

export function WorkshopPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('unload');
  const [rawText, setRawText] = useState<string>('');

  return (
    <div>
      <h1>Мастерская разгрузки</h1>

      <div>
        <button type="button" onClick={() => setActiveTab('unload')}>
          1. Выгрузка
        </button>
        <button type="button" onClick={() => setActiveTab('raw')}>
          2. Сырые задачи
        </button>
        <button type="button" onClick={() => setActiveTab('refine')}>
          3. Доработка
        </button>
      </div>

      {activeTab === 'unload' && (
        <div>
          <h2>Этап 1: Выгрузка мыслей</h2>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Пиши мысли сюда..."
          />
        </div>
      )}

      {activeTab === 'raw' && (
        <div>
          <h2>Этап 2: Сырые задачи</h2>
          <p>Текст из выгрузки сохранился: {rawText || '(пусто)'}</p>
        </div>
      )}

      {activeTab === 'refine' && (
        <div>
          <h2>Этап 3: Доработка задач</h2>
          <p>Здесь будем дорабатывать сырые задачи.</p>
        </div>
      )}
    </div>
  );
}