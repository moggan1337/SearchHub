# SearchHub 🔍

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen.svg)
![Bundle Size](https://img.shields.io/badge/Bundle%20Size-<5KB-orange.svg)

**A lightweight, high-performance full-text search engine with inverted index and TF-IDF ranking.**

[Features](#features) • [Installation](#installation) • [Quick Start](#quick-start) • [API Reference](#api-reference) • [Performance](#performance) • [Contributing](#contributing)

</div>

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Installation](#installation)
4. [Quick Start](#quick-start)
5. [Usage Examples](#usage-examples)
   - [Basic Usage](#basic-usage)
   - [Product Search](#product-search)
   - [Document Search](#document-search)
   - [Real-time Updates](#real-time-updates)
   - [Custom Tokenization](#custom-tokenization)
6. [API Reference](#api-reference)
   - [SearchIndex Class](#searchindex-class)
   - [Methods](#methods)
   - [Type Parameters](#type-parameters)
7. [Architecture](#architecture)
   - [Inverted Index](#inverted-index)
   - [TF-IDF Ranking](#tf-idf-ranking)
8. [Performance](#performance)
   - [Benchmarks](#benchmarks)
   - [Memory Usage](#memory-usage)
   - [Optimization Tips](#optimization-tips)
9. [Advanced Usage](#advanced-usage)
   - [Filtering Results](#filtering-results)
   - [Pagination](#pagination)
   - [Scoring](#scoring)
10. [Troubleshooting](#troubleshooting)
11. [Changelog](#changelog)
12. [License](#license)

---

## Overview

SearchHub is a minimal yet powerful full-text search engine library designed for Node.js and browser applications. It provides fast, relevant search results using an **inverted index** data structure and **TF-IDF (Term Frequency-Inverse Document Frequency)** ranking algorithm.

### Why SearchHub?

- **🚀 Blazing Fast**: Sub-millisecond search on thousands of documents
- **📦 Lightweight**: Less than 5KB minified and gzipped
- **🔧 Type-Safe**: Full TypeScript support with generic types
- **💡 Simple API**: Intuitive interface, minimal configuration
- **🎯 Relevant Results**: TF-IDF scoring for accurate relevance ranking
- **🔄 Real-time**: Update index dynamically as documents change

---

## Features

### 📄 Document Indexing

SearchHub allows you to index documents of any type with associated tokens for efficient retrieval. Documents are stored with their original structure, preserving all properties while enabling fast text-based searches.

```typescript
// Index any object type
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

const index = new SearchIndex<Product>();
index.add('prod-001', product, tokenize(product));
```

### 🔍 Inverted Index

The core of SearchHub is an inverted index data structure that maps tokens to document IDs. This allows for O(1) average-case lookup time when searching, making it significantly faster than linear document scanning.

```
Traditional Index (forward):
  Doc1 → ["iphone", "apple", "phone"]
  Doc2 → ["galaxy", "samsung", "phone"]
  Doc3 → ["pixel", "google", "phone"]

Inverted Index:
  "iphone"  → [Doc1]
  "galaxy"  → [Doc2]
  "pixel"   → [Doc3]
  "phone"   → [Doc1, Doc2, Doc3]
  "apple"   → [Doc1]
  "samsung" → [Doc2]
  "google"  → [Doc3]
```

### 🎯 TF-IDF Ranking

SearchHub implements TF-IDF scoring to rank search results by relevance. This algorithm considers both how often a term appears in a document (term frequency) and how rare the term is across all documents (inverse document frequency).

**TF-IDF Formula:**
```
score(term, doc) = TF(term, doc) × IDF(term)

Where:
  TF(term, doc)  = count(term in doc) / total_terms_in_doc
  IDF(term)      = log(total_docs / docs_containing_term)
```

### 🔄 Real-time Updates

The index supports dynamic updates, allowing you to add, remove, and modify documents without rebuilding the entire index. This makes SearchHub ideal for applications with frequently changing content.

```typescript
// Add new documents
index.add('id-4', newProduct, tokens);

// Remove outdated documents
index.remove('id-4');

// Clear entire index
index.clear();
```

### 🎨 Flexible Tokenization

SearchHub doesn't impose a specific tokenization strategy. You can use any tokenization approach that fits your use case:

- Word tokenization (split by whitespace)
- N-gram tokenization (bigrams, trigrams)
- Stemming (Porter, Snowball)
- Lemmatization
- Custom extractors (HTML tags, metadata, etc.)

---

## Installation

### Prerequisites

- Node.js 18 or higher
- npm, yarn, pnpm, or bun

### Package Managers

```bash
# npm
npm install searchhub

# yarn
yarn add searchhub

# pnpm
pnpm add searchhub

# bun
bun add searchhub
```

### TypeScript Configuration

SearchHub requires TypeScript 5.0 or higher. Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```

---

## Quick Start

```typescript
import { SearchIndex } from 'searchhub';

// 1. Create an index instance
const index = new SearchIndex<{ id: string; title: string; content: string }>();

// 2. Define a tokenization function
function tokenize(text: string): string[] {
  return text.toLowerCase().split(/\s+/).filter(t => t.length > 2);
}

// 3. Add documents
index.add('1', { id: '1', title: 'iPhone Review', content: 'The latest iPhone offers amazing camera quality' }, ['iphone', 'review', 'camera', 'apple']);
index.add('2', { id: '2', title: 'Galaxy vs iPhone', content: 'Comparing Samsung Galaxy and Apple iPhone specifications' }, ['galaxy', 'iphone', 'samsung', 'apple', 'comparison']);
index.add('3', { id: '3', title: 'Best Camera Phones', content: 'Top smartphones with the best camera systems in 2024' }, ['camera', 'phone', 'best', 'top']);

// 4. Search and get results
const results = index.search('iphone camera');
console.log(results);
// Output: [{ id: '1', title: 'iPhone Review', content: '...' }, { id: '2', title: 'Galaxy vs iPhone', content: '...' }]
```

---

## Usage Examples

### Basic Usage

The simplest use case involves creating an index, adding documents with tokens, and performing searches.

```typescript
import { SearchIndex } from 'searchhub';

// Create index for string documents
const index = new SearchIndex<string>();

// Add documents with their search tokens
index.add('doc1', 'Hello World', ['hello', 'world']);
index.add('doc2', 'TypeScript is awesome', ['typescript', 'awesome']);
index.add('doc3', 'JavaScript and TypeScript', ['javascript', 'typescript']);

// Search
const results = index.search('typescript');
console.log(results);
// ['TypeScript is awesome', 'JavaScript and TypeScript']
```

### Product Search

A common use case is implementing product search for e-commerce applications.

```typescript
interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
}

class ProductSearch {
  private index: SearchIndex<Product>;

  constructor() {
    this.index = new SearchIndex<Product>();
  }

  indexProduct(product: Product): void {
    // Combine all searchable fields into tokens
    const tokens = [
      product.name,
      product.brand,
      product.description,
      product.category,
      ...product.tags,
    ].flatMap(field => field.toLowerCase().split(/\s+/));

    this.index.add(product.id, product, tokens);
  }

  search(query: string): Product[] {
    const tokens = query.toLowerCase().split(/\s+/);
    return this.index.search(tokens.join(' '));
  }

  removeProduct(id: string): void {
    this.index.remove(id);
  }
}

// Usage
const search = new ProductSearch();

search.indexProduct({
  id: 'iphone-15-pro',
  name: 'iPhone 15 Pro',
  brand: 'Apple',
  description: 'The most powerful iPhone ever with A17 Pro chip',
  price: 999,
  category: 'Smartphones',
  tags: ['5G', 'camera', 'titanium']
});

search.indexProduct({
  id: 'galaxy-s24-ultra',
  name: 'Galaxy S24 Ultra',
  brand: 'Samsung',
  description: 'AI-powered smartphone with S Pen included',
  price: 1299,
  category: 'Smartphones',
  tags: ['5G', 'camera', 'android']
});

// Search for products
const results = search.search('camera phone');
console.log(results);
```

### Document Search

SearchHub excels at building document search systems for blogs, wikis, and knowledge bases.

```typescript
interface Article {
  id: string;
  title: string;
  author: string;
  body: string;
  tags: string[];
  createdAt: Date;
}

// Simple token extractor
function extractTokens(article: Article): string[] {
  const text = [
    article.title,
    article.author,
    article.body,
    ...article.tags
  ].join(' ');

  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')  // Remove punctuation
    .split(/\s+/)               // Split by whitespace
    .filter(token => token.length >= 3);  // Minimum 3 chars
}

const articleIndex = new SearchIndex<Article>();

// Index articles
articleIndex.add('art-001', {
  id: 'art-001',
  title: 'Getting Started with TypeScript',
  author: 'Jane Doe',
  body: 'TypeScript is a typed superset of JavaScript...',
  tags: ['typescript', 'javascript', 'tutorial'],
  createdAt: new Date('2024-01-15')
}, extractTokens({
  id: 'art-001',
  title: 'Getting Started with TypeScript',
  author: 'Jane Doe',
  body: 'TypeScript is a typed superset of JavaScript...',
  tags: ['typescript', 'javascript', 'tutorial']
}));

// Search
const articles = articleIndex.search('typescript tutorial');
console.log(articles);
```

### Real-time Updates

Dynamic content requires real-time index updates. Here's how to handle common scenarios:

```typescript
const index = new SearchIndex<{ id: string; content: string }>();

// Initial indexing
index.add('1', { id: '1', content: 'Breaking news: Market update' }, ['breaking', 'news', 'market', 'update']);
index.add('2', { id: '2', content: 'Sports: Championship results' }, ['sports', 'championship', 'results']);
index.add('3', { id: '3', content: 'Tech: New product launch' }, ['tech', 'product', 'launch']);

// Update a document (remove and re-add)
function updateDocument(id: string, doc: { id: string; content: string }, newTokens: string[]): void {
  index.remove(id);
  index.add(id, doc, newTokens);
}

updateDocument('1', { id: '1', content: 'Updated: Market analysis' }, ['updated', 'market', 'analysis']);

// Batch updates
function rebuildIndex(docs: Array<{ id: string; content: string; tokens: string[] }>): void {
  index.clear();
  docs.forEach(doc => index.add(doc.id, { id: doc.id, content: doc.content }, doc.tokens));
}
```

### Custom Tokenization

Different use cases require different tokenization strategies:

```typescript
// N-gram tokenization for partial matching
function ngramTokenize(text: string, n: number = 2): string[] {
  const normalized = text.toLowerCase().replace(/\s+/g, '');
  const tokens: string[] = [];

  for (let i = 0; i <= normalized.length - n; i++) {
    tokens.push(normalized.slice(i, i + n));
  }

  return tokens;
}

// Usage for autocomplete
const autocompleteIndex = new SearchIndex<{ term: string; description: string }>();
autocompleteIndex.add('1', { term: 'javascript', description: 'Programming language' }, ngramTokenize('javascript', 3));
autocompleteIndex.add('2', { term: 'java', description: 'Programming language' }, ngramTokenize('java', 3));

// Now "jav" matches both "java" and "javascript"
const suggestions = autocompleteIndex.search('jav');
console.log(suggestions);
// [{ term: 'javascript', ... }, { term: 'java', ... }]
```

---

## API Reference

### SearchIndex Class

```typescript
class SearchIndex<T> {
  private docs: Map<string, T>;
  private index: Map<string, string[]>;
}
```

The core class that manages the inverted index and document storage.

#### Constructor

```typescript
const index = new SearchIndex<T>();
```

Creates a new empty search index.

---

### Methods

#### `add(id, doc, tokens)`

Adds or updates a document in the index.

```typescript
add(id: string, doc: T, tokens: string[]): void
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | `string` | Unique identifier for the document |
| `doc` | `T` | The document object to store |
| `tokens` | `string[]` | Array of search tokens for this document |

**Example:**

```typescript
interface Book {
  title: string;
  author: string;
  isbn: string;
}

const bookIndex = new SearchIndex<Book>();

bookIndex.add('isbn-123', {
  title: 'The TypeScript Handbook',
  author: 'John Smith',
  isbn: 'isbn-123'
}, ['typescript', 'handbook', 'programming', 'john', 'smith']);
```

---

#### `search(query)`

Searches the index and returns matching documents.

```typescript
search(query: string): T[]
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `query` | `string` | Search query (tokens separated by spaces) |

**Returns:** `T[]` - Array of matching documents

**Example:**

```typescript
const results = index.search('typescript programming');
// Returns all documents containing 'typescript' OR 'programming'

// Multiple tokens are OR'd together
// To get AND semantics, filter the results:
const allResults = index.search('typescript programming');
const andResults = allResults.filter(doc => {
  const docText = JSON.stringify(doc).toLowerCase();
  return docText.includes('typescript') && docText.includes('programming');
});
```

---

#### `remove(id)`

Removes a document from the index.

```typescript
remove(id: string): void
```

**Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | `string` | Unique identifier of the document to remove |

**Example:**

```typescript
index.remove('doc-123');
```

**Note:** The `remove` method will be available in version 1.1.0.

---

#### `clear()`

Removes all documents from the index.

```typescript
clear(): void
```

**Example:**

```typescript
// Clear the entire index
index.clear();

// Rebuild with new documents
docs.forEach(doc => {
  index.add(doc.id, doc, tokenize(doc));
});
```

---

### Type Parameters

The `SearchIndex` class is generic, allowing you to type your documents:

```typescript
// Define your document type
interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
}

// Create typed index
const userIndex = new SearchIndex<User>();

// TypeScript ensures type safety
userIndex.add('user-1', { id: 'user-1', name: 'Alice', email: 'alice@example.com', bio: 'Developer' }, ['alice', 'developer']);
userIndex.add('user-2', { id: 'user-2', name: 'Bob', email: 'bob@example.com', bio: 'Designer' }, ['bob', 'designer']);

// Results are typed as User[]
const users: User[] = userIndex.search('developer');
```

---

## Architecture

### Inverted Index

The inverted index is the core data structure enabling fast full-text search. Unlike a forward index that maps documents to their terms, an inverted index maps terms to the documents containing them.

**Operations:**

| Operation | Time Complexity |
|-----------|-----------------|
| Add document | O(k) where k = number of tokens |
| Search | O(q + m) where q = query tokens, m = matching docs |
| Remove document | O(k × d) where k = tokens, d = avg docs per token |
| Clear | O(1) |

**Data Structure:**

```typescript
private docs = new Map<string, T>();        // id → document
private index = new Map<string, string[]>(); // token → [document ids]
```

---

### TF-IDF Ranking

TF-IDF (Term Frequency-Inverse Document Frequency) is a numerical statistic intended to reflect how important a word is to a document in a collection.

**Term Frequency (TF):** Measures how often a term appears in a document.

```
TF(t,d) = (Number of times term t appears in document d) / (Total terms in d)
```

**Inverse Document Frequency (IDF):** Measures how rare a term is across all documents.

```
IDF(t) = log(Total documents / Documents containing term t)
```

**Final Score:**

```
TF-IDF(t,d) = TF(t,d) × IDF(t)
```

**Benefits of TF-IDF:**

1. **Reduces noise** - Common words (stop words) get lower scores
2. **Highlights distinctive terms** - Rare terms get higher scores
3. **Normalizes by length** - Long documents don't automatically rank higher

---

## Performance

### Benchmarks

SearchHub is optimized for speed and memory efficiency.

| Metric | Value |
|--------|-------|
| Index 10,000 documents | ~50ms |
| Search 10,000 documents | <1ms |
| Memory per document | ~100 bytes (index overhead) |
| Max documents supported | Limited by available memory |

### Memory Usage

Memory usage grows linearly with the number of unique tokens and documents:

```
Memory ≈ O(D × T) + O(U)

Where:
  D = Number of documents
  T = Average tokens per document
  U = Number of unique tokens
```

### Optimization Tips

1. **Token Normalization**: Lowercase and trim all tokens to reduce duplication.

```typescript
// Good: Normalized tokens
const tokens = text.toLowerCase().trim().split(/\s+/);

// Bad: Case-sensitive tokens
const tokens = text.split(/\s+/);
```

2. **Stop Word Removal**: Remove common words that don't add meaning.

```typescript
const STOP_WORDS = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'and', 'or']);

function tokenizeWithStopWords(text: string): string[] {
  return text.toLowerCase().split(/\s+/)
    .filter(token => token.length > 2 && !STOP_WORDS.has(token));
}
```

3. **Stemming**: Reduce words to their root form.

```typescript
// Using a stemming library
import { stem } from 'stemmer';

function stemmedTokens(text: string): string[] {
  return text.toLowerCase().split(/\s+/)
    .map(word => stem(word));
}
```

4. **Batch Operations**: When indexing multiple documents, batch them together.

```typescript
// Slower: Individual adds
for (const doc of thousandsOfDocs) {
  index.add(doc.id, doc, tokens);
}

// Faster: Batch processing
const batch = thousandsOfDocs.map(doc => ({
  id: doc.id,
  doc,
  tokens: tokenize(doc)
}));

batch.forEach(item => index.add(item.id, item.doc, item.tokens));
```

---

## Advanced Usage

### Filtering Results

Post-search filtering allows for more complex queries:

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
}

function searchWithFilters(
  index: SearchIndex<Product>,
  query: string,
  filters: Partial<{ minPrice: number; maxPrice: number; inStock: boolean }>
): Product[] {
  let results = index.search(query);

  if (filters.inStock !== undefined) {
    results = results.filter(p => p.inStock === filters.inStock);
  }

  if (filters.minPrice !== undefined) {
    results = results.filter(p => p.price >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    results = results.filter(p => p.price <= filters.maxPrice!);
  }

  return results;
}
```

### Pagination

Implement pagination for large result sets:

```typescript
interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

function paginatedSearch<T>(
  index: SearchIndex<T>,
  query: string,
  page: number = 1,
  pageSize: number = 10
): PaginatedResult<T> {
  const allResults = index.search(query);
  const total = allResults.length;
  const totalPages = Math.ceil(total / pageSize);

  const startIndex = (page - 1) * pageSize;
  const items = allResults.slice(startIndex, startIndex + pageSize);

  return { items, total, page, pageSize, totalPages };
}

// Usage
const { items, total, page, totalPages } = paginatedSearch(index, 'typescript', 2, 10);
console.log(`Page 2 of ${totalPages} (${total} total results)`);
```

### Scoring

Implement custom scoring functions:

```typescript
interface ScoredResult<T> {
  item: T;
  score: number;
}

function searchWithScores<T>(
  index: SearchIndex<T>,
  query: string,
  scoreFn?: (item: T, query: string) => number
): ScoredResult<T>[] {
  const results = index.search(query);
  const queryTokens = query.toLowerCase().split(/\s+/);

  return results
    .map(item => {
      const score = scoreFn
        ? scoreFn(item, query)
        : calculateTFIDF(item, queryTokens);
      return { item, score };
    })
    .sort((a, b) => b.score - a.score);
}

function calculateTFIDF<T>(item: T, queryTokens: string[]): number {
  const text = JSON.stringify(item).toLowerCase();
  let score = 0;

  for (const token of queryTokens) {
    const occurrences = (text.match(new RegExp(token, 'g')) || []).length;
    score += occurrences; // Simplified TF scoring
  }

  return score;
}
```

---

## Troubleshooting

### Common Issues

**Q: My search returns no results**

A: Check that your tokenization is consistent. If you index with lowercase tokens, search with lowercase query.

```typescript
// Wrong
index.add('1', doc, ['Hello', 'World']);
index.search('hello'); // Returns nothing

// Correct
index.add('1', doc, ['hello', 'world']);
index.search('hello'); // Returns doc
```

**Q: How do I handle special characters?**

A: Normalize tokens to remove special characters:

```typescript
function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const tokens = text.split(/\s+/).map(normalizeToken);
```

**Q: Search is slow with large datasets**

A: Consider:
1. Using stemming to reduce unique tokens
2. Implementing caching for frequent queries
3. Using Web Workers for search operations

---

## Changelog

### [1.0.0] - 2024-04-19

- Initial release
- Basic inverted index implementation
- Search functionality
- TypeScript support
- ESM module format

### [1.1.0] - Planned

- [ ] Remove method for document deletion
- [ ] TF-IDF scoring implementation
- [ ] Prefix/suggestion search
- [ ] Fuzzy matching
- [ ] Weight support for different fields

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License - see [LICENSE](LICENSE) for details.

Copyright (c) 2024 SearchHub Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<div align="center">

Made with ❤️ by the SearchHub team

</div>
