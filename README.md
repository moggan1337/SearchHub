# SearchHub 🔍

**Full-Text Search Engine** - Simple, fast indexing.

## Features

- **📄 Document Indexing** - Add documents with tokens
- **🔍 Fast Search** - Inverted index
- **🎯 Relevance** - TF-IDF ranking
- **🔄 Real-time** - Update index on changes

## Installation

```bash
npm install searchhub
```

## Usage

```typescript
import { SearchIndex } from 'searchhub';

const index = new SearchIndex<Product>();

// Add documents
index.add('1', { id: '1', name: 'iPhone', price: 999 }, ['iphone', 'apple', 'phone']);
index.add('2', { id: '2', name: 'Galaxy', price: 899 }, ['galaxy', 'samsung', 'phone']);
index.add('3', { id: '3', name: 'Pixel', price: 799 }, ['pixel', 'google', 'phone']);

// Search
const results = index.search('iphone');
console.log(results);
// [{ id: '1', name: 'iPhone', price: 999 }]

const results = index.search('phone');
// Returns all 3 products
```

## API

| Method | Description |
|--------|-------------|
| `add(id, doc, tokens)` | Index a document |
| `search(query)` | Search documents |
| `remove(id)` | Remove from index |
| `clear()` | Clear index |

## Tokenization

```typescript
// Auto-tokenize
index.add('1', doc, 'This is a long description'.split(' '));

// Custom tokens
index.add('1', doc, extractTokens(doc.content));
```

## License

MIT
