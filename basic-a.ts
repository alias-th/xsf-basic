const inputA = [
  { name: "Alex", tel: "0991112222", code: "xsf0001" },
  { name: "Jane", tel: "0812221234", code: "xsf0002" },
  { name: "Alex", tel: "0832214433", code: "xsf0001" },
  { name: "Alex", tel: "0991113122", code: "xsf0003" },
];

type BasicAInput = {
  name: string;
  tel: string;
  code: string;
};
type BasicAOutput = {
  name: string;
  tel: string | string[];
  code: string;
};
function convertFormatA(data: BasicAInput[]): BasicAOutput[] {
  const store = new Map<string, BasicAOutput>();

  for (const newData of data) {
    // Checking existing item
    const oldData = store.get(newData.code);

    // Push new item
    if (!oldData) {
      const val = { name: newData.name, tel: newData.tel, code: newData.code };
      store.set(newData.code, val);
      continue;
    }

    // Checking type
    if (Array.isArray(oldData?.tel)) {
      // Implement value
      const oldTel = oldData.tel;
      oldTel.push(newData.tel);
      const val = { name: oldData.name, tel: oldTel, code: oldData.code };

      // Update store
      store.set(newData.code, val);
      continue;
    } else {
      // Implement value
      const oldTel = oldData.tel;
      const newTel = newData.tel;
      const val = {
        name: oldData.name,
        tel: [oldTel, newTel],
        code: oldData.code,
      };

      // Update store
      store.set(newData.code, val);
      continue;
    }
  }

  return [...store.values()];
}

const resultA = convertFormatA(inputA);
console.log(resultA);
