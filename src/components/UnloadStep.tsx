import { useEffect, useState } from 'react';
import {
  createUnload,
  deleteUnload,
  fetchUnloads,
  type UnloadItem,
  type UnloadMethod,
} from '../api/unloadsApi';

const STORAGE_TEXT_KEY = 'taskflow_unload_draft_text';
const STORAGE_METHOD_KEY = 'taskflow_unload_draft_method';

const TRIGGER_WORDS: string[] = [
  'Учёба и лабы',
  'Долги и дедлайны',
  'Неотвеченные сообщения и письма',
  'Обещания другим людям',
  'Покупки и бытовые мелочи',
  'Здоровье, сон и тренировки',
  'Документы, оплаты, подписки',
  'Файлы на рабочем столе и вкладки браузера',
  'Идеи и проекты «на потом»',
];

const CROWBAR_STEPS: string[] = [
  '1. Сделай три спокойных глубоких вдоха и отложи телефон.',
  '2. Вспомни утро: с чего начался день, что планировал и что отложил.',
  '3. Пройдись по дню (учёба/работа, разговоры, переписки, дороги).',
  '4. Вспомни вечер и запиши всё, что за день не успел зафиксировать.',
];

interface UnloadStepProps {
  text: string;
  onTextChange: (value: string) => void;
  onNextStep: () => void;
}

export function UnloadStep({ text, onTextChange, onNextStep }: UnloadStepProps) {
  const [method, setMethod] = useState<UnloadMethod>(() => {
    const saved = localStorage.getItem(STORAGE_METHOD_KEY);
    return saved === 'crowbar' ? 'crowbar' : 'triggers';
  });

  const [savedUnloads, setSavedUnloads] = useState<UnloadItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(STORAGE_TEXT_KEY, text);
  }, [text]);

  useEffect(() => {
    localStorage.setItem(STORAGE_METHOD_KEY, method);
  }, [method]);

  useEffect(() => {
    fetchUnloads()
      .then(setSavedUnloads)
      .catch(() => {
        // Если сервер временно выключен, не ломаем экран
      });
  }, []);

  const handleAppendPrompt = (promptText: string) => {
    const prefix = text.trim() ? `${text.trimEnd()}\n` : '';
    onTextChange(`${prefix}${promptText}: `);
  };

  const handleSaveToServer = async () => {
    if (!text.trim()) {
      setStatusMessage('Сначала запиши хотя бы одну мысль.');
      return;
    }

    setIsSaving(true);
    setStatusMessage('');

    try {
      const created = await createUnload(text, method);
      setSavedUnloads((prev) => [created, ...prev]);
      setStatusMessage('Выгрузка сохранена на локальный сервер.');
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Не удалось сохранить выгрузку'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteUnload = async (id: string) => {
    setDeletingId(id);
    setStatusMessage('');

    try {
      await deleteUnload(id);
      setSavedUnloads((prev) => prev.filter((item) => item.id !== id));
      setStatusMessage('Выгрузка удалена.');
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Не удалось удалить выгрузку'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <h2>Этап 1. Выгрузка мыслей из рабочей памяти</h2>

      <div>
        <span>Выбери методику: </span>
        <button
          type="button"
          onClick={() => setMethod('triggers')}
          aria-pressed={method === 'triggers'}
        >
          {method === 'triggers' ? '[Выбрано] ' : ''}Метод спусковых крючков
        </button>
        <button
          type="button"
          onClick={() => setMethod('crowbar')}
          aria-pressed={method === 'crowbar'}
        >
          {method === 'crowbar' ? '[Выбрано] ' : ''}Вечерний гвоздодёр
        </button>
      </div>

      {method === 'triggers' && (
        <div>
          <h3>Подсказка: Метод спусковых крючков</h3>
          <p>
            Неспешно пробегись по категориям ниже. Если слово напомнило о
            забытом деле — нажми на него или сразу запиши мысль в поле ниже.
            После списка посиди 2–3 минуты в тишине: обычно всплывает самое
            важное.
          </p>
          <div>
            {TRIGGER_WORDS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => handleAppendPrompt(word)}
              >
                + {word}
              </button>
            ))}
          </div>
        </div>
      )}

      {method === 'crowbar' && (
        <div>
          <h3>Подсказка: Вечерний гвоздодёр</h3>
          <p>
            Вспомни прошедший день в хронологическом порядке и выгрузи всё, что
            осталось в голове:
          </p>
          <ul>
            {CROWBAR_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="unload-textarea">
          Поле свободной выгрузки (каждая мысль с новой строки):
        </label>
        <br />
        <textarea
          id="unload-textarea"
          rows={10}
          cols={60}
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Выгружай сюда всё, что крутится в голове..."
        />
      </div>

      <div>
        <button
          type="button"
          onClick={handleSaveToServer}
          disabled={isSaving}
        >
          {isSaving ? 'Сохранение...' : 'Сохранить выгрузку на сервер'}
        </button>
        <button type="button" onClick={onNextStep}>
          Перейти к Этапу 2 (Сырые задачи)
        </button>
      </div>

      {statusMessage && <p>{statusMessage}</p>}

      {savedUnloads.length > 0 && (
        <div>
          <h3>Последние сохранённые выгрузки ({savedUnloads.length})</h3>
          <ul>
            {savedUnloads.slice(0, 5).map((item) => (
              <li key={item.id}>
                <strong>
                  [{item.method === 'crowbar' ? 'Гвоздодёр' : 'Крючки'}]
                </strong>{' '}
                {new Date(item.createdAt).toLocaleString('ru-RU')} —{' '}
                <button type="button" onClick={() => onTextChange(item.text)}>
                  Загрузить в поле
                </button>{' '}
                <button
                  type="button"
                  onClick={() => handleDeleteUnload(item.id)}
                  disabled={deletingId === item.id}
                >
                  {deletingId === item.id ? 'Удаление...' : 'Удалить'}
                </button>
                <pre>{item.text}</pre>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}