import { Link } from "react-router-dom";
import Layout from "@/components/NovaPay/Layout";
import GlassCard from "@/components/NovaPay/GlassCard";
import PageHeader from "@/components/NovaPay/PageHeader";
import GradientButton from "@/components/NovaPay/GradientButton";

const Dashboard = () => {
  const accountBalance = 24850.75;
  const goldHoldings = 12.5;
  
  const quickActions = [
    { path: "/pay-bill", icon: "💡", label: "Pay Bill", desc: "Electricity, Broadband & more" },
    { path: "/transfer", icon: "💸", label: "Transfer", desc: "Send money instantly" },
    { path: "/buy-gold", icon: "✨", label: "Buy Gold", desc: "Start from ₹100" },
  ];

  const recentTransactions = [
    { id: 1, type: "Bill Payment", desc: "Electricity - State Grid", amount: -1250, date: "Today" },
    { id: 2, type: "Transfer", desc: "To @sarah_doe", amount: -5000, date: "Yesterday" },
    { id: 3, type: "Gold Purchase", desc: "Digital Gold 0.5g", amount: -3150, date: "2 days ago" },
    { id: 4, type: "Received", desc: "From @john_pay", amount: 15000, date: "3 days ago" },
  ];

  return (
    <Layout>
      <PageHeader
        title="Welcome back! 👋"
        subtitle="Here's what's happening with your money today"
      />

      {/* Account Overview Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <GlassCard hover className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
              <p className="text-3xl font-bold tracking-tight">
                ₹{accountBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="text-3xl">💳</div>
          </div>
          <div className="glow-divider my-4" />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>Account Active</span>
          </div>
        </GlassCard>

        <GlassCard hover className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Gold Holdings</p>
              <p className="text-3xl font-bold tracking-tight">
                {goldHoldings}g
              </p>
            </div>
            <div className="text-3xl">✨</div>
          </div>
          <div className="glow-divider my-4" />
          <div className="text-sm text-muted-foreground">
            Current value: ₹{(goldHoldings * 6300).toLocaleString("en-IN")}
          </div>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {quickActions.map((action, index) => (
          <Link key={action.path} to={action.path}>
            <GlassCard 
              hover 
              className="text-center animate-fade-up cursor-pointer"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{action.icon}</div>
              <h3 className="font-semibold mb-1">{action.label}</h3>
              <p className="text-sm text-muted-foreground">{action.desc}</p>
            </GlassCard>
          </Link>
        ))}
      </div>

      {/* Recent Transactions */}
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
      <GlassCard className="animate-fade-up" style={{ animationDelay: "0.6s" }}>
        <div className="space-y-4">
          {recentTransactions.map((tx, index) => (
            <div key={tx.id}>
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.amount > 0 ? "bg-success/20 text-success" : "bg-primary/20 text-primary"
                  }`}>
                    {tx.amount > 0 ? "↓" : "↑"}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{tx.type}</p>
                    <p className="text-xs text-muted-foreground">{tx.desc}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${tx.amount > 0 ? "text-success" : ""}`}>
                    {tx.amount > 0 ? "+" : ""}₹{Math.abs(tx.amount).toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-muted-foreground">{tx.date}</p>
                </div>
              </div>
              {index < recentTransactions.length - 1 && (
                <div className="glow-divider opacity-30" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border/50 text-center">
          <GradientButton variant="secondary">
            View All Transactions →
          </GradientButton>
        </div>
      </GlassCard>
    </Layout>
  );
};

export default Dashboard;
