"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditDay, canWriteDays, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueLateDays } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { parseDayForm } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshDays() {
  revalidatePath("/dashboard");
  revalidatePath("/days");
  revalidatePath("/week");
  revalidatePath("/late");
  revalidatePath("/on-time");
  revalidatePath("/calendar");
  revalidatePath("/admin");
  revalidatePath("/admin/days");
  revalidatePath("/admin/weeks");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/charts");
}

export async function saveDay(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteDays(actor)) redirect("/forbidden");
  const parsed = parseDayForm(formData);
  if (!parsed.ok) return parsed;
  const id = String(formData.get("id") || "");
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person on this desk." };

  const surface = String(formData.get("surface") || "desk") === "admin" ? "admin" : "desk";

  if (id) {
    const existing = await prisma.workDay.findUnique({ where: { id } });
    if (!existing) return { error: "That workday is no longer on the desk." };
    if (!canEditDay(actor, existing.userId)) redirect("/forbidden");
    if (!canEditDay(actor, ownerId)) redirect("/forbidden");
    const clash = await prisma.workDay.findFirst({
      where: { userId: ownerId, loggedOn: parsed.data.loggedOn, NOT: { id } },
    });
    if (clash) return { error: "That person already has a line on that date. Edit it instead." };
    await prisma.workDay.update({
      where: { id },
      data: { ...parsed.data, userId: ownerId },
    });
    await enqueueLateDays(ownerId, weekStartOf(parsed.data.loggedOn), actor.id);
    if (existing.userId !== ownerId || existing.loggedOn.getTime() !== parsed.data.loggedOn.getTime()) {
      await enqueueLateDays(existing.userId, weekStartOf(existing.loggedOn), actor.id);
    }
    await writeAudit(actor.id, "day.update", "WorkDay", id, `Updated the workday for ${ownerId}.`);
    refreshDays();
    redirect(surface === "admin" ? `/admin/days/${id}?saved=1` : `/days/${id}?saved=1`);
  }

  const clash = await prisma.workDay.findFirst({
    where: { userId: ownerId, loggedOn: parsed.data.loggedOn },
  });
  if (clash) return { error: "That person already has a line on that date. Edit it instead." };
  const created = await prisma.workDay.create({
    data: { ...parsed.data, userId: ownerId },
  });
  await enqueueLateDays(ownerId, weekStartOf(parsed.data.loggedOn), actor.id);
  await writeAudit(actor.id, "day.create", "WorkDay", created.id, `Logged a workday for ${ownerId}.`);
  refreshDays();
  redirect(surface === "admin" ? `/admin/days/${created.id}?saved=1` : `/days/${created.id}?saved=1`);
}

export async function deleteDay(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const existing = await prisma.workDay.findUnique({ where: { id } });
  if (!existing) redirect("/days");
  if (!canEditDay(actor, existing.userId)) redirect("/forbidden");
  const surface = String(formData.get("surface") || "desk") === "admin" ? "admin" : "desk";
  if (formData.get("confirm") !== "on") {
    redirect(surface === "admin" ? `/admin/days/${id}?error=confirm` : `/days/${id}?error=confirm`);
  }
  await prisma.workDay.delete({ where: { id } });
  await enqueueLateDays(existing.userId, weekStartOf(existing.loggedOn), actor.id);
  await writeAudit(actor.id, "day.delete", "WorkDay", id, `Removed the workday for ${existing.userId}.`);
  refreshDays();
  redirect(surface === "admin" ? "/admin/days?saved=1" : "/days?saved=1");
}
