import { useState, FormEvent } from "react";
import Layout from "@/components/NovaPay/Layout";
import GlassCard from "@/components/NovaPay/GlassCard";
import PageHeader from "@/components/NovaPay/PageHeader";
import FormInput from "@/components/NovaPay/FormInput";
import GradientButton from "@/components/NovaPay/GradientButton";
import MessageDisplay from "@/components/NovaPay/MessageDisplay";

const Transfer = () => {
  const [recipient, setRecipient] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    clearMessages();

    // Validation
    if (!recipient || recipient.length < 2) {
      setError("Please enter recipient name (min 2 characters)");
      return;
    }

    if (!accountNumber || accountNumber.length < 8) {
      setError("Please enter a valid account number (min 8 digits)");
      return;
    }

    if (!/^\d+$/.test(accountNumber)) {
      setError("Account number should contain only digits");
      return;
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (amountNum < 100) {
      setError("Minimum transfer amount is ₹100");
      return;
    }

    if (amountNum > 100000) {
      setError("Maximum transfer limit is ₹1,00,000 per transaction");
      return;
    }

    // Simulate transfer processing
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(`Successfully transferred ₹${amountNum.toLocaleString("en-IN")} to ${recipient}! 🚀`);
      
      // Reset form
      setRecipient("");
      setAccountNumber("");
      setAmount("");
    }, 2000);
  };

  const quickAmounts = [500, 1000, 2000, 5000];

  return (
    <Layout>
      <PageHeader
        icon="💸"
        title="Send Money"
        subtitle="Transfer funds instantly to anyone, anywhere"
      />

      <div className="max-w-lg mx-auto">
        <GlassCard className="animate-fade-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Recipient Name - ID for automation */}
            <FormInput
              id="recipient"
              label="Recipient Name"
              icon="👤"
              type="text"
              placeholder="Enter recipient's name"
              value={recipient}
              onChange={(e) => {
                setRecipient(e.target.value);
                clearMessages();
              }}
            />

            {/* Account Number - ID for automation */}
            <FormInput
              id="accountNumber"
              label="Account Number"
              icon="🏦"
              type="text"
              placeholder="Enter account number"
              value={accountNumber}
              onChange={(e) => {
                setAccountNumber(e.target.value);
                clearMessages();
              }}
            />

            {/* Amount - ID for automation */}
            <FormInput
              id="amount"
              label="Amount"
              icon="💰"
              type="number"
              placeholder="Enter amount in ₹"
              min="100"
              step="1"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearMessages();
              }}
            />

            {/* Quick Amount Buttons */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Quick select:</p>
              <div className="flex gap-2 flex-wrap">
                {quickAmounts.map((quickAmount) => (
                  <button
                    key={quickAmount}
                    type="button"
                    onClick={() => {
                      setAmount(quickAmount.toString());
                      clearMessages();
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-secondary/50 border border-border hover:border-primary/30 hover:bg-accent/50 transition-all"
                  >
                    ₹{quickAmount.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>

            <div className="glow-divider" />

            {/* Message Display */}
            <MessageDisplay error={error} success={success} />

            {/* Transfer Button - ID for automation */}
            <GradientButton
              id="transferBtn"
              type="submit"
              fullWidth
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Transferring...
                </span>
              ) : (
                "Transfer Now 🚀"
              )}
            </GradientButton>
          </form>
        </GlassCard>

        {/* Transfer Info */}
        <div className="mt-6 grid grid-cols-2 gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <GlassCard className="text-center p-4">
            <p className="text-2xl mb-1">⚡</p>
            <p className="text-sm font-medium">Instant</p>
            <p className="text-xs text-muted-foreground">24/7 transfers</p>
          </GlassCard>
          <GlassCard className="text-center p-4">
            <p className="text-2xl mb-1">🔒</p>
            <p className="text-sm font-medium">Secure</p>
            <p className="text-xs text-muted-foreground">Bank-grade security</p>
          </GlassCard>
        </div>
      </div>
    </Layout>
  );
};

export default Transfer;
