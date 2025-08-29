import "./style.css";
import { getData } from "./request";
import { updateUi } from "./updataUi";

const form = document.querySelector("form") as HTMLFormElement;
const input = document.querySelector("input") as HTMLInputElement;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchedDev = input.value;
  if (searchedDev.length === 0) {
    return false;
  } else {
    getData("https://api.github.com/users/" + searchedDev)
      .then((data) => updateUi(data))
      .catch((error) => console.log(error));
  }
});
