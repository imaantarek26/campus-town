import { v } from 'convex/values';
import { ActionCtx, internalMutation, internalQuery, query } from '../_generated/server';
import { internal } from '../_generated/api';
import { Id } from '../_generated/dataModel';
import { playerId } from '../aiTown/ids';
import { LLMMessage, chatCompletion } from '../util/llm';

// Each score is how `from` feels about `to`, from 0 to 100.
export const START_SCORE = 50;
const STEP = 5;

export function describeFeeling(score: number) {
  if (score >= 70) return 'You consider them a close friend, so be warm and open.';
  if (score >= 40) return 'You are on friendly terms with them.';
  return 'You feel tense around them, so be distant.';
}

// Reads -2..2 from the model's answer. Anything unclear counts as 0.
function parseChange(reply: string) {
  const found = reply.match(/-?\d+/);
  return found ? Math.max(-2, Math.min(2, Number(found[0]))) : 0;
}

export async function updateFriendship(
  ctx: ActionCtx,
  worldId: Id<'worlds'>,
  from: string,
  to: string,
  summary: string,
) {
  const messages: LLMMessage[] = [
    {
      role: 'user',
      content: `This is how someone remembers a conversation: "${summary}"
How did it change their friendship? Answer with one number only: -2, -1, 0, 1 or 2.`,
    },
  ];
  const { content } = await chatCompletion({ messages, max_tokens: 10 });
  await ctx.runMutation(internal.agent.friendship.change, {
    worldId,
    from,
    to,
    delta: parseChange(content) * STEP,
  });
}

export const change = internalMutation({
  args: { worldId: v.id('worlds'), from: playerId, to: playerId, delta: v.number() },
  handler: async (ctx, { worldId, from, to, delta }) => {
    const row = await ctx.db
      .query('friendships')
      .withIndex('pair', (q) => q.eq('worldId', worldId).eq('from', from).eq('to', to))
      .unique();
    const score = Math.max(0, Math.min(100, (row?.score ?? START_SCORE) + delta));
    if (row) await ctx.db.patch(row._id, { score });
    else await ctx.db.insert('friendships', { worldId, from, to, score });
  },
});

export const score = internalQuery({
  args: { worldId: v.id('worlds'), from: playerId, to: playerId },
  handler: async (ctx, { worldId, from, to }) => {
    const row = await ctx.db
      .query('friendships')
      .withIndex('pair', (q) => q.eq('worldId', worldId).eq('from', from).eq('to', to))
      .unique();
    return row?.score ?? START_SCORE;
  },
});

export const list = query({
  args: { worldId: v.id('worlds'), from: playerId },
  handler: async (ctx, { worldId, from }) => {
    const rows = await ctx.db
      .query('friendships')
      .withIndex('pair', (q) => q.eq('worldId', worldId).eq('from', from))
      .collect();
    return rows.sort((a, b) => b.score - a.score).map(({ to, score }) => ({ to, score }));
  },
});
