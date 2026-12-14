import React from "react";
import { FaExclamationTriangle, FaTimes } from "react-icons/fa";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

export const DeleteModal = ({
  open,
  setOpen,
  title,
  onDeleteHandler,
  loader,
}) => {
  return (
    <Dialog open={open} onClose={setOpen} className="relative z-50">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300 data-closed:opacity-0"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center">
          <DialogPanel
            transition
            className="relative w-full transform overflow-hidden rounded-2xl bg-white p-5 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 sm:my-8 sm:max-w-md sm:p-6"
          >
            <div className="absolute right-0 top-0 pr-4 pt-4">
              <button
                disabled={loader}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md bg-white text-muted transition-colors hover:text-ink"
                aria-label="Close"
              >
                <FaTimes className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#fbe6e4]">
                <FaExclamationTriangle className="text-red-600" />
              </div>
              <div className="min-w-0 pt-0.5">
                <DialogTitle
                  as="h3"
                  className="font-display text-[19px] leading-tight text-ink"
                >
                  {title || "Delete this item?"}
                </DialogTitle>
                <p className="mt-1.5 text-[12.5px] leading-6 text-muted">
                  Yeh action wapas nahi ho sakta. Confirm karne par record
                  permanently delete ho jayega.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                disabled={loader}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                disabled={loader}
                type="button"
                onClick={onDeleteHandler}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-red-600 px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-red-700 disabled:opacity-50"
              >
                {loader ? "Deleting..." : "Delete"}
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default DeleteModal;
