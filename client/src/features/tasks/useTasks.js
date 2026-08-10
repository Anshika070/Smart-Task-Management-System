import { useEffect, useState } from "react";
import { taskService } from "../../services/taskService";

const GUEST_TASKS_KEY = "taskflow-guest-tasks";

export function useTasks(user) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    if (user.isGuest) {
      const storedTasks = JSON.parse(
        localStorage.getItem(GUEST_TASKS_KEY) || "[]",
      );

      setTasks(storedTasks);
      return;
    }

    loadTasks();
  }, [user]);

  function saveGuestTasks(items) {
    localStorage.setItem(GUEST_TASKS_KEY, JSON.stringify(items));
    setTasks(items);
  }

  async function loadTasks() {
    try {
      const data = await taskService.getAll();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setTasks([]);
    }
  }

  async function save(task) {
    try {
      // -------------------------
      // Guest user
      // -------------------------
      if (user?.isGuest) {
        if (task._id) {
          const updatedTasks = tasks.map((item) =>
            item._id === task._id ? { ...item, ...task } : item,
          );

          saveGuestTasks(updatedTasks);
        } else {
          const newTask = {
            ...task,
            _id: crypto.randomUUID(),
            completed: task.completed || false,
            createdAt: new Date().toISOString(),
          };

          saveGuestTasks([newTask, ...tasks]);
        }

        return;
      }

      // -------------------------
      // Registered user
      // -------------------------
      if (task._id) {
        const updated = await taskService.update(task._id, task);

        setTasks((items) =>
          items.map((item) => (item._id === updated._id ? updated : item)),
        );
      } else {
        const created = await taskService.create(task);

        setTasks((items) => [created, ...items]);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function toggle(id) {
    const task = tasks.find((t) => t._id === id);

    if (!task) return;

    // Guest
    if (user?.isGuest) {
      const updatedTasks = tasks.map((item) =>
        item._id === id ? { ...item, completed: !item.completed } : item,
      );

      saveGuestTasks(updatedTasks);
      return;
    }

    // Registered user
    try {
      const updated = await taskService.update(id, {
        completed: !task.completed,
      });

      setTasks((items) =>
        items.map((item) => (item._id === updated._id ? updated : item)),
      );
    } catch (err) {
      console.error(err);
    }
  }

  async function remove(id) {
    // Guest
    if (user?.isGuest) {
      const updatedTasks = tasks.filter((item) => item._id !== id);

      saveGuestTasks(updatedTasks);
      return;
    }

    // Registered user
    try {
      await taskService.remove(id);

      setTasks((items) => items.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  }

  return {
    tasks,
    save,
    toggle,
    remove,
  };
}
