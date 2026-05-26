import { useState } from "react";

const people = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    age: 28
  },
  {
    id: 2,
    firstName: "Sarah",
    lastName: "Johnson",
    age: 34
  },
  {
    id: 3,
    firstName: "Michael",
    lastName: "Smith",
    age: 22
  },
  {
    id: 4,
    firstName: "Emily",
    lastName: "Davis",
    age: 41
  },
  {
    id: 5,
    firstName: "Daniel",
    lastName: "Brown",
    age: 30
  },
  {
    id: 6,
    firstName: "Olivia",
    lastName: "Wilson",
    age: 27
  },
  {
    id: 7,
    firstName: "James",
    lastName: "Taylor",
    age: 45
  },
  {
    id: 8,
    firstName: "Sophia",
    lastName: "Martinez",
    age: 19
  },
  {
    id: 9,
    firstName: "William",
    lastName: "Anderson",
    age: 38
  },
  {
    id: 10,
    firstName: "Ava",
    lastName: "Thomas",
    age: 25
  }
];

const SimplePage = () => {

    const [selectedPerson, setSelectedPerson] = useState();

    const onSelectChange = e => {
        setSelectedPerson(e.target.value);
    }
    return (
        <div style={{ marginTop: 100 }}>
            <button className="btn btn-dark" onClick={() => setSelectedPerson(7)}>Click me</button>
            <h1>Selected Person { selectedPerson}</h1>
            <select value={selectedPerson} onChange={onSelectChange} className="form-control">
               {people.map(p => <option value={p.id} key={p.id}>{p.firstName} {p.lastName}</option>)}
            </select>
        </div>
    )

}

export default SimplePage;