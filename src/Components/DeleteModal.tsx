import { MdDelete } from "react-icons/md";
import Modal from "./Modal";
interface DeleteModalProps {
  onClose: () => void;
  name: string;
  isDeleteOpenModal: boolean;
  isPending: boolean;
  handleDeleteTask: () => void;
}
export default function DeleteModal({
  onClose,
  name,
  isDeleteOpenModal,
  isPending,
  handleDeleteTask,
}: DeleteModalProps) {
  return (
    <Modal isOpen={isDeleteOpenModal} onClose={onClose}>
      <div className="flex items-center gap-2">
        <MdDelete size={30} className="text-red-500" />
        <p className="text-red-600 text-base font-medium">
          {`Are you sure want to delete ${name}?`}
        </p>
      </div>

      <div className="flex justify-end gap-4 items-center mt-4">
        <button
          onClick={onClose}
          type="button"
          className="cursor-pointer px-6 py-2  text-gray-900 rounded-lg border border-gray-500"
        >
          Cancel
        </button>
        <button
          onClick={handleDeleteTask}
          disabled={isPending}
          type="button"
          className="px-6 py-2 cursor-pointer bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
}
