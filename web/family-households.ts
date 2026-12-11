import type { FamilyPerson } from './family-data';

export function birthKey(person: FamilyPerson): number {
  for (const fact of person.facts) {
    const birth = fact.match(/^(?:Born\s+(?:about\s+|in\s+)?|Birth (?:and death )?registered.*?)([^.;]*?\b(\d{4})\b)/i)
      ?? fact.match(/^((?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, ([12]\d{3})) (?:to|–|—)/i)
      ?? fact.match(/^()([12]\d{3})[–—-]/);
    if (!birth) continue;
    const britishDate = birth[1].match(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{4})\b/i);
    if (britishDate) {
      const month = new Date(britishDate[2] + ' 1, 2000').getMonth() + 1;
      return Number(britishDate[3]) * 10000 + month * 100 + Number(britishDate[1]);
    }
    const month = birth[1].match(/(January|February|March|April|May|June|July|August|September|October|November|December)(?:\s+(\d{1,2}),)?/i);
    const monthNumber = month ? new Date(month[1] + ' 1, 2000').getMonth() + 1 : 0;
    return Number(birth[2]) * 10000 + monthNumber * 100 + Number(month?.[2] ?? 0);
  }
  return Infinity;
}

export function orderByBirth(ids: string[], tree: Record<string, FamilyPerson>): string[] {
  if (ids.every(id => tree[id].birthOrder !== undefined)) {
    return ids.sort((a, b) => tree[a].birthOrder! - tree[b].birthOrder!);
  }
  return ids.sort((a, b) => birthKey(tree[a]) - birthKey(tree[b]));
}

export function households(id: string, tree: Record<string, FamilyPerson>) {
  const person = tree[id];
  const groups = new Map<string, string[]>();
  for (const spouse of person.spouses) groups.set(spouse, []);
  for (const other of Object.keys(person.knownChildCounts ?? {})) groups.set(other, []);
  for (const child of person.children) {
    const other = tree[child].parents.filter(parent => parent !== id).sort().join('|');
    if (!groups.has(other)) groups.set(other, []);
    groups.get(other)!.push(child);
  }
  for (const group of groups.values()) {
    orderByBirth(group, tree);
  }
  return groups;
}
