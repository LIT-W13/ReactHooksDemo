import React, {  useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';

function Home() {

    const [count, setCount] = useState(0);

    const [person, setPerson] = useState({
        firstName: '',
        lastName: '',
        age: ''
    });

  

   

    const onButtonClick = () => {
        setCount(count + 1);
    }

    const onTextChange = e => {
        const copy = {...person};
        copy[e.target.name] = e.target.value
        setPerson(copy);
    }
    const onFooClick = () => {
        console.log(person);
    }



    const {firstName, lastName, age} = person;
    return <>
        <div className="app-container">
            <div className="d-flex flex-column justify-content-center align-items-center">
                <h1>Welcome to React</h1>
                <button onClick={onButtonClick} className="btn btn-primary mb-3">Click me</button>
                <h2>{count}</h2>
            </div>
        </div>

        <div style={{marginTop: -400}}>
            <div className="row">
                <div className='col-md-6 offset-md-3 card bg-light p-4'>
                    <h2>Add a New Person</h2>
                    <input type="text" className='form-control' value={firstName} onChange={onTextChange} name='firstName' placeholder="First Name" />
                    <br />
                    <input type="text" className='form-control' value={lastName} onChange={onTextChange} name='lastName' placeholder="Last Name" />
                    <br />
                    <input type="text" className='form-control' value={age} onChange={onTextChange} name='age' placeholder="Age" />
                    <br />
                    <button onClick={onFooClick} className='btn btn-primary'>Foo</button>
                </div>
            </div>
        </div>
    </>
}


export default Home;