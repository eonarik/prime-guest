import { builder } from '../../../builder'
import { Booking, BookingStatusEnum } from '../types'
import {
  BookingCreateInput,
  BookingOrderByInput,
  BookingWhereInput,
} from '../inputs'
import { applyPagination } from '../helpers'
import {
  bookingsQuery,
  createBookingRecord,
  updateBookingStatusRecord,
} from '../service'
import type { BookingRecord } from '../interfaces'

function orderBookings(
  query: ReturnType<typeof bookingsQuery>,
  orderBy?: {
    startsAt?: 'asc' | 'desc' | null
    createdAt?: 'asc' | 'desc' | null
    id?: 'asc' | 'desc' | null
  } | null,
) {
  for (const field of ['startsAt', 'createdAt', 'id'] as const) {
    const direction = orderBy?.[field]
    if (direction) {
      query.orderBy(field, direction)
    }
  }
  return query
}

builder.queryField('bookings', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: [Booking],
    nullable: false,
    args: {
      where: t.arg({ type: BookingWhereInput }),
      orderBy: t.arg({ type: BookingOrderByInput }),
      skip: t.arg.int(),
      take: t.arg.int(),
    },
    resolve: (_root, { where, orderBy, skip, take }, ctx) =>
      applyPagination(
        orderBookings(bookingsQuery(ctx.db, where), orderBy),
        skip,
        take,
      ),
  }),
)

builder.mutationField('createBooking', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Booking,
    nullable: false,
    args: { data: t.arg({ type: BookingCreateInput, required: true }) },
    resolve: (_root, { data }, ctx) => createBookingRecord(ctx.db, data),
  }),
)

builder.mutationField('updateBookingStatus', (t) =>
  t.field({
    authScopes: { sudo: true },
    type: Booking,
    nullable: false,
    args: {
      id: t.arg.id({ required: true }),
      status: t.arg({ type: BookingStatusEnum, required: true }),
    },
    resolve: (_root, { id, status }, ctx) =>
      updateBookingStatusRecord(ctx.db, id, status) as Promise<BookingRecord>,
  }),
)
