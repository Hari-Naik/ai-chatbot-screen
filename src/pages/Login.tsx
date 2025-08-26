import LoginForm from "../components/login-form";

const Login = () => {
  return (
    <div className="h-screen bg-[#323842ff]">
      {/* logo */}
      <div className="w-[222px] h-[49px] p-8">
        <img src="logo.png" alt="website logo" />
      </div>
      {/* login form */}
      <LoginForm />
    </div>
  );
};

export default Login;
