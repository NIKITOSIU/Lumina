/* ===== SHARED TEXT UTILITIES ===== */

/**
 * Splits text content into word-wrapped character spans.
 * Each word is wrapped in a non-breaking container to prevent
 * ugly mid-word line breaks while keeping per-character animation.
 */
export function splitTextIntoChars(el) {
  const text = el.textContent;
  el.innerHTML = '';
  el.style.visibility = 'visible';

  const words = text.split(/(\s+)/);
  words.forEach(word => {
    if (/^\s+$/.test(word)) {
      const space = document.createElement('span');
      space.innerHTML = '&nbsp;';
      space.style.display = 'inline-block';
      space.style.width = '0.3em';
      el.appendChild(space);
    } else {
      const wordWrap = document.createElement('span');
      wordWrap.style.display = 'inline-block';
      wordWrap.style.whiteSpace = 'nowrap';

      [...word].forEach(char => {
        const span = document.createElement('span');
        span.className = 'hero-char';
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        wordWrap.appendChild(span);
      });

      el.appendChild(wordWrap);
    }
  });

  return el.querySelectorAll('.hero-char');
}
