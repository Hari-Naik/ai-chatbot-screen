import type { JSX } from "react";
import type { FieldError, Path, UseFormRegister } from "react-hook-form";
import type { LoginSchemaType } from "../../lib/schema";

interface InputProps {
  type: "text" | "email" | "password";
  placeholder: string;
  icon?: JSX.Element;
  name: Path<LoginSchemaType>;
  register: UseFormRegister<LoginSchemaType>;
  error?: FieldError;
}

const Input = ({
  type = "text",
  name,
  placeholder,
  icon,
  register,
  error,
}: InputProps) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="pl-3 flex items-center gap-1 border rounded-sm border-white">
        {icon}
        <input
          className="w-[279px] h-[42px] outline-none text-sm text-white px-3 bg-transparent placeholder:text-[#9095a0ff]"
          {...register(name)}
          type={type}
          name={name}
          placeholder={placeholder}
        />
      </div>
      {error && <span className="text-xs text-red-500">{error.message}</span>}
    </div>
  );
};

export default Input;
