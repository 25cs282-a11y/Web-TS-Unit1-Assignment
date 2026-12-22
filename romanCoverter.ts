interface Converter {
  input: number;
  convert(): string;
  isValid(): boolean;
}

class RomanConverter implements Converter {
  public input: number;

  private readonly values: readonly number[] = [
    1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1,
  ];

  private readonly symbols: readonly string[] = [
    "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I",
  ];

  constructor(input: number) {
    this.input = input;
  }

  public isValid(): boolean {
    return Number.isInteger(this.input) && this.input >= 1 && this.input <= 3999;
  }

  public convert(): string {
    if (!this.isValid()) {
      return "Invalid input";
    }

    let remaining: number = this.input;
    let result: string = "";

    for (let i: number = 0; i < this.values.length; i++) {
      while (remaining >= this.values[i]) {
        result += this.symbols[i];
        remaining -= this.values[i];
      }
    }

    return result;
  }
}

const testValues: readonly number[] = [3749, 58, 1994, 4000];

for (const val of testValues) {
  const converter: RomanConverter = new RomanConverter(val);
  console.log(converter.convert());
}