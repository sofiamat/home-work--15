import { users } from "../details/object.js";

// Масив імен (поле name) людей, відсортованих в залежності від кількості їх друзів (поле friends)

const getNamesSortedByFriendsCount = (users) => {
  const sortedNames = [...users]
    .sort((a, b) => a.friends.length - b.friends.length)
    .map((user) => user.name);

  return sortedNames;
};

console.log(getNamesSortedByFriendsCount(users));
// [ 'Moore Hensley', 'Sharlene Bush', 'Elma Head', 'Carey Barr', 'Blackburn Dotson', 'Sheree Anthony', 'Ross Vazquez' ]
