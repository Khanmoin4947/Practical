function ChildComponent({ name, age }) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

function ParentComponent() {
  const name = "Moin";
  const age = 20;
  return <ChildComponent name={name} age={age} />;
}

export default ParentComponent