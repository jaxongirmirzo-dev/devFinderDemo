import { User } from "./interface";
const name = document.getElementById("name")!;
const userName = document.getElementById("user-name")!;
const createdAt = document.getElementById("created-at")!;
const bio = document.querySelector(".bio")!;
const repos = document.querySelector("#repos")!;
const following = document.querySelector("#following")!;
const followers = document.querySelector("#followers")!;
const location = document.querySelector("#location")!;
const link = document.querySelector("#link")!;

export const updateUi = (user: User) => {
  location.textContent = user.location;
  followers.textContent = user.followers.toString();
  following.textContent = user.toString();
  repos.textContent = user.repos.toString();
  bio.textContent = user.bio;
  name.textContent = user.name;
  userName.textContent = user.login;
  createdAt.textContent = user.crated_at;
};
