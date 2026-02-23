const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const americanToDecimal = (odds) => (odds > 0 ? 1 + odds / 100 : 1 + 100 / Math.abs(odds));
const americanToProbability = (odds) => (odds > 0 ? 100 / (odds + 100) : Math.abs(odds) / (Math.abs(odds) + 100));

async function main() {
  await prisma.betResult.deleteMany();
  await prisma.slipLeg.deleteMany();
  await prisma.slip.deleteMany();
  await prisma.sessionPlan.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      email: "demo@smartslip.app",
      profile: {
        create: {
          bankroll: 1000,
          riskProfile: "BALANCED",
          unitPercent: 0.02,
          maxUnits: 4,
          dailyLimit: 75,
          responsibleMode: true,
          cooldownReminders: true
        }
      }
    }
  });

  const session = await prisma.sessionPlan.create({
    data: {
      userId: user.id,
      date: new Date(),
      plannedSpend: 30,
      safeAmount: 18,
      mediumAmount: 9,
      funAmount: 3
    }
  });

  const odds = [-115, +120];
  const slip = await prisma.slip.create({
    data: {
      userId: user.id,
      sessionPlanId: session.id,
      title: "Demo balanced slip",
      stake: 15,
      book: "DraftKings",
      legs: {
        create: [
          {
            sport: "NBA",
            game: "LAL @ DEN",
            marketType: "Spread",
            pick: "DEN -3.5",
            oddsAmerican: odds[0],
            oddsDecimal: americanToDecimal(odds[0]),
            impliedProb: americanToProbability(odds[0])
          },
          {
            sport: "NBA",
            game: "LAL @ DEN",
            marketType: "Player Rebounds",
            pick: "Jokic 10+ rebounds",
            oddsAmerican: odds[1],
            oddsDecimal: americanToDecimal(odds[1]),
            impliedProb: americanToProbability(odds[1])
          }
        ]
      },
      result: {
        create: {
          status: "PENDING",
          returnAmount: 0
        }
      }
    }
  });

  console.log("Seeded demo user and slip:", user.email, slip.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
