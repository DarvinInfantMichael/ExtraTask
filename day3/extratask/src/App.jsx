import Debouncing from "./pages/Debouncing";
import InfiniteProducts from "./pages/InfiniteProducts";
import MultiStepForm from "./pages/MultiStepForm";

const App = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  console.log("API_URL:", API_URL);

  return (
    <>
    <Debouncing API_URL={API_URL} />
    <InfiniteProducts/>
    <MultiStepForm/>
    </>
  );
};

export default App;