/* Class registry for the header. To add a class: set ready:true and add js/data/<id>.js (+ <id>-boards.js) next to templar.js.
   Icons: assets/classes/fandom/<id>.png (from aion2.fandom.com/wiki/Classes). If a file exists it replaces the built-in symbol. */
window.AION_CLASS_LIST = [
  { id: "gladiator",   name: "Gladiator", short: "Greatsword bruiser",   ready: true, svg: '<path d="M5 19 19 5M14 5h5v5M5 5l14 14M5 14v5h5"/>' },
  { id: "templar",     name: "Templar", short: "Sword-and-shield tank",     ready: true,  svg: '<path d="M12 3 5 6v5c0 4.5 3 7.7 7 10 4-2.300 7-5.500 7-10V6z"/><path d="M12 8v8M8.500 11.500h7"/>' },
  { id: "assassin",    name: "Assassin", short: "Dagger burst class",    ready: true, svg: '<path d="M18 4 8 14l-1 3 3-1L20 6zM6 18l-2 2M11 13l-3-3"/>' },
  { id: "ranger",      name: "Ranger", short: "Bow damage dealer",      ready: true, svg: '<path d="M6 4c8 2 12 8 12 16M6 4c-1 8 4 14 12 16M4 12h15M16 9l3 3-3 3"/>' },
  { id: "sorcerer",    name: "Sorcerer", short: "Elemental caster",    ready: true, svg: '<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>' },
  { id: "spiritmaster",name: "Spiritmaster", short: "Spirit caster",ready: true, svg: '<path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z"/><path d="M10 14a2 2 0 0 0 4 0"/>' },
  { id: "chanter",     name: "Chanter", short: "Battle support",     ready: true, svg: '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2.500"/><circle cx="17" cy="16" r="2.500"/>' },
  { id: "cleric",      name: "Cleric", short: "Battle healer",      ready: true, svg: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>' },
  { id: "brawler",     name: "Brawler", short: "Fist melee fighter",     ready: true, svg: '<path d="M7 11V7a2 2 0 0 1 4 0v4M11 9V6a2 2 0 0 1 4 0v5M15 10a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-6-6v-2a2 2 0 0 1 2-2h4"/>' }
];
