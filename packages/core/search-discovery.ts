import { z } from 'zod';
const entry = z.object({ gameId: z.string(), id: z.string(), name: z.string(), nameAlt: z.string(), url: z.string(), type: z.enum(['game', 'guide']) });
export const discoverySchema = z.object({ excluded: z.array(z.string()), games: z.array(entry), guides: z.array(entry) });
export type SearchDiscovery = z.infer<typeof discoverySchema>;
