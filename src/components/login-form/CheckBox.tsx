const CheckBox = () => {
  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="remember"
          className="w-4 h-4 border-gray-300 rounded focus:ring-[#ebfdff] focus:ring-1 accent-[#ebfdff] cursor-pointer"
        />
        <label htmlFor="remember" className="text-sm text-white cursor-pointer">
          Remember me
        </label>
      </div>
      <p className="text-sm text-[#9095a0ff]">Forgot password?</p>
    </div>
  );
};

export default CheckBox;
