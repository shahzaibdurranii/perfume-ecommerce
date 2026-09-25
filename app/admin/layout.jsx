import AdminShell from "./AdminShell";

export const metadata = {
  title: "Admin Dashboard — Premium Perfume Store",
  description: "Management Console for Premium Perfume Store",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return <AdminShell>{children}</AdminShell>;
}
