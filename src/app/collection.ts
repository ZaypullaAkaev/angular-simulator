export class Collection<T> {
  private items: T[] = [];

  constructor(elem: T[] = []) {
    this.items = elem;
  }

  getAllElem(): T[] {
    return this.items;
  }

  getAnElem(i: number): T | undefined {
    return this.items[i];
  }

  clearCollection(): void {
    this.items = [];
  }

  deleteAnElem(i: number): void {
    this.items.splice(i, 1);
  }

  replaceAnElem(i: number, newElem: T): void {
    this.items[i] = newElem;
  }
}

const clashRoyaleUnits = new Collection<string>([
  'бандитка',
  'ведьма',
  'берсеркша',
  'принцесса',
  'императрица',
]);

const unitDamage = new Collection<number>([621, 216, 163, 269, 488]);

console.log(clashRoyaleUnits.getAllElem());
console.log(clashRoyaleUnits.getAnElem(1));

console.log(unitDamage.getAllElem());
console.log(unitDamage.getAnElem(2));
