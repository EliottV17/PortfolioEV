import type { getSkills } from './skills';

type Skills = ReturnType<typeof getSkills>;

/* One palette color per category, cycled when there are more categories. */
const CATEGORY_COLORS = [
  'var(--blue)',
  'var(--yellow)',
  'var(--accent)',
  'var(--green)',
  'var(--red)',
  'var(--violet)',
];

const label = (text: string) => `"${text.replaceAll('"', "'")}"`;

export interface SkillTree {
  category: string;
  items: string[];
  source: string;
}

/**
 * Builds one small Mermaid flowchart per category: the category directory
 * on the left and one leaf per item, all in the category's color.
 */
export function buildSkillTrees(skills: Skills): SkillTree[] {
  return skills.map((category, index) => {
    const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
    const name = category.category.toLowerCase();
    const items = category.groups.flatMap((group) => group.items);
    const leafIds = items.map((_, itemIndex) => `i${itemIndex}`);

    const lines = [
      'flowchart LR',
      `  dir[${label(`${name}/`)}]`,
      ...items.map((item, i) => `  dir --> ${leafIds[i]}[${label(item)}]`),
      `  classDef dir fill:var(--card),stroke:${color},color:${color}`,
      `  classDef leaf stroke:${color},color:var(--foreground)`,
      '  class dir dir',
    ];
    if (leafIds.length > 0) {
      lines.push(`  class ${leafIds.join(',')} leaf`);
      lines.push(`  linkStyle default stroke:${color}`);
    }

    return { category: name, items, source: lines.join('\n') };
  });
}
