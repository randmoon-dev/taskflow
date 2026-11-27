// Импортируем компоненты маршрутизации из библиотеки react-router-dom
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Импортируем наши созданные страницы и общий каркас Layout (именованный импорт в { })
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { TasksPage } from './pages/TasksPage';
import { AnalyticsPage } from './pages/AnalyticsPage';

export function App() {
  return (
    // BrowserRouter — главный провайдер, который следит за адресной строкой браузера
    <BrowserRouter>
      {/* Оборачиваем все маршруты в Layout, чтобы шапка и меню были на каждой странице */}
      <Layout>
        {/* Routes — контейнер, который выбирает ОДИН подходящий маршрут под текущий URL */}
        <Routes>
          <Route path="/" element={<AboutPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

// Экспорт по умолчанию (default) — нужен для главного файла main.tsx
export default App;
