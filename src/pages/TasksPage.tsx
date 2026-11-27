// Описываем тип входящих данных (Props)
interface TaskItemProps {
  title: string;
}

// Компонент принимает данные через Props (только для чтения)
function TaskItem({ title }: TaskItemProps) {
  return <div>- {title}</div>;
}

export function TasksPage() {
  return (
    <div>
      <h1>Задачи</h1>
      {/* Передаем данные в дочерний компонент через атрибуты JSX */}
      <TaskItem title="Тестовая задача 1" />
      <TaskItem title="Тестовая задача 2" />
    </div>
  );
}
