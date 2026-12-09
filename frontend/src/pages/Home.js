import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import MessList from "../components/MessList";
import AddMessForm from "../components/AddMessForm";
import api from "../axiosConfig";


const Home = ({ refresh, handleMessAdded }) => {
  const { user } = useContext(AuthContext);

  return (
    <div className="py-10 max-w-6xl mx-auto px-4">
      
      {/* Add Mess only if logged in */}
      {user && (
        <div className="mb-8">
          <AddMessForm onMessAdded={handleMessAdded} />
        </div>
      )}

      {/* Mess list public */}
      <MessList refresh={refresh} />
    </div>
  );
};

export default Home;
