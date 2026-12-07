// Dialogue: one line at a time, typed out letter by letter, skippable.
// The speaker's name and the line are all it shows; scenes.js decides the words.
export function createDialog(speakerEl, textEl, nextEl, onDone) {
  let queue = [];
  let timer = null;
  let fullText = '';
  let typing = false;

  function stopTyping() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    typing = false;
  }

  function showLine(speaker, text) {
    speakerEl.textContent = speaker;
    fullText = text;
    textEl.textContent = '';
    nextEl.style.visibility = 'hidden';
    typing = true;
    let shown = 0;
    timer = setInterval(() => {
      shown += 2;
      textEl.textContent = fullText.slice(0, shown);
      if (shown >= fullText.length) {
        stopTyping();
        nextEl.style.visibility = 'visible';
      }
    }, 14);
  }

  function advance() {
    if (typing) {
      stopTyping();
      textEl.textContent = fullText;
      nextEl.style.visibility = 'visible';
      return;
    }
    if (queue.length > 0) {
      const [speaker, text] = queue.shift();
      showLine(speaker, text);
    } else if (onDone) {
      onDone();
    }
  }

  function say(lines) {
    stopTyping();
    queue = lines.slice();
    advance();
  }

  function sayOne(speaker, text) {
    say([[speaker, text]]);
  }

  return { say, sayOne, advance };
}
