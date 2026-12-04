# Temperature Converter

A responsive temperature converter built with semantic HTML5, CSS3, and vanilla JavaScript. It converts between Celsius, Fahrenheit, and Kelvin, validates input, and rejects values below absolute zero.

## Run locally

Open `index.html` in a modern browser. DM Sans loads from Google Fonts; a sans-serif fallback is used if the network font is unavailable.

## Validation and tests

- `0 °C` → `0 °C`, `32 °F`, `273.15 K`
- `100 °C` → `100 °C`, `212 °F`, `373.15 K`
- `-40 °C` → `-40 °C`, `-40 °F`, `233.15 K`
- `-1 K` → friendly below-absolute-zero error
- `abc` → clear invalid-number error
- Empty input → clear required-input error
- Enter submits the form; conversion calculations are in pure functions.

## Testing checklist

- [ ] Convert the three valid examples above and check each displayed unit.
- [ ] Try `-1 K`, non-numeric text, and empty input; confirm errors appear and previous results clear.
- [ ] Press Enter in the temperature field and confirm it converts.
- [ ] Test the absolute-zero boundaries (`-273.15 °C`, `-459.67 °F`, `0 K`) and values just below them.
- [ ] Resize to 360px and smaller/larger viewports; confirm controls and results fit without horizontal scrolling.
- [ ] Use keyboard navigation to verify visible focus and that the input label and error are announced.
- [ ] Replace or remove the Google Font dependency if an offline-only page is required.
