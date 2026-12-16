import { builder } from '../../../builder'
import { CallRoom } from '../types'
import { CallRoomSettingsInput } from '../inputs'
import { createCallRoomRecord } from '../helpers/createCallRoomRecord'
builder.mutationField('createCallRoom', (t) =>
  t.field({
    type: CallRoom,
    args: { data: t.arg({ type: CallRoomSettingsInput, required: true }) },
    resolve: async (_, { data }, ctx) => {
      if (!ctx.currentUser) {
        throw new Error('Войдите, чтобы создать комнату')
      }
      return createCallRoomRecord(ctx.db, {
        title: data.title,
        createdById: ctx.currentUser.id,
        authenticatedOnly: data.authenticatedOnly,
        accessCode: data.accessCode,
      })
    },
  }),
)
