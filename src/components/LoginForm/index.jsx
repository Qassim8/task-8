import { useRef, useState } from "react";

const LoginForm = () => {
  const [password, setPassword] = useState("");
  const emailRef = useRef();
  const passwordRef = useRef();
  const onSubmitHandler = (e) => {
    e.preventDefault()
    const data = {
      userEmail: emailRef.current.value,
      userPassword: passwordRef.current.value,
    };
    console.log(data);
  };
  return (
    <form
      onSubmit={onSubmitHandler}
      className="bg-gray-200 p-6 rounded-lg flex flex-col gap-3"
    >
      <h1 className="font-bold text-center">Welcome, Login here!</h1>
      <div>
        <label htmlFor="">Email:</label>
        <input ref={emailRef} className="input text-white" type="email" />
      </div>
      <div>
        <label htmlFor="">Password:</label>
        <input ref={passwordRef} className="input text-white" type="password" />
      </div>
      <button type="submit" className="btn bg-black">
        Login
      </button>
    </form>
  );
};

export default LoginForm;

// Colect data
// Validation
// send request
// notify user
