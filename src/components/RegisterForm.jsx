import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    university: "",
    department: "",
    skills: "",
    github: "",
    portfolio: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send form data to backend
      const response = await axios.post(
        "http://localhost:5000/api/applications",
        form
      );

      const { status, message } = response.data;

      if (status === "exists") {
        // Email already registered → navigate to login
        alert(message); // "Email already registered"
        navigate("/login");
      } else if (status === "success") {
        // New registration → navigate to success
        navigate("/success", { state: { user: form } });
      }

      // Reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        university: "",
        department: "",
        skills: "",
        github: "",
        portfolio: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error.response?.data || error);
      alert("Something went wrong! Please try again.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6 sm:p-8 mt-8">
      <h1 className="text-3xl font-bold text-center mb-6">Register</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="Your full name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="Email address"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="Phone number"
            required
          />
        </div>

        {/* University */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">University</label>
          <input
            name="university"
            value={form.university}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="University"
            required
          />
        </div>

        {/* Department */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Department</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            required
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="IT">IT</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Civil Engineering">Civil Engineering</option>
              
          </select>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Skills</label>
          <select
            name="skills"
            value={form.skills}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option value="">Select Skills</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Fullstack">Fullstack</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Networking">Networking</option>
            <option value="Database">Database</option>
          </select>
        </div>

        {/* GitHub */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">GitHub</label>
          <input
            name="github"
            value={form.github}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="GitHub URL"
          />
        </div>

        {/* Portfolio */}
        <div>
          <label className="block mb-1 font-medium text-gray-700">Portfolio</label>
          <input
            name="portfolio"
            value={form.portfolio}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            placeholder="Portfolio URL"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded font-medium"
        >
          Submit
        </button>
      </form>

      <p className="text-center mt-4 text-gray-600">
        Already have an account?{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          Login
        </a>
      </p>
    </div>
  );
}

export default RegisterForm;