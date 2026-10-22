import prisma from "@/lib/prisma";
import SettingsClient from "./SettingsClient";
import { getStoreSettingsAction } from "@/app/actions/settings.actions";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getStoreSettingsAction();
  return <SettingsClient initialSettings={settings} />;
}
