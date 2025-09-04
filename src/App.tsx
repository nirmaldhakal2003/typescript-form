import "./App.css";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Todo } from "./Zustand/Todo";


const LoginFormSchema = z
  .object({
    email: z
      .string()
      .min(2, { message: "Must be at least 2 chars long" })
      .email(),
    password: z.string().min(8).max(15),
    confirmPassword: z.string().min(8).max(15), 
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], 
  });


type LoginFormType = z.infer<typeof LoginFormSchema>;

function App() {
  const form = useForm<LoginFormType>({
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "", 
    },
    resolver: zodResolver(LoginFormSchema),
  });

  const loginHandler: SubmitHandler<LoginFormType> = (values) => {
    console.log("form submitted...", values);
   
  };

  console.log("errors", form.formState.errors);

  return (
    <>
    <div className="h-100 w-110 bg-gray-400 rounded-3xl shadow-2xl shadow-black p-10 ml-150">
    <div>
      <form onSubmit={form.handleSubmit(loginHandler)}>
        {}
        <div>
          <label>Email:</label>
          <input className="border-r-indigo-300 bg-white rounded-3xl ml-3"
            {...form.register("email", { required: true })}
          />
          {form.formState.errors.email && (
            <p style={{ color: "red" }}>
              {form.formState.errors.email.message || "some error"}
            </p>
          )}
        </div>

     
        <div>
          <label>Password :</label>
          <input className="border-r-indigo-300 bg-white rounded-3xl ml-3"
            type="password"
            {...form.register("password", { minLength: 8 })}
          />
          {form.formState.errors.password && (
            <p style={{ color: "red" }}>
              {form.formState.errors.password.message || "password error"}
            </p>
          )}
        </div>

      
        <div>
          <label>Confirm Password:</label>
          <input className="border-r-indigo-300 bg-white rounded-3xl ml-3"
            type="password"
            {...form.register("confirmPassword", { minLength: 8 })}
          />
          {form.formState.errors.confirmPassword && (
            <p style={{ color: "red" }}>
              {form.formState.errors.confirmPassword.message || "confirm password error"}
            </p>
          )}
        </div>

        <button className="text-red-800 font-bold" type="submit">Submit</button>
      </form>
    </div>
   
    </div>
    <div className="ml-150 h-auto w-100 bg-yellow-300 flex justify-center shadow-2xl shadow-black rounded-2xl mt-10 ">
      <Todo/>
    </div>
    </>
  );
}

export default App;
