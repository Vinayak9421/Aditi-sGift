# Aditi’s Gift

An animated React birthday adventure inspired by the supplied red-and-blue gingham references.

## Run

npm install
npm run dev

Open http://127.0.0.1:5173. Production: npm run build; npm run preview.

## Personalize

Edit src/content.js for the name, birthday message, letter, captions and wishes. Place personal photos in public/photos and set each memories entry’s src to /photos/your-file.jpg. The birthday portrait is intentionally an editable placeholder in src/main.jsx (portrait-placeholder); replace it with an image when ready. No personal photos are bundled.

## Order

Invitation → excited confirmation → make a wish / blow candles → birthday greeting → gifts (memories, letter, wishes) → final greeting after all three gifts have been opened. “No” opens the try-again branch. The logo restarts the experience.

Motion, canvas-confetti and CSS provide scene transitions, floating stickers, interactive gifts, candle flames, scrapbook movement and celebration effects. Reduced-motion preferences disable continuous animation and confetti. Candle blowing uses a button; microphone permission is unnecessary. The supplied reference artwork is stored locally in public/references. Fonts use Google Fonts with local fallbacks. No music is included.
