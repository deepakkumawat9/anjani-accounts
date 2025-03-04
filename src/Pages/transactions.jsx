const Transactions = () => {
    return (
      <div className="bg-white p-4 rounded-xl shadow mt-6">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <ul className="mt-4">
          <li className="flex justify-between border-b p-2">
            <span>Text Line</span> <span className="text-green-500">+$400.00</span>
          </li>
          <li className="flex justify-between border-b p-2">
            <span>Text Line</span> <span className="text-red-500">-$339.00</span>
          </li>
        </ul>
      </div>
    );
  };
  
  export default Transactions;
  