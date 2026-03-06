import { useLocation, Link } from "react-router-dom";

function Success() {
  const location = useLocation();
  const { user } = location.state || {};

  if (!user) return <p className="text-center mt-10 text-red-500">Oops! No user info found 😅</p>;

  return (
    <div className="max-w-2xl mx-auto bg-yellow-100 shadow-lg rounded-md p-6 sm:p-8 mt-8">
      <h1 className="text-3xl font-bold mb-6 text-center text-purple-600">
        🎉 You Did It! 🎉
      </h1>

      <p className="text-gray-700 mb-6 text-center">
        Just kidding! This is Fasika’s first fullstack website 😎.  
        But hey, you registered successfully! Keep up the fun, friendoch 💖
        but your data is safe with us! We won't share it with anyone... except maybe the internet 🤫
        love you! 😘
      </p>

      <div className="space-y-2 border-t border-gray-300 pt-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>University:</strong> {user.university}</p>
        <p><strong>Department:</strong> {user.department}</p>
        <p><strong>Skills:</strong> {user.skills}</p>
        <p><strong>GitHub:</strong> {user.github}</p>
        <p><strong>Portfolio:</strong> {user.portfolio}</p>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/"
          className="text-blue-600 hover:underline font-medium"
        >
          Register Another Joke 😜
        </Link>
      </div>
    </div>
  );
}

export default Success;