import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-100 mb-4">
          ¡Bienvenido a TODO App!
        </h1>
        <p className="text-gray-400 mb-8">
          Prueba técnica para Desarrollador Fullstack EVOL Services
        </p>
        <button
          className="bg-gray-700 hover:bg-gray-600 text-gray-100 font-semibold px-6 py-3 rounded-lg shadow transition text-lg mx-auto block focus:outline-none focus:ring-2 focus:ring-gray-500"
          onClick={() => navigate("/tasks")}
        >
          Ingresar
        </button>
      </div>
    </div>
  );
};

export default Welcome;
