import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { GuidesPage } from './pages/GuidesPage';
import { WorkshopPage } from './pages/WorkshopPage';
import { TasksPage } from './pages/TasksPage';

export function App() {
  return (
    // Следит за URL в адресной строке браузера
    <BrowserRouter>
      {/* Общий каркас: шапка и меню навигации на всех страницах */}
      <Layout>
        {/* Выбирает первый подходящий маршрут под текущий путь */}
        <Routes>
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/workshop" element={<WorkshopPage />} />
          <Route path="/tasks" element={<TasksPage />} />

          {/* Редирект с корня "/" на "/workshop" (или "/guides", как удобнее) */}
          <Route path="/" element={<Navigate to="/workshop" replace />} />

          {/* Запасной маршрут, если вбили несуществующий адрес */}
          <Route path="*" element={<Navigate to="/workshop" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;