import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { toast } from "react-toastify";
import { FaEnvelope } from "react-icons/fa";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.info("Password reset link sent to your email (mock).");
      setEmail("");
    } else {
      toast.error("Please enter your email");
    }
  };

  return (
    <div>
      <h2 className="text-center text-3xl font-bold text-gray-900">Reset password</h2>
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="relative">
          <FaEnvelope className="absolute top-3 left-3 text-gray-400" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
            required
          />
        </div>
        <Button type="submit" className="w-full" variant="primary">
          Send reset link
        </Button>
        <p className="text-center text-sm">
          Remember your password? <Link to="/login" className="text-green-600 hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword; 