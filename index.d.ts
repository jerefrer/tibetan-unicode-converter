declare class TibetanUnicodeConverter {
  conversion: string;
  line: string;
  
  constructor(conversion: string);
  convert(): string;
  convertChar(char: string): string;
}

export default TibetanUnicodeConverter;
export { TibetanUnicodeConverter };