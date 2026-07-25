import {
  Button,
  Description,
  Field,
  Input,
  Label,
  Select,
} from "@headlessui/react";
import React, { useState } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shecmaObject } from "../validators/formValidator";

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(shecmaObject),
  });

  const [hiddenErrors, setHiddenErrors] = useState([]);

  const handleFormSubmit = (data) => {
    console.log(data);
    reset();
  };

  const handleFormError = () => {
    setHiddenErrors([]);
  };

  return (
    <>
      <div className="my-10 bg-white p-10 rounded-2xl">
        <h4 className="text-2xl font-bold pb-5 text-gray-700">
          Form with React-hook-form and zod
        </h4>
        <div>
          {Object.entries(errors)
            .filter(([field]) => !hiddenErrors.includes(field))
            .map(([field, error]) => (
              <div
                key={field}
                className="mb-3 flex items-center justify-between rounded-lg border border-red-300 bg-red-50 py-2 px-5"
              >
                <div>
                  <p className="text-sm text-red-600">{error.message}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setHiddenErrors((prev) => [...prev, field])}
                  className="rounded p-1 text-red-600 hover:bg-red-100"
                >
                  ❌
                </button>
              </div>
            ))}
        </div>
        <form onSubmit={handleSubmit(handleFormSubmit, handleFormError)}>
          <div className="grid grid-cols-4 gap-5">
            {/* name */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">Name</Label>
                <Input
                  placeholder="Enter the name"
                  {...register("userName")}
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700 ",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userName
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>
            {/* email */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">Email</Label>
                <Input
                  placeholder="Enter the email"
                  {...register("userEmail")}
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userEmail
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>

            {/* age */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">Age</Label>
                <Input
                  placeholder="Enter the age"
                  {...register("userAge")}
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userAge
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>

            {/* gender */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black mb-4">
                  Gender
                </Label>
                <div className="relative">
                  <Select
                    {...register("userGender")}
                    className={clsx(
                      "mt-1 block w-full appearance-none rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700",
                      "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                      // Make the text of each option black on Windows
                      "*:text-black",
                      errors.userGender
                        ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                        : "border border-gray-300 bg-black/10 focus:border-gray-700",
                    )}
                  >
                    <option value="0">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </Select>
                  <ChevronDown
                    className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-black/60"
                    aria-hidden="true"
                  />
                </div>
              </Field>
            </div>

            {/* profile pic */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">
                  Profile pic
                </Label>
                <Input
                  type="file"
                  {...register("userPic")}
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userPic
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>

            {/* password */}
            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">
                  Password
                </Label>
                <Input
                  placeholder="Enter a password"
                  type="password"
                  {...register("userPassword")}
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5 text-gray-700",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userPassword
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>

            <div className="w-full max-w-md mb-4 col-span-2">
              <Field>
                <Label className="text-lg font-medium text-black">
                  Confirm Password
                </Label>
                <Input
                  placeholder="Enter a password"
                  {...register("userConfirmPassword")}
                  type="password"
                  className={clsx(
                    "mt-1 block w-full rounded-lg border-none bg-black/10 px-3 py-1.5  text-gray-700",
                    "focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/30",
                    errors.userConfirmPassword
                      ? "border-2 border-red-500 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-300"
                      : "border border-gray-300 bg-black/10 focus:border-gray-700",
                  )}
                />
              </Field>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <Button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
            >
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Form;
