import Header from "./header";
import Main from "./main";
import data from "./data.json";

export default function App() {
  return (
    <>
      <Header />
      <Main data={data} />
    </>
  );
}
