export function regExpParams(value: string) {
  const regExp = /\D/g;
  const result = regExp.test(value);

  return result;
}
