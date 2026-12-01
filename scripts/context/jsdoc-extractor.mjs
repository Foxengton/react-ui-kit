import ts from 'typescript';

/**
 * Извлекает очищенный текст JSDoc-описания и тегов (@\default, @\deprecated) из символа TypeScript
 */
export function extractSymbolDocs(symbol, checker) {
  if (!symbol) return { description: '', defaultTag: undefined, deprecated: undefined };

  const docParts = symbol.getDocumentationComment(checker);
  const description = ts.displayPartsToString(docParts).trim().replace(/\s+/g, ' ');

  let defaultTag;
  let deprecated;

  for (const tag of symbol.getJsDocTags(checker)) {
    const tagText = ts.displayPartsToString(tag.text).trim().replace(/\s+/g, ' ');
    if (tag.name === 'default' && tagText) {
      defaultTag = tagText;
    } else if (tag.name === 'deprecated') {
      deprecated = tagText || 'Устарело';
    }
  }

  return { description, defaultTag, deprecated };
}
