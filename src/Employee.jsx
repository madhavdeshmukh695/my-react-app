import './Employee.css';

function EmployeeParent() {

    const employees = [
        { name: "Avinash", age: 26, role: "Sap Consultant" },
        { name: "Vinayak", age: 25, role: "Java Developer" },
        { name: "Mahi", age: 58, role: "Cricket player" }]
        
  return (
    <div className="container">
      <h1>Employee List</h1>

      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          <Employee
            name="Madhav"
            age={26}
            role="Java Developer"
          />

          <Employee
            name="Rahul"
            age={28}
            role="React Developer"
          />

          <Employee
            name="Priya"
            age={25}
            role="QA Engineer"
          />

          {
            employees.map(emp => (
                <Employee
                  name = { emp.name }
                  age =  { emp.age }
                  role = { emp.role }
                  />
            ))}
        </tbody>
      </table>
    </div>
  );
}

function Employee(props) {
  return (
    <tr>
      <td>{props.name}</td>
      <td>{props.age}</td>
      <td>{props.role}</td>
    </tr>
  );
}

export default EmployeeParent;