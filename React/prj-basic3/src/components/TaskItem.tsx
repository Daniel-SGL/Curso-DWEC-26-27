type TaskItemProps = {
  readonly id: number;
  title: string;
  done: boolean;
};

function TaskItem({ title, done }: TaskItemProps) {
  return (
    <section className="flex">
      <input className="" type="checkbox" defaultChecked={done} />
      <p>{title}</p>
      <button type="button">Borrar</button>
    </section>
  );
}

export default TaskItem;
