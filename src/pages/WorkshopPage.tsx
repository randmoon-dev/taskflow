import { useState } from 'react';
import { UnloadStep } from '../components/UnloadStep';

type WorkshopStep = 'unload' | 'raw' | 'refine';

const STORAGE_TEXT_KEY = 'taskflow_unload_draft_text';

export function WorkshopPage() {
  const [activeStep, setActiveStep] = useState<WorkshopStep>('unload');
  const [rawText, setRawText] = useState<string>(
    () => localStorage.getItem(STORAGE_TEXT_KEY) ?? ''
  );

  return (
    <div>
      <h1>Мастерская разгрузки</h1>
      <p>
        Пошаговая обработка мыслей: выгрузка из головы, превращение в
        черновики и доводка до понятных шагов.
      </p>

      <div>
        <button type="button" onClick={() => setActiveStep('unload')}>
          {activeStep === 'unload' ? '[Активно] ' : ''}1. Выгрузка
        </button>
        <button type="button" onClick={() => setActiveStep('raw')}>
          {activeStep === 'raw' ? '[Активно] ' : ''}2. Сырые задачи
        </button>
        <button type="button" onClick={() => setActiveStep('refine')}>
          {activeStep === 'refine' ? '[Активно] ' : ''}3. Доводка задач
        </button>
      </div>

      {activeStep === 'unload' && (
        <UnloadStep
          text={rawText}
          onTextChange={setRawText}
          onNextStep={() => setActiveStep('raw')}
        />
      )}

      {activeStep === 'raw' && (
        <section>
          <h2>Этап 2. Сырые задачи</h2>
          <p>Здесь разберём строки из выгрузки на черновики задач.</p>
          <pre>{rawText || 'Выгрузка пока пустая.'}</pre>
          <div>
            <button type="button" onClick={() => setActiveStep('unload')}>
              Назад к выгрузке
            </button>
            <button type="button" onClick={() => setActiveStep('refine')}>
              Перейти к Этапу 3 (Доводка задач)
            </button>
          </div>
        </section>
      )}

      {activeStep === 'refine' && (
        <section>
          <h2>Этап 3. Доводка задач</h2>
          <p>
            Здесь сформулируем понятные первые шаги для Обезьянки и отправим в
            список задач.
          </p>
          <div>
            <button type="button" onClick={() => setActiveStep('raw')}>
              Назад к сырым задачам
            </button>
          </div>
        </section>
      )}
    </div>
  );
}