/** @param {import('knex').Knex} db */
export async function up(db) {
  const sqlite = db.client.config.client === 'better-sqlite3'
  /** @param {import('knex').Knex.CreateTableBuilder} table */
  const id = (table) => table.text('id').primary().notNullable()
  /** @param {import('knex').Knex.CreateTableBuilder} table */
  const dates = (table) => {
    for (const field of ['createdAt', 'updatedAt']) {
      if (sqlite)
        table
          .bigInteger(field)
          .notNullable()
          .defaultTo(db.raw('(unixepoch() * 1000)'))
      else
        table
          .timestamp(field, { useTz: true })
          .notNullable()
          .defaultTo(db.fn.now())
    }
  }

  await db.schema.createTable('BusinessProfile', (t) => {
    id(t)
    dates(t)
    t.text('name').notNullable()
    t.text('timezone').notNullable().defaultTo('Europe/Moscow')
    t.text('content').notNullable().defaultTo('')
    t.text('data').notNullable().defaultTo('{}')
  })

  await db.schema.createTable('Lead', (t) => {
    id(t)
    dates(t)
    t.text('businessProfileId')
      .notNullable()
      .references('id')
      .inTable('BusinessProfile')
      .onDelete('CASCADE')
    t.text('dialogueId')
      .references('id')
      .inTable('ChatDialogue')
      .onDelete('SET NULL')
    t.unique(['dialogueId'])
    t.text('name')
    t.text('contactType').checkIn(['phone', 'email', 'telegram', 'whatsapp'])
    t.text('contactValue')
    t.text('source')
    t.text('status')
      .notNullable()
      .defaultTo('new')
      .checkIn([
        'new',
        'qualifying',
        'qualified',
        'booked',
        'handoff',
        'won',
        'lost',
      ])
    t.integer('score').notNullable().defaultTo(0)
    t.text('summary')
    t.text('assignedToId').references('id').inTable('User').onDelete('SET NULL')
    if (sqlite) t.bigInteger('lastEventAt')
    else t.timestamp('lastEventAt', { useTz: true })
    t.index(['status', 'createdAt'])
  })

  await db.schema.createTable('LeadEvent', (t) => {
    id(t)
    if (sqlite)
      t.bigInteger('createdAt')
        .notNullable()
        .defaultTo(db.raw('(unixepoch() * 1000)'))
    else
      t.timestamp('createdAt', { useTz: true })
        .notNullable()
        .defaultTo(db.fn.now())
    t.text('leadId')
      .notNullable()
      .references('id')
      .inTable('Lead')
      .onDelete('CASCADE')
    t.text('type')
      .notNullable()
      .checkIn([
        'created',
        'message',
        'qualified',
        'contact_collected',
        'slot_offered',
        'booked',
        'status_changed',
        'note',
        'handoff',
        'summary',
      ])
    t.text('actor')
      .notNullable()
      .defaultTo('system')
      .checkIn(['agent', 'manager', 'system'])
    t.text('actorId').references('id').inTable('User').onDelete('SET NULL')
    t.text('data').notNullable().defaultTo('{}')
    t.index(['leadId', 'createdAt'])
  })

  await db.schema.createTable('Booking', (t) => {
    id(t)
    dates(t)
    t.text('leadId')
      .notNullable()
      .references('id')
      .inTable('Lead')
      .onDelete('CASCADE')
    t.text('roomId').references('id').inTable('CallRoom').onDelete('SET NULL')
    if (sqlite) {
      t.bigInteger('startsAt').notNullable()
      t.bigInteger('endsAt').notNullable()
    } else {
      t.timestamp('startsAt', { useTz: true }).notNullable()
      t.timestamp('endsAt', { useTz: true }).notNullable()
    }
    t.text('status')
      .notNullable()
      .defaultTo('scheduled')
      .checkIn(['scheduled', 'completed', 'cancelled', 'no_show'])
    t.text('notes')
    t.index(['leadId', 'startsAt'])
    t.index(['startsAt'])
  })
}

/** @param {import('knex').Knex} db */
export async function down(db) {
  await db.schema.dropTable('Booking')
  await db.schema.dropTable('LeadEvent')
  await db.schema.dropTable('Lead')
  await db.schema.dropTable('BusinessProfile')
}
