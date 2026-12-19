# לנשום עם אילונה

מערכת אבחון משולבת בעברית: https://yagenmo-blip.github.io/lanshom-im-ilona/

הנתונים נשמרים רק בדפדפן של מי שמשתמש במערכת. אין בקוד נתוני מטופלים, והמערכת לא שולחת אותם לשום שרת.

| קובץ | תפקיד |
|---|---|
| `index.html` | האפליקציה |
| `engine/` | רכיב ניתוח כף היד, נטען רק בשימוש הראשון |
| `sw.js` | עבודה בלי אינטרנט |
| `manifest.webmanifest`, `icons/` | שמירה במסך הבית |

רכיבי קוד פתוח: MediaPipe Hands ו-TensorFlow.js של Google, ומודל הקווים של yeonsumia/palmistry (Apache License 2.0).
