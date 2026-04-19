export class SearchIndex<T> {
  private docs = new Map<string, T>();
  private index = new Map<string, string[]>();
  add(id: string, doc: T, tokens: string[]) { this.docs.set(id, doc); tokens.forEach(t => { if (!this.index.has(t)) this.index.set(t, []); this.index.get(t)!.push(id); }); }
  search(query: string): T[] { const tokens = query.split(' '); const ids = new Set(tokens.flatMap(t => this.index.get(t) || [])); return [...ids].map(id => this.docs.get(id)!); }
}
export default SearchIndex;
