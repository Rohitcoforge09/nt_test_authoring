import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Seed users
  await prisma.user.createMany({
    data: [
      { keycloakSub: 'sub-customer1', username: 'customer1', roles: ['Customer'] },
      { keycloakSub: 'sub-rm1', username: 'rm1', roles: ['RelationshipManager'] },
      { keycloakSub: 'sub-ops1', username: 'ops1', roles: ['OperationsAnalyst'] },
      { keycloakSub: 'sub-admin1', username: 'admin1', roles: ['Admin'] },
    ],
    skipDuplicates: true,
  });
  // Seed accounts, transactions, approvals, audit logs, support cases...
  // ...existing code...
}
main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(() => prisma.$disconnect());
