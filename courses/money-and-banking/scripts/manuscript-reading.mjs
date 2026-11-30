import katex from './vendor/katex.cjs';

const esc = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

// Only text, emphasis and math enter the public reading cards. Raw Markdown/HTML never does.
export function readingHtml(text) {
  return text.split(/(\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\n])+?\$)/g).map(token => {
    if (!token.startsWith('$')) return esc(token).replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*/g, '');
    const displayMode = token.startsWith('$$'), n = displayMode ? 2 : 1;
    const math = katex.renderToString(token.slice(n,-n), {output:'mathml', displayMode, throwOnError:true, trust:false, strict:'ignore'});
    return '<span class="math-run' + (displayMode ? ' math-display' : '') + '">' + math + '</span>';
  }).join('');
}
