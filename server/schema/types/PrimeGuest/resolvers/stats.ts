import { builder } from '../../../builder'
import { PrimeGuestStats } from '../types'
import { computeStats } from '../stats'

builder.queryField('primeGuestStats', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: PrimeGuestStats,
    nullable: false,
    resolve: (_root, _args, ctx) => computeStats(ctx.db),
  }),
)
