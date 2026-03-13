# Color Object Provider

A VS Code extension that provides color highlighting and editing support for JavaScript/TypeScript color objects.

## Features

- **Color Detection**: Automatically detects color objects in the format `{red: X, green: Y, blue: Z}` or `{red: X, green: Y, blue: Z, alpha: W}`
- **Color Preview**: Shows color swatches inline in your editor
- **Color Picker**: Click on color swatches to open the VS Code color picker for easy editing
- **Alpha Channel Support**: Handles both RGB and RGBA color objects
- **Value Clamping**: Automatically clamps color values to the 0-1 range
- **Precision Formatting**: Formats color values with 3 decimal places for consistency

### Supported Formats

```javascript
// RGB color objects
const color1 = { red: 1.0, green: 0.5, blue: 0.25 };

// RGBA color objects  
const color2 = { red: 0.8, green: 0.2, blue: 0.9, alpha: 0.75 };

// Values are automatically clamped to 0-1 range
const color3 = { red: 1.5, green: -0.2, blue: 0.5 }; // Will be clamped to { red: 1.0, green: 0.0, blue: 0.5 }
```

### Language Support

The extension works with:
- JavaScript (.js)
- JavaScript React (.jsx)
- TypeScript (.ts)
- TypeScript React (.tsx)
- Any other file types (file scheme)

### How to Use

1. Write color objects in your code using the supported format
2. The extension will automatically detect them and show color swatches
3. Click on any color swatch to open the color picker
4. Edit colors using the picker and they'll be formatted back to the object notation

### Settings

No configuration required - the extension works out of the box with all supported file types.

## License

MIT