export default function Modal({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4'>
      <div className='w-full max-w-sm rounded-md border border-(--secondaryColor) bg-white p-6 text-center shadow-xl'>
        <p className='mb-6 text-base text-gray-600'>
          This debtor still has a remaining balance. Proceed will settle it.
        </p>

        <div className='flex gap-3'>
          <button
            type='button'
            onClick={onCancel}
            className='flex-1 rounded-sm border border-(--primaryColor) bg-white px-3 py-2 font-semibold text-(--primaryColor) transition-colors duration-200 hover:bg-gray-100'
          >
            Cancel
          </button>

          <button
            type='button'
            onClick={onConfirm}
            className='flex-1 rounded-sm bg-(--quarternaryColor) px-3 py-2 font-semibold text-white shadow-md transition-colors duration-200 hover:bg-(--secondaryColor)'
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
}