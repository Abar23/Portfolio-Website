import { projectGroups } from './projects';
import { experience, skillGroups } from './resume';

// Counts in how many projects and jobs each skill is used, from their tags and text.
// A project or job counts once, however often it names the skill.
const entries = [
    ...projectGroups.flatMap(({ projects }) => projects)
        .map(({ description, tags }) => [description, ...tags.map(({ text }) => text)].join('\n')),
    ...experience.map(({ description, listItems }) => [description, ...listItems].join('\n'))
];

// The whole name only: "Java" is not in "JavaScript", and "C" is not in "C++" or "C#"
const toPattern = (name) => new RegExp(`(?<!\\w)${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w+#])`);

export const countUses = (name) => {
    const pattern = toPattern(name);
    return entries.filter((text) => pattern.test(text)).length;
};

// Every skill, most used first; equally used skills stay in the order of the resume
export const skillsByUse = skillGroups
    .flatMap(({ title, items }) => items.map((item) => ({ ...item, group: title, uses: countUses(item.name) })))
    .sort((a, b) => b.uses - a.uses);
