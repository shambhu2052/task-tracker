import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTask, getTaskTarcker } from "../Api/api";
import { useState } from "react";
import AddEditTask from "../Components/AddEditTask";
import { statusStyles } from "../constant";
import DeleteModal from "../Components/DeleteModal";
import { toast } from "react-toastify";
import { IoIosSearch } from "react-icons/io";
import { useDebounceSearch } from "../hooks/useDebounceSearch";

export default function HomePage() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [id, setId] = useState<string>("");
  const [taskName, setTaskName] = useState<string>("");
  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState<boolean>(false);
  const [filterValue, setFilterValue] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");
  const [sortedBy, setSortedBy] = useState<string>("titleName");
  const queryClient = useQueryClient();
  const debounceValue = useDebounceSearch(searchText);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["task", { filterValue, debounceValue, sortedBy }],
    queryFn: () =>
      getTaskTarcker({
        status: filterValue,
        q: debounceValue,
        _sort: sortedBy,
      }),
  });
  const { mutate, isPending } = useMutation({
    mutationFn: (id: string) => deleteTask(id),
    onSuccess: () => {
      toast.success("Task delete successfully");
      queryClient.invalidateQueries({ queryKey: ["task"] });
      setId("");
      setTaskName("");
      setIsOpenDeleteModal(false);
    },
    onError: () => {
      toast.error("Something went wrong while delete task");
    },
  });
  if (isLoading) {
    return <p>Fecthing Data</p>;
  }
  if (isError) {
    return <p>SomeThing Wrong</p>;
  }
  const onClose = () => {
    setIsOpen(false);
    setId("");
  };

  const handleCloseDeleteModal = () => {
    setIsOpenDeleteModal(false);
    setId("");
    setTaskName("");
  };

  const handleOpenUpdateModal = (id: string) => {
    setId(id);
    setIsOpen(true);
  };

  const handleOpenDeleteModal = (id: string, name: string) => {
    setId(id);
    setTaskName(name);
    setIsOpenDeleteModal(true);
  };

  const handleDeleteTask = () => {
    mutate(id);
  };

  const columns = [
    {
      header: "Title",
    },
    {
      header: "Due Date",
    },
    {
      header: "Staus",
    },
    {
      header: "Actions",
    },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-5">
      <div className="flex items-center justify-between py-2">
        <div className="flex gap-4 items-center">
          <h2 className="text-gray-500 font-semibold text-2xl">Task Tracker</h2>
          <div className="space-y-1">
            <p className="text-base font-medium">Filter</p>
            <select
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              className="w-[200px] px-2 py-2 rounded-md border border-gray-300"
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="space-y-1">
            <p className="text-base font-medium">Sort</p>
            <select
              value={sortedBy}
              onChange={(e) => setSortedBy(e.target.value)}
              className="w-[200px] px-2 py-2 rounded-md border border-gray-300"
            >
              <option value="titleName">Title</option>
              <option value="dueDate">Date</option>
            </select>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="px-6 py-2 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>
      <div className="max-w-md mt-3 flex gap-3 p-2 rounded-md border border-gray-500">
        <IoIosSearch size={25} />
        <input
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="outline-none w-full text-sm font-normal text-gray-700"
          placeholder="Search"
        />
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-300 text-left text-gray-800 ">
              {columns?.map((col: any, index) => (
                <th key={index} className="p-3 font-semibold">
                  {col?.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data?.length > 0 ? (
              data.map(
                (task: {
                  id: string;
                  titleName: string;
                  dueDate: string;
                  status: string;
                }) => (
                  <tr
                    key={task.id}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-3 text-base">{task.titleName}</td>
                    <td className="p-3 text-base">{task.dueDate}</td>
                    <td className="p-3 text-base">
                      <span
                        className={`px-3 py-1 rounded-full text-base  capitalize ${
                          statusStyles[task.status] ||
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      <button
                        onClick={() => handleOpenUpdateModal(task?.id)}
                        type="button"
                        className="px-5 py-3 bg-blue-600 text-white text-base rounded-md hover:bg-blue-700 cursor-pointer"
                      >
                        Update
                      </button>
                      <button
                        onClick={() =>
                          handleOpenDeleteModal(task?.id, task?.titleName)
                        }
                        type="button"
                        className="px-5 cursor-pointer py-3 bg-red-600 text-white text-base rounded-md hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="text-center py-4 text-gray-500"
                >
                  No tasks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {isOpen && <AddEditTask isOpen={isOpen} onClose={onClose} id={id} />}
      {isOpenDeleteModal && (
        <DeleteModal
          isDeleteOpenModal={isOpenDeleteModal}
          onClose={handleCloseDeleteModal}
          name={taskName}
          isPending={isPending}
          handleDeleteTask={handleDeleteTask}
        />
      )}
    </div>
  );
}
