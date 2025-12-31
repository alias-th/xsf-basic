const inputC = [
  { name: "A", age: "30" },
  { name: "B", age: "9" },
  { name: "C", age: "20" },
  { name: "D", age: "18" },
  { name: "E", age: "11" },
  { name: "F", age: "60" },
  { name: "G", age: "27" },
  { name: "H", age: "90" },
  { name: "I", age: "21" },
  { name: "J", age: "12" },
];

type BasicCInput = {
  name: string;
  age: string;
};
type BasicCOutput = string[];

function convertFormatC(input: BasicCInput[]): BasicCOutput {
  const converted = input
    .map((item) => {
      return {
        ...item,
        age: parseInt(item.age),
      };
    })
    .sort((a, b) => {
      return a.age - b.age;
    })
    .filter((item) => {
      return item.age < 60 && !["E", "C"].includes(item.name);
    })
    .map((item) => item.name);

  return converted;
}

const resultC = convertFormatC(inputC);
console.log(resultC);
