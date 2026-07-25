import z from "zod";

export const shecmaObject = z
  .object({
    userName: z
      .string()
      .min(3, "Name must contain at least 3 characters.")
      .max(20, "Name can contain a maximum of 20 characters."),
    userEmail: z
      .string()
      .min(1, "Email is required.")
      .email("Please enter a valid email address."),
    userAge: z.coerce
      .number({
        invalid_type_error: "Age must be a number.",
      })
      .min(18, "Age must be at least 18 years.")
      .max(100, "Age cannot be more than 100 years."),
    userGender: z
      .string()
      .min(1, "Please select your gender.")
      .refine((value) => ["male", "female", "other"].includes(value), {
        message: "Please select a valid gender.",
      }),
    userPic: z
      .any()
      .refine((file) => file?.length === 1, {
        message: "Please upload a profile picture.",
      })
      .refine((file) => {
        if (!file?.length) return false;

        const allowedTypes = [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/webp",
        ];

        return allowedTypes.includes(file[0].type);
      }, "Only JPG, JPEG, PNG and WEBP images are allowed.")
      .refine((file) => {
        if (!file?.length) return false;

        return file[0].size <= 2 * 1024 * 1024;
      }, "Image size must be less than 2 MB."),

    userPassword: z
      .string()
      .min(8, "Password must contain at least 8 characters.")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter.")
      .regex(/[0-9]/, "Password must contain at least one number.")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character.",
      ),
    userConfirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.userPassword === data.userConfirmPassword, {
    message: "Passwords do not match.",
    path: ["userConfirmPassword"],
  });
