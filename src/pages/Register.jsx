import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/login");
  };

  return (
    <div>
      <h2>Registration Page</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Username" />
        <br />
        <input placeholder="Password" />
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;