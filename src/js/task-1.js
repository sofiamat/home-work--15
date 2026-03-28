import { users } from "../details/object.js";

// Отримати загальну суму балансу (поле balance) всіх користувачів.

const calculateTotalBalance = (users) =>
  users.reduce((total, user) => {
    return total + user.balance;
  }, 0);
console.log(calculateTotalBalance(users)); // 20916
