import { getDatabase, migrateDatabase } from '../server/database/index.ts'
import { seedPrimeGuestDemo } from '../server/primeGuest/demoSeed.ts'

const db = getDatabase()

async function main(): Promise<void> {
  await migrateDatabase(db)
  await seedPrimeGuestDemo(db)
  const leads = (await db('Lead').count<{ count: string }[]>({ count: '*' }))[0]
  process.stdout.write(`Prime Guest demo: всего лидов ${leads?.count}.\n`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(async () => {
    await db.destroy()
  })
