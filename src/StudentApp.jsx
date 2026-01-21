import React, { Component } from 'react'
import './studentApp.css'

export default class StudentApp extends Component {
  constructor(){
        super();//calls the constructor method of parent class(Component)
        this.state = {
            showGrades:false,
            student:{
                name:"Jahnavi",
                id:"2500090105",
                Department:"CS&IT",
                Cgpa:"9.0",
                courses:["Data structures & Algorithms","FEDF&UI"]
            }
          }
        }
        toggleGrades = () =>{
          this.setState({showGrades:!this.state.showGrades});
        }
  render(){
    const{student,showGrades}= this.state;
    return (
      
      
      <div className='card'>
        <h2>Name : {student.name}</h2>
        <h3><strong>ID: </strong>{student.id}</h3>
        <p><strong>Department </strong>{student.Department}</p>
        {
          showGrades && (
            <div className="details">
              <p><strong>Current GPA: </strong>{student.Cgpa}</p>
              <p><strong>Enrolled Courses:</strong></p>
              <ul>
                {student.courses.map((course,index) =>(
                  <li key={index}>{course}</li>
                ))}
              </ul>
              </div>
          )
        }
      
    
  
  <button className="btn"onClick={this.toggleGrades}>
  {showGrades?"Hide Academic Details":"Show Academic Details"}
</button>
</div>
      );
    }
}

