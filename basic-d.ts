type BasicDInput = {
  name: string;
  age: string;
};

const inputD = [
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

function logWithStyles(input: BasicDInput[]) {
  input.forEach((item) => {
    console.log(
      `• This is \x1b[4m${item.name}\x1b[0m, \x1b[37;40mIt correctly outputs from question C.\x1b[0m`
    );
  });
}

logWithStyles(inputD);
