import Counter from "./components/Counter";

const App = () => {
  return (
    <div>
      <Counter room={"A15"} capacity={29} />
      <Counter room="A16" capacity={25} />
    </div>
  );
};

export default App;
