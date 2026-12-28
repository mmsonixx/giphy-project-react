import { Component } from "react";
import "./App.css";
import { GiftList } from "./components/GifList/GifList";
import { GiftSearch } from "./components/GifSearch/GifSearch";


class App extends Component() {
  state = {};

  async componentDidMount() {
    const API_KEY = "7lZq15M7LIDwn4EQTQBDDVu6aiQjh7Ef";
    try {
      const response = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=dog`  );

      const result = await response.json();

      return result;
    } catch (error) {
      console.log(error.message);
    }
  }
  render() {

    return (
      <div>
        <h1>Пошук гіфок</h1>
        <GiftSearch />
        <GiftList />
      </div>
    );
  }
}

export default App;
