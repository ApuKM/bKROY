import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import { FiBriefcase, FiClock, FiCheckCircle } from "react-icons/fi";
import { Table, Chip } from "@heroui/react";
import RequestPayoutModal from "./RequestPayoutModal";
import { getWalletStats, getWithdrawalHistory } from "@/lib/api/payments";

export const metadata = {
  title: "Wallet & Earnings | bKroy",
};

export default async function SellerWalletPage() {
  const user = await getUserSession();
  if (!user || user.role !== "seller") redirect("/auth/login");

  const stats = await getWalletStats();
  console.log("stats", stats)
  const history = await getWithdrawalHistory();

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/10 bg-zinc-950 p-6 rounded-2xl">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-white">Wallet & Earnings</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Manage your platform balance and payouts.
          </p>
        </div>
        <RequestPayoutModal availableBalance={stats?.availableBalance} />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Available Balance (Primary) */}
        <div className="border border-[#0A7C6E]/30 bg-[#18181b] p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[#0A7C6E]/10 blur-[30px]" />
          <p className="text-sm font-medium text-zinc-400 mb-2">
            Available Balance
          </p>
          <h2 className="text-4xl font-bold text-[#0A7C6E]">
            ৳ {stats?.availableBalance?.toLocaleString() || 0}
          </h2>
        </div>

        {/* Pending Clearance */}
        <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 mb-2">
            <FiClock /> Processing Payouts
          </div>
          <h2 className="text-3xl font-bold text-white">
            ৳ {stats?.pendingWithdrawals?.toLocaleString() || 0}
          </h2>
        </div>

        {/* Total Lifetime Earned (Net) */}
        <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 mb-2">
            <FiBriefcase /> Net Earnings
          </div>
          <h2 className="text-3xl font-bold text-white">
            ৳ {stats?.totalEarned?.toLocaleString() || 0}
          </h2>

          {/* Transparency Breakdown */}
          <div className="mt-4 flex items-center justify-between text-xs border-t border-white/5 pt-3">
            <span className="text-zinc-500">
              Gross Sales: ৳ {stats.grossSales.toLocaleString() || 0}
            </span>
            <span className="text-red-400/80">-10% Fee</span>
          </div>
        </div>
      </div>

      {/* Withdrawal History Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white px-2">
          Payout History
        </h2>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-0">
          <Table className="w-full">
            <Table.ScrollContainer>
              <Table.Content
                aria-label="Payout history"
                className="min-w-[600px] w-full text-left"
              >
                <Table.Header className="border-b border-white/5 bg-zinc-900/50">
                  <Table.Column isRowHeader className="py-4 px-4 text-xs font-semibold text-zinc-400">
                    DATE
                  </Table.Column>
                  <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400">
                    AMOUNT
                  </Table.Column>
                  <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400">
                    METHOD
                  </Table.Column>
                  <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400">
                    STATUS
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {history.length === 0 ? (
                    <Table.Row>
                      <Table.Cell
                        colSpan={4}
                        className="py-12 text-center text-zinc-500"
                      >
                        No withdrawal requests yet.
                      </Table.Cell>
                    </Table.Row>
                  ) : (
                    history.map((req) => (
                      <Table.Row
                        key={req._id}
                        className="border-b border-white/5 last:border-none"
                      >
                        <Table.Cell className="px-4 py-4 text-sm text-zinc-300">
                          {new Date(req.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </Table.Cell>
                        <Table.Cell className="px-4 py-4 text-sm font-bold text-white">
                          ৳ {req.amount.toLocaleString()}
                        </Table.Cell>
                        <Table.Cell className="px-4 py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-medium text-zinc-200 capitalize">
                              {req.method}
                            </span>
                            <span className="text-xs text-zinc-500">
                              {req.accountDetails}
                            </span>
                          </div>
                        </Table.Cell>
                        <Table.Cell className="px-4 py-4">
                          <Chip
                            size="sm"
                            color={
                              req.status === "Completed"
                                ? "success"
                                : req.status === "Pending"
                                  ? "warning"
                                  : "danger"
                            }
                            variant="flat"
                            className="border-none"
                          >
                            {req.status}
                          </Chip>
                        </Table.Cell>
                      </Table.Row>
                    ))
                  )}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      </div>
    </div>
  );
}
