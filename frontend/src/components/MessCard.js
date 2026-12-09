function MessCard({ mess }) {
  return (
   <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border hover:-translate-y-1">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {mess.name}
          </h3>
          <p className="text-gray-500 mt-1 flex items-center gap-1">
            📍 {mess.location}
          </p>
        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
          ₹ {mess.price}
        </span>
      </div>
    </div>
  );
}

export default MessCard;
