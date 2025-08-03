import axios from "axios";

const url = "https://icherniakov.ru/yt-course/account/test_accounts";
const accounts = axios.get(url).then((res) => res.data);

axios.get(url).then((res) => console.log(res.data));

async function getAccounts(response) {
  const accounts = await response;
  console.log(accounts);
}

getAccounts(accounts);
