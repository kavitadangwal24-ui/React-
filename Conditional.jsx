const Condition = ({ count }) => {
  return (
    <div>
      {count > 20 && <h3>Maximum Limit Reached</h3>}
    </div>
  );
};

export default Condition;