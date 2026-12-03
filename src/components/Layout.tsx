import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div>
      <nav>
        <Link to="/guides">Гайды</Link> |{' '}
        <Link to="/workshop">Мастерская</Link> |{' '}
        <Link to="/tasks">Готовые задачи</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}