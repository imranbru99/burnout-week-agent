import bcrypt from "bcryptjs";
import { addDays, isoDate, weekStartOf } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { processDueJobs } from "../src/lib/jobs";
import { BOUNDARY, DEFAULT_STOP, lateLine, summarizeDays, WORKED_EXAMPLE } from "../src/lib/late";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.deskNote.deleteMany();
  await prisma.weekFile.deleteMany();
  await prisma.workDay.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = await Promise.all(PERMISSIONS.map((item) => prisma.permission.create({ data: item })));
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Late Desk install, including roles, account deletion, and the lateEnabled flag.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Stop desk. Edit workdays, run LATE_DAYS, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal desk. Log your own workload score and late mark, and read your own week file.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@latedesk.test",
      passwordHash: adminHash,
      name: "Mira Solano",
      phone: "555-0184",
      address: "12 Wharf Lane, Amber Quay",
      stopTime: DEFAULT_STOP,
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@latedesk.test",
      passwordHash: staffHash,
      name: "Owen Briggs",
      phone: "555-0190",
      address: "4 Lamp Street, Amber Quay",
      stopTime: DEFAULT_STOP,
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@latedesk.test",
      passwordHash: userHash,
      name: "Leah Okonkwo",
      phone: "555-0116",
      address: "27 Cedar Stair, Amber Quay",
      stopTime: DEFAULT_STOP,
      roleId: userRole.id,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Late Desk" },
      { key: "supportEmail", value: "hello@latedesk.test" },
      { key: "deskName", value: "Stop desk" },
      { key: "lateEnabled", value: "true" },
    ],
  });

  const summary = summarizeDays(WORKED_EXAMPLE.map((day) => ({ score: day.score, late: day.late })));
  if (!summary) throw new Error("The worked example produced no summary.");
  if (summary.average.toFixed(1) !== "7.0") {
    throw new Error(`Five scores must average 7.0. Computed ${summary.average.toFixed(1)}.`);
  }
  if (summary.lateCount !== 3) throw new Error(`Expected 3 late days, got ${summary.lateCount}.`);
  if (summary.dayCount !== 5) throw new Error("The worked example must be five weekdays.");
  if (summary.line !== lateLine(3)) throw new Error("The filed line did not name 3 days.");
  if (member.stopTime !== "18:00") throw new Error("Seed stop time must be 18:00.");

  const monday = weekStartOf(new Date());
  for (const [offset, line] of WORKED_EXAMPLE.entries()) {
    const loggedOn = addDays(monday, offset);
    if (loggedOn.getDay() !== offset + 1) throw new Error("Worked example offsets must land on Monday through Friday.");
    await prisma.workDay.create({
      data: {
        userId: member.id,
        score: line.score,
        late: line.late,
        note: line.note,
        loggedOn,
      },
    });
  }

  await prisma.job.create({
    data: {
      type: "LATE_DAYS",
      payload: JSON.stringify({ userId: member.id, weekStart: isoDate(monday) }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await processDueJobs();

  const file = await prisma.weekFile.findUnique({
    where: { userId_weekStart: { userId: member.id, weekStart: monday } },
  });
  if (!file) throw new Error("Seed expected a week file for Leah Okonkwo.");
  if (file.averageScore.toFixed(1) !== "7.0") throw new Error(`Expected average 7.0, got ${file.averageScore}.`);
  if (file.lateCount !== 3) throw new Error(`Expected late count 3, got ${file.lateCount}.`);
  if (file.dayCount !== 5) throw new Error(`Expected 5 weekdays, got ${file.dayCount}.`);
  if (file.stopTime !== "18:00") throw new Error("Filed stop time must be 18:00.");
  if (!file.passed) throw new Error("Three late days must be marked passed.");
  if (!file.detail.includes("The stop time you set was passed on 3 days.")) {
    throw new Error("Week file must name 3 days.");
  }
  if (!file.detail.includes("7.0")) throw new Error("Week file must show the average 7.0.");
  if (!file.detail.includes(BOUNDARY)) throw new Error("Week file must keep the product boundary.");

  const flag = await prisma.setting.findUnique({ where: { key: "lateEnabled" } });
  if (flag?.value !== "true") throw new Error("lateEnabled should be on after seed.");

  const job = await prisma.job.findFirst({
    where: { type: "LATE_DAYS", status: "completed", payload: { contains: member.id } },
  });
  if (!job?.result.includes("The stop time you set was passed on 3 days.") || !job.result.includes("7.0")) {
    throw new Error("LATE_DAYS result did not file the sentence or the average.");
  }

  const note = await prisma.notification.findFirst({ where: { userId: member.id } });
  if (!note?.body.includes("The stop time you set was passed on 3 days.")) {
    throw new Error("The week notice should name 3 days.");
  }
  if (!note.body.includes(BOUNDARY)) throw new Error("The week notice should keep the product boundary.");

  await prisma.blogPost.create({
    data: {
      slug: "five-scores-average-seven",
      title: "Five scores average 7.0",
      excerpt: "The demonstration week adds 8, 7, 6, 9, and 5, then divides by five.",
      authorName: "Mira Solano",
      published: true,
      publishedAt: addDays(monday, -10),
      content: article([
        "Late Desk treats a week as Monday through Friday for the row, and Monday through Sunday for the span the job reads. Only workdays are stored. A blank weekday is left out of the average. It is not written down as zero.",
        "Leah Okonkwo's demonstration week uses the scores 8, 7, 6, 9, and 5. The score total is 35. Divided by 5, that is 7 exactly, which the week file keeps as 7.0.",
        "Rounding happens only on the average, and only to one decimal. These five numbers need no rounding. A week of 8 and 7 would be 7.5. A single day does not become an average of a whole week.",
        `${BOUNDARY} The 7.0 describes the scores that were typed. It does not describe the person.`,
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "the-sentence-that-names-three-days",
      title: "The sentence that names three days",
      excerpt: "Yes, yes, no, yes, no is three late days. The file says so in one sentence.",
      authorName: "Mira Solano",
      published: true,
      publishedAt: addDays(monday, -6),
      content: article([
        "LATE_DAYS counts the workdays marked yes. The demonstration marks are yes, yes, no, yes, and no. That is three. Three meets the line of three or more.",
        `The filed sentence is exact: ${lateLine(3)} A week with two yes marks would instead say: ${lateLine(2)} The switch is the count, not the scores.`,
        "A workload of 9 on an on-time day does not add to the late count. A workload of 5 on a late day does. The amber cells on the week row follow the yes marks: Monday, Tuesday, and Thursday in the demonstration.",
        "The sentence names the number of days. It does not name a condition, and it does not tell you what to do next. You can read it on the week page, in the notice, and in the week CSV.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "a-stop-time-is-a-clock-you-set",
      title: "A stop time is a clock you set",
      excerpt: "18:00 is the seeded clock. The yes or no is what you record against it.",
      authorName: "Mira Solano",
      published: true,
      publishedAt: addDays(monday, -3),
      content: article([
        "The stop time lives on the account, written as HH:MM. Leah's desk, and the other seeded accounts, use 18:00. A new registration starts at the same clock. You can change it on the profile.",
        "Changing the clock does not reopen old days. Each workday already stores its own yes or no. The week file copies the stop time that was set when LATE_DAYS ran, so the filed line and the clock sit together.",
        "The desk does not read a clock-out stamp and decide for you. You answer the question. If you closed the laptop at 17:50, the answer is no. If the proofs kept you until 19:05, the answer is yes.",
        "Staff can correct a mark if you ask them to. They cannot change who holds which role, and they cannot delete the account.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "the-lateenabled-flag",
      title: "The lateEnabled flag",
      excerpt: "The flag decides whether LATE_DAYS may write a week file.",
      authorName: "Mira Solano",
      published: false,
      publishedAt: addDays(monday, -1),
      content: article([
        "lateEnabled is a setting on the install, stored as true or false. Admins and staff who can edit settings turn it from the admin desk. The public site does not show a switch.",
        "When the flag is on, LATE_DAYS writes or updates the week file. It also removes a file if that week no longer has any workdays. When the flag is off, the job writes an audit line that says the week was skipped. It does not write a new file and it does not delete the one already stored.",
        "The week page still shows the live average from the days themselves. The flag controls filing, not the sum. Turn the flag back on and run the queue when you want the stored file to catch up.",
        "The seeded install leaves lateEnabled on, so Leah Okonkwo's five weekdays are already filed at 7.0 with the sentence that names 3 days.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Jonah Hale",
        role: "Night editor",
        quote: "I set 18:00 and answer yes or no. The week row shows the amber cells without telling me what the week means.",
        sortOrder: 1,
      },
      {
        name: "Priya Nand",
        role: "Studio manager",
        quote: "Three late days files one sentence. It names the count. It does not name a condition.",
        sortOrder: 2,
      },
      {
        name: "Ellis Ward",
        role: "Freelance designer",
        quote: "Staff can run LATE_DAYS. They cannot delete my account or change who holds which role.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Lamp",
        price: "£0",
        period: "on this machine",
        description: "One person, one stop time, and a week row.",
        features: "Score from 1 to 10 and a yes or no\nOwn week file when LATE_DAYS runs\nCSV of your days\nDark and light desk",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Wharf",
        price: "£16",
        period: "per month, local install",
        description: "A shared desk with a staff seat that can review days and run the queue.",
        features: "Staff seat without role edits or account deletion\nWeek files for every person\nAdmin button for the job queue\nIn-app notice when a week is filed",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Quay",
        price: "£40",
        period: "per month, local install",
        description: "The full install: roles, audit, journal, and the lateEnabled flag.",
        features: "Private SQLite file on your machine\nAudit log and role matrix\nlateEnabled flag\nJournal and media register\nNo payment captured in the app",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Stop mark",
        path: "/brand/stop-mark.svg",
        mime: "image/svg+xml",
        note: "Five bars. Amber marks the three demonstration days that passed 18:00.",
      },
      {
        name: "Wordmark",
        path: "/brand/wordmark.svg",
        mime: "image/svg+xml",
        note: "Late Desk in a serif with an amber rule under the second word.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Jonah Hale",
      email: "jonah.hale@amberquay.test",
      subject: "Does three late days mean something is wrong?",
      message:
        "The demonstration week files a sentence about 3 days and an average of 7.0. I want to confirm that the sentence only counts yes marks, and that it is not a diagnosis.",
    },
  });

  await prisma.deskNote.create({
    data: {
      title: "Demonstration week",
      body: "Leah Okonkwo, stop time 18:00. Late yes, yes, no, yes, no. Scores 8, 7, 6, 9, 5. Average 7.0. The filed line names 3 days.",
      authorId: admin.id,
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.complete",
      entity: "WeekFile",
      detail: `Seeded the week of ${isoDate(monday)} for Leah Okonkwo. Stop time 18:00. Average 7.0. ${lateLine(3)} ${BOUNDARY}`,
    },
  });

  console.log(`Late Desk seed complete. Stop time 18:00. Average 7.0. Late days 3. lateEnabled=true.`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
