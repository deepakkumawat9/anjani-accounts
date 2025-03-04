const SummaryCard = ({ title, amount }) => {
    return (
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-gray-600">{title}</h3>
        <p className="text-2xl font-semibold">{amount}</p>
      </div>
    );
  };
  
  export default SummaryCard;
  