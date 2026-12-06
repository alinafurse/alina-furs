import { Fragment } from 'react';

// Заголовок с акцентом: слово в *звёздочках* выводится курсивом (как в дизайн-системе).
// Переносы строк сохраняются.
export default function Accent({ text = '' }) {
  return String(text).split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.split(/(\*[^*]+\*)/g).map((part, k) =>
        /^\*[^*]+\*$/.test(part) ? <i key={k}>{part.slice(1, -1)}</i> : <Fragment key={k}>{part}</Fragment>
      )}
    </Fragment>
  ));
}
