# Tibetan ANSI to Unicode Converter

A JavaScript library to convert ANSI encoded Tibetan text to Unicode format.

## Installation

```bash
npm install tibetan-ansi-to-unicode
```

## Usage

### ES Modules
```javascript
import TibetanUnicodeConverter from 'tibetan-ansi-to-unicode';

const converter = new TibetanUnicodeConverter("your-ansi-text");
const unicodeText = converter.convert();
```

### CommonJS
```javascript
const TibetanUnicodeConverter = require('tibetan-ansi-to-unicode');

const converter = new TibetanUnicodeConverter("your-ansi-text");
const unicodeText = converter.convert();
```

### Browser (UMD)
```html
<script src="dist/tibetan-unicode-converter.umd.js"></script>
<script>
  const converter = new TibetanUnicodeConverter("your-ansi-text");
  const unicodeText = converter.convert();
</script>
```

## API

### `new TibetanUnicodeConverter(conversion: string)`
Creates a new converter instance with the ANSI text to convert.

### `convert(): string`
Converts the ANSI text to Unicode and returns the result.

### `convertChar(char: string): string`
Converts a single character from ANSI to Unicode.

## Build

```bash
npm run build
```

This will create UMD and CommonJS builds in the appropriate locations.

## License

MIT