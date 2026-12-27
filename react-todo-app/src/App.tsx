import Title from "./components/Title";
import MainCard from "./components/MainCard";
function App() {

  return (
    <div className="flex justify-center items-center font-sans bg-[#f1d4b3] min-h-screen">
      <Title title="Todoapp" />
      <MainCard />
      <footer></footer>
    </div>
  )
}

export default App
