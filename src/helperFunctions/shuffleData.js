export default function shuffleData(arr) {
  const newArr = [];
  const changed = new Set();

  while (newArr.length < arr.length) {
    const randomNumber = Math.floor(Math.random() * arr.length);

    if (changed.has(randomNumber)) continue;
    changed.add(randomNumber);

    newArr.push(arr[randomNumber]);
  }

  return newArr;
}
