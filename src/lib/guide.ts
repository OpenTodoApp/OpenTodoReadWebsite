/** The first two sentences of a page of the guide, without its Markdown. */
export function firstWords(body = '') {
  const text = body.trim().split('\n\n')[0].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '');
  return /^.*?[.?!](?=\s|$)( .*?[.?!](?=\s|$))?/.exec(text)?.[0] ?? text;
}
