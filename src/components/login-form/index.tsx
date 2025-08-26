import Heading from "./Heading";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginSchemaType } from "../../lib/schema";
import Input from "./Input";
import CheckBox from "./CheckBox";
import { LockKeyhole, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const onSubmit: SubmitHandler<LoginSchemaType> = formData => {
    const { username, password } = formData;

    if (username !== "user123") {
      toast.error("Invalid username.");
    } else if (password !== "pass123") {
      toast.error("Invalid password.");
    } else {
      toast.success("Login successfull.");
      sessionStorage.setItem("isAuthenticated", "true");
      navigate("/");
    }
  };
  return (
    <div className="w-[90%] max-w-[626px] h-fit bg-[#171A1FFF] pt-5 pb-20 mx-auto mt-10 flex flex-col items-center gap-10 rounded-[8px]">
      <Heading />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-5 flex flex-col gap-6">
        <Input
          type="text"
          name="username"
          placeholder="Username"
          icon={<Mail size={15} color="#9095a0ff" />}
          register={register}
          error={errors.username}
        />
        <Input
          type="password"
          name="password"
          placeholder="Password"
          icon={<LockKeyhole size={15} color="#9095a0ff" />}
          register={register}
          error={errors.password}
        />
        <CheckBox />

        <button
          type="submit"
          className="w-full h-[44px] text-sm text-white bg-[#4069e5ff] rounded-sm cursor-pointer hover:bg-[#2655e1ff] disabled:opacity-[0.4] disabled:cursor-not-allowed hover:active:bg-[#1941b8ff] transition duration-200 mt-5">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
