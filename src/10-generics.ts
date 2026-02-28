// Generic functions
function returnArg<T>(arg: T): T {
  return arg;
}

console.log(returnArg("Hello!"));
console.log(returnArg(20));

// Generic interfaces
interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

let priceDetails: KeyValuePair<string, number> = {
  key: "Pen",
  value: 5,
};

// Generic classes
class DataStrorage<T> {
  private data: T[] = [];

  public addItem(item: T): void {
    this.data.push(item);
  }

  public removeItem(item: T): void {
    this.data = this.data.filter((i) => i !== item);
  }

  public getItems(): T[] {
    return [...this.data];
  }
}

let textStorage = new DataStrorage<string>();
textStorage.addItem("a");
textStorage.addItem("b");
textStorage.addItem("c");
console.log(textStorage.getItems());
