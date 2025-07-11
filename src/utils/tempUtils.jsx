export const convertTemp = (temp, isCelsius) => {
    return isCelsius ? temp : (temp * 9 / 5 + 32);
  };
  