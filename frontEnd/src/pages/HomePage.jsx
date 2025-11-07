import React, { useState, useEffect } from "react";
import AddTask from "../components/AddTask";
import Header from "../components/Header";
import StartAndFilter from "../components/StartAndFilter";
import TaskList from "../components/TaskList";
import TaskListPanigation from "../components/TaskListPanigation";
import DateTimeFilter from "../components/DateTimeFilter";
import api from "@/lib/axios";
import { toast } from "sonner";

function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setDateQuery] = useState("all");

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      const data = await api.get("/tasks");
      setTasks(data);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách task:", error);
      toast.error("Không thể tải danh sách nhiệm vụ.");
    }
  };

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle task changes (update or delete)
  const handleTaskChanged = async (updatedTask) => {
    if (updatedTask._delete) {
      // Delete task
      try {
        await api.delete(`/tasks/${updatedTask._id}`);
        toast.success("Nhiệm vụ đã được xóa.");
        fetchTasks();
      } catch (error) {
        console.error("Lỗi khi xóa task:", error);
        toast.error("Không thể xóa nhiệm vụ.");
      }
    } else {
      // Update task
      try {
        await api.put(`/tasks/${updatedTask._id}`, {
          title: updatedTask.title,
          status: updatedTask.status,
          completedAt: updatedTask.completedAt,
        });
        toast.success("Nhiệm vụ đã được cập nhật.");
        fetchTasks();
      } catch (error) {
        console.error("Lỗi khi cập nhật task:", error);
        toast.error("Không thể cập nhật nhiệm vụ.");
      }
    }
  };

  // Filter tasks by status
  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "active") return task.status === "active";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  // Count tasks
  const activeTasksCount = tasks.filter((t) => t.status === "active").length;
  const completedTasksCount = tasks.filter(
    (t) => t.status === "completed"
  ).length;

  return (
    <div className="min-h-screen w-full bg-[#fefcff] relative">
      {/* Dreamy Sky Pink Glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        radial-gradient(circle at 30% 70%, rgba(173, 216, 230, 0.35), transparent 60%),
        radial-gradient(circle at 70% 30%, rgba(255, 182, 193, 0.4), transparent 60%)`,
        }}
      />
      {/* Your Content/Components */}
      <div className="contain pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl pd-6 mx-auto">
          <Header />

          <AddTask handleNewTaskAdded={fetchTasks} />

          {/* Thống kê và bộ lọc */}
          <StartAndFilter
            completedTasksCount={completedTasksCount}
            activeTasksCount={activeTasksCount}
            filter={filter}
            setFilter={setFilter}
          />

          {/* Danh sách nhiệm vụ */}
          <TaskList
            filteredTasks={filteredTasks}
            filter={filter}
            handleTaskChanged={handleTaskChanged}
          />

          {/* Phân trang và lọc theo date */}
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPanigation />
            <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
