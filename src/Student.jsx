// function Student({ name , age , city }) {
//   return (
//     <div>
//       <h1>{name}</h1>
//       <p>{age}</p>
//       <p>{city}</p>
//     </div>
//   );
// }

// function Student({ name, age, city, email }) {
//   return (
//     <div>
//       <h1>{name}</h1>
//       <p>{age}</p>
//       <p>{city}</p>
//       <p>{email}</p>
//     </div>
//   );
// }


// function Student({ name }) {
//   return <h1>{name}</h1>;
// }

function Student(props){
  return(
    <div>
    <h1>{props.age}</h1>
    <h2>{props.name}</h2>
    </div>
  );
}

export default Student;