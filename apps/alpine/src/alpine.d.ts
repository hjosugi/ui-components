declare module "alpinejs" {
  const Alpine: {
    data<T>(name: string, callback: () => T): void;
    start(): void;
  };
  export default Alpine;
}
