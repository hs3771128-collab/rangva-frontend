import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { addNewDashboardSeller } from "../../../store/actions";
import InputField from "../../shared/InputField";
import Spinners from "../../shared/Spinners";

const AddSellerForm = ({ setOpen }) => {
  const dispatch = useDispatch();
  const [loader, setLoader] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
  });

  const addSellerHandler = (data) => {
    const sendData = {
      ...data,
      role: ["seller"],
    };

    dispatch(addNewDashboardSeller(sendData, toast, reset, setOpen, setLoader));
  };

  return (
    <div className="py-2">
      <form className="space-y-5" onSubmit={handleSubmit(addSellerHandler)}>
        <div className="flex flex-col gap-4 w-full">
          <InputField
            label="Username"
            required
            id="username"
            type="text"
            message="*Username is required"
            placeholder="Enter the seller username"
            register={register}
            errors={errors}
          />
          <InputField
            label="Email"
            required
            id="email"
            type="email"
            message="*Email is required"
            placeholder="seller@example.com"
            register={register}
            errors={errors}
          />
          <InputField
            label="Password"
            required
            id="password"
            type="password"
            message="*Password is required"
            placeholder="Strong temporary password"
            register={register}
            errors={errors}
          />
        </div>

        <div className="flex w-full items-center justify-end gap-2 border-t border-line pt-4">
          <button
            disabled={loader}
            onClick={() => setOpen(false)}
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-line bg-white px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            disabled={loader}
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-terra disabled:opacity-50"
          >
            {loader ? (
              <>
                <Spinners /> Saving...
              </>
            ) : (
              "Add seller"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSellerForm;