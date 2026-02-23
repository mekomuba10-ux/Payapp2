-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Profile" (
    "userId" TEXT NOT NULL PRIMARY KEY,
    "bankroll" REAL NOT NULL,
    "riskProfile" TEXT NOT NULL DEFAULT 'BALANCED',
    "unitPercent" REAL NOT NULL,
    "maxUnits" INTEGER NOT NULL,
    "dailyLimit" REAL,
    "responsibleMode" BOOLEAN NOT NULL DEFAULT true,
    "cooldownReminders" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "SessionPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "plannedSpend" REAL NOT NULL,
    "safeAmount" REAL NOT NULL,
    "mediumAmount" REAL NOT NULL,
    "funAmount" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SessionPlan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "Slip" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "sessionPlanId" TEXT,
    "title" TEXT,
    "stake" REAL NOT NULL,
    "book" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Slip_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Slip_sessionPlanId_fkey" FOREIGN KEY ("sessionPlanId") REFERENCES "SessionPlan" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "SlipLeg" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slipId" TEXT NOT NULL,
    "sport" TEXT NOT NULL,
    "game" TEXT NOT NULL,
    "marketType" TEXT NOT NULL,
    "pick" TEXT NOT NULL,
    "oddsAmerican" INTEGER,
    "oddsDecimal" REAL NOT NULL,
    "impliedProb" REAL NOT NULL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SlipLeg_slipId_fkey" FOREIGN KEY ("slipId") REFERENCES "Slip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "BetResult" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slipId" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "returnAmount" REAL NOT NULL,
    "settledAt" DATETIME,
    CONSTRAINT "BetResult_slipId_fkey" FOREIGN KEY ("slipId") REFERENCES "Slip" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "BetResult_slipId_key" ON "BetResult"("slipId");
