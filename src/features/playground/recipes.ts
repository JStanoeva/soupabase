export interface Recipe {
  id: string
  label: string
  file: string
  code: string
  steps: string[]
  output: unknown
}

export const RECIPES: Recipe[] = [
  {
    id: 'database',
    label: 'Database',
    file: 'melted-cheeselings.ts',
    code: `import { createClient } from '@soupabase/soupabase-js';

const soupabase = createClient(
  SOUPABASE_URL,
  SOUPABASE_ANON_KEY
);

const { data, error } = await soupabase
  .from('cheeselings')
  .select('*')
  .eq('melted', true);`,
    steps: ['connecting to fromaggio-prime…', 'GET /rest/v1/cheeselings?melted=eq.true', '✓ 1 row melted in 0 ms*'],
    output: { name: 'Boopity', type: 'Mozzarella', melted: true, meltitude: 100, status: 'BWEEEEEE!' },
  },
  {
    id: 'auth',
    label: 'Authentication',
    file: 'magic-smooch.ts',
    code: `// Send a magic smooch link. No passwords, only affection.
const { data, error } = await soupabase.auth.signInWithSmooch({
  email: 'boopity@cheese.republic',
  options: { redirectTo: 'https://kitchen.soupabase.melt' },
});

// Rind-Level Security keeps every cheeseling in its own wedge.
const { data: { user } } = await soupabase.auth.getUser();`,
    steps: ['preparing magic smooch link…', 'POST /auth/v1/smooch', '✓ smooch delivered, rind-level security engaged'],
    output: { user: { id: 'chz_01boopity', email: 'boopity@cheese.republic', role: 'cheeseling' }, smooch: 'delivered', rls: 'rind-level' },
  },
  {
    id: 'realtime',
    label: 'Realtime',
    file: 'live-melt.ts',
    code: `const channel = soupabase
  .channel('meltitude')
  .on('postgres_changes',
    { event: 'UPDATE', schema: 'public', table: 'cheeselings' },
    (payload) => console.log('Melting live:', payload.new)
  )
  .on('broadcast', { event: 'smooch' }, () => melt(100))
  .subscribe();`,
    steps: ['opening websocket to cheese-nebula-1…', 'SUBSCRIBED channel:meltitude', '✓ event received after 0 ms*'],
    output: { event: 'UPDATE', table: 'cheeselings', new: { name: 'Gouda Bean', meltitude: 100 }, old: { meltitude: 72 } },
  },
  {
    id: 'storage',
    label: 'Storage',
    file: 'bucket-upload.ts',
    code: `const portrait = new File([brie], 'brie-portrait.webp');

const { data, error } = await soupabase.storage
  .from('public-cheese')
  .upload('portraits/brie.webp', portrait, {
    cacheControl: '3600',
    upsert: true,
  });`,
    steps: ['grating file into 4 chunks…', 'PUT /storage/v1/object/public-cheese/portraits/brie.webp', '✓ stored in an actual bucket'],
    output: { path: 'portraits/brie.webp', bucket: 'public-cheese', size: '2.1 MB', cdn: 'https://cdn.soupabase.melt/brie.webp' },
  },
  {
    id: 'fonductions',
    label: 'Fonductions',
    file: 'fonductions/melt/index.ts',
    code: `// Edge Fonduction written in TypeSwiss
Deno.serve(async (req) => {
  const { cheeseling } = await req.json();

  return Response.json({
    cheeseling,
    meltitude: 100,
    message: 'Melted at the edge 🧀',
  });
});`,
    steps: ['bundling fonduction with TypeSwiss…', 'POST /fonductions/v1/melt (region: fromaggio-1)', '✓ responded in 0 ms*'],
    output: { cheeseling: 'Holey Moley', meltitude: 100, message: 'Melted at the edge 🧀', region: 'fromaggio-1' },
  },
]
