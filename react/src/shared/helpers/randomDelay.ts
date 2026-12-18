export const randomDelay = () => {
  const min = 300;
  const max = 2000;
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;

  return new Promise((resolve) => setTimeout(resolve, ms));
};
