import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import {
  createCategoryDashboardAction,
  updateCategoryDashboardAction,
} from "../../../store/actions";
import InputField from "../../shared/InputField";

const AddCategoryForm = ({ setOpen, open, category, update = false }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
  });

  const addNewCategoryHandler = (data) => {
    if (!update) {
      //dispatch createCategoryDashboardAction
      dispatch(createCategoryDashboardAction(data, setOpen, reset, toast));
    } else {
      //dispatch updateCategoryDashboardAction
      dispatch(
        updateCategoryDashboardAction(data, setOpen, category.id, reset, toast)
      );
    }
  };
  useEffect(() => {
    if (update && category) {
      setValue("categoryName", category?.categoryName);
    }
  }, [update, category, setValue]);

  return (
    <div className="py-2">
      <form
        className="space-y-5"
        onSubmit={handleSubmit(addNewCategoryHandler)}
      >
        <div className="flex md:flex-row flex-col gap-4 w-full">
          <InputField
            label="Category name"
            required
            id="categoryName"
            type="text"
            message="This field is required*"
            placeholder="e.g. Women, Skincare, Footwear"
            register={register}
            errors={errors}
          />
        </div>

        <div className="flex w-full items-center justify-end gap-2 border-t border-line pt-4">
          <button
            disabled={open}
            onClick={() => setOpen(false)}
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            disabled={open}
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-ink px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-terra disabled:opacity-50"
          >
            {open ? "Saving..." : update ? "Update" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCategoryForm;