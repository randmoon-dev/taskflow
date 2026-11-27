import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div>
      <nav>
        <Link to="/">О проекте</Link> |{' '}
        <Link to="/tasks">Задачи</Link> |{' '}
        <Link to="/analytics">Аналитика</Link>
      </nav>

      <main>{children}</main>
    </div>
  );
}