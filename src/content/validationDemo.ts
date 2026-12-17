/** Invented replies for an invented recipe importer. */
export const SCENARIOS = [
  { label: 'A clean reply', replies: ['{"title":"Lentil soup","servings":4,"minutes":40}'] },
  {
    label: 'A sloppy first try',
    replies: [
      'Sure! Here is your recipe: Lentil soup',
      '{"title":"Lentil soup","servings":"four","minutes":40}',
      '{"title":"Lentil soup","servings":4,"minutes":40}',
    ],
  },
  {
    label: 'It never gets it right',
    replies: [
      '{"title":"","servings":4,"minutes":40}',
      '{"title":"Lentil soup","servings":-1,"minutes":40}',
      '{"title":"Lentil soup","minutes":40}',
    ],
  },
];
