// import "./App.css"

const StudentCard = (props) => {
  return (
    <div className="card">
      <h2>Name: {props.name}</h2>
      <p>Course: {props.course}</p>
      <p>Roll Number: {props.rollno}</p>
    </div>
  );
};

export default StudentCard;























