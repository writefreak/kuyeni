import AdminShell from "../../../../components/admin/AdminShell";
import { AnnouncementsManager } from "../../../../components/admin/announcements-manager";
import PageHeader from "../../../../components/admin/PageHeader";
import { getAdminAnnouncementsState } from "../../../../lib/announcements";

export const dynamic = "force-dynamic";

export default async function AdminAnnouncementsPage() {
  const state = await getAdminAnnouncementsState();
  return (
    <AdminShell>
      <PageHeader
        title="Announcement"
        description="Create new announcements, feature or delete them"
      />
      <AnnouncementsManager
        initialShowBar={state.showBar}
        initialItems={state.items}
      />
    </AdminShell>
  );
}
