import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Modal from "./Modal";
import { object, string } from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addTask, getByIdTask, updateTask } from "../Api/api";
import { toast } from "react-toastify";
interface AddEditProps {
  isOpen: boolean;
  onClose: () => void;
  id?: string;
}
type FormType = {
  titleName: string;
  dueDate: string;
  status: string;
};
const schema = object({
  titleName: string()
    .required("Please enter title")
    .min(1, "Please enter title"),
  dueDate: string()
    .required("Please select the due date")
    .min(1, "Please select the due date"),
  status: string()
    .required("Please select the status")
    .min(1, "Please select the status"),
});
export default function AddEditTask({ isOpen, onClose, id }: AddEditProps) {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ["task", id],
    queryFn: () => {
      return getByIdTask(id);
    },
    enabled: !!id,
  });
  const { control, handleSubmit, reset } = useForm<FormType>({
    defaultValues: {
      titleName: "",
      dueDate: "",
      status: "",
    },
    mode: "onChange",
    resolver: yupResolver(schema),
  });
  const { mutate, isPending: isAddingTaskPending } = useMutation({
    mutationFn: addTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["task"] });
      toast.success("Task added successfully");
      reset({});
      onClose();
    },
    onError: () => {
      toast.error("Something went wrong while adding task");
    },
  });

  const { mutate: updateMutate, isPending: isUpdatingTaskPending } =
    useMutation({
      mutationFn: (data: FormType) => {
        return updateTask(id, data);
      },
      onSuccess: () => {
        toast.success("Update Task Successfully");
        queryClient.invalidateQueries({ queryKey: ["task"] });
        onClose();
        reset({});
      },
      onError: () => {
        toast.error("Something went wrong while editing task");
      },
    });

  const handleCloseModal = () => {
    onClose();
    reset({});
  };

  const onSubmit = (data: FormType) => {
    if (id) {
      updateMutate(data);
    } else {
      mutate(data);
    }
  };
  useEffect(() => {
    reset({
      titleName: data?.titleName,
      dueDate: data?.dueDate,
      status: data?.status,
    });
  }, [id, data]);
  return (
    <div>
      <Modal isOpen={isOpen} onClose={handleCloseModal}>
        <div>
          <h4 className="text-gray-900 font-medium text-lg">{`${
            id ? "Edit" : "Add"
          } Task`}</h4>
          <form
            className="w-full mt-2 space-y-3"
            onSubmit={handleSubmit(onSubmit)}
            id="add-task"
          >
            <div className="space-y-2">
              <p className="font-normal text-lg text-gray-800">Title</p>
              <Controller
                name="titleName"
                control={control}
                render={({
                  field: { value, onChange },
                  fieldState: { error },
                }) => {
                  return (
                    <div className="space-y-1">
                      <input
                        placeholder="Enter title"
                        type="text"
                        value={value}
                        onChange={onChange}
                        className="py-2 px-4 border border-gray-900 text-stone-700 w-full rounded-lg"
                      />
                      {error && (
                        <p className="text-base font-normal text-red-700">
                          {error?.message}
                        </p>
                      )}
                    </div>
                  );
                }}
              />
            </div>
            <div className="space-y-2">
              <p className="font-normal text-lg text-gray-800">Due Date</p>
              <Controller
                name="dueDate"
                control={control}
                render={({
                  field: { value, onChange },
                  fieldState: { error },
                }) => {
                  return (
                    <div className="space-y-1">
                      <input
                        placeholder="Select due date"
                        type="date"
                        value={value}
                        onChange={onChange}
                        className="py-2 px-4 border border-gray-900 text-stone-700 w-full rounded-lg"
                      />
                      {error && (
                        <p className="text-base font-normal text-red-700">
                          {error?.message}
                        </p>
                      )}
                    </div>
                  );
                }}
              />
            </div>
            <div className="space-y-2">
              <p className="font-normal text-lg text-gray-800">Status</p>
              <Controller
                name="status"
                control={control}
                render={({
                  field: { value, onChange },
                  fieldState: { error },
                }) => {
                  return (
                    <div className="space-y-1">
                      <select
                        value={value}
                        onChange={onChange}
                        className="py-2 px-4 border border-gray-900 text-stone-700 w-full rounded-lg"
                      >
                        <option value="" disabled>
                          Select status
                        </option>
                        <option value="pending">Pending</option>
                        <option value="in progress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                      {error && (
                        <p className="text-base font-normal text-red-700">
                          {error?.message}
                        </p>
                      )}
                    </div>
                  );
                }}
              />
            </div>
          </form>
        </div>
        <div className="flex justify-end gap-4 items-center mt-4">
          <button
            type="button"
            onClick={handleCloseModal}
            className="cursor-pointer px-6 py-2  text-gray-900 rounded-lg border border-gray-500"
          >
            Cancel
          </button>
          <button
            disabled={isAddingTaskPending || isUpdatingTaskPending}
            type="submit"
            form="add-task"
            className="px-6 py-2 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Save
          </button>
        </div>
      </Modal>
    </div>
  );
}
