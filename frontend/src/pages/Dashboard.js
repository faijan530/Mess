import { useState } from "react";
import AddMessForm from "../components/AddMessForm";
import MessList from "../components/MessList";
import api from "../axiosConfig";


function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const handleMessAdded = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="py-10 max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <AddMessForm onMessAdded={handleMessAdded} />
      <MessList refresh={refresh} />
    </div>
  );
}

export default Dashboard;
