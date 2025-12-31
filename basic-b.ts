const inputB = {
  customer: "Xsurface",
  contact: [{ name: "Max" }, { name: "Mike" }, { name: "Adam" }],
  address: "Sukhumvit 62",
};

type BasicBInput = {
  customer: string;
  contact: { name: string }[];
  address: string;
};
type BasicBOutput = {
  name: string;
  customer: string;
  address: string;
};

function convertFormatB(input: BasicBInput): BasicBOutput[] {
  const result: BasicBOutput[] = [];

  for (const contact of input.contact) {
    result.push({
      customer: input.customer,
      name: contact.name,
      address: input.address,
    });
  }

  return result;
}

const resultB = convertFormatB(inputB);
console.log(resultB);
