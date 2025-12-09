import { useState, FormEvent } from "react";
import Layout from "@/components/NovaPay/Layout";
import GlassCard from "@/components/NovaPay/GlassCard";
import PageHeader from "@/components/NovaPay/PageHeader";
import FormInput from "@/components/NovaPay/FormInput";
import GradientButton from "@/components/NovaPay/GradientButton";
import MessageDisplay from "@/components/NovaPay/MessageDisplay";

const BuyGold = () => {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulated gold price
  const goldPricePerGram = 6300;
  const currentHoldings = 12.5;

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const calculateGoldGrams = (rupees: number) => {
    return (rupees / goldPricePerGram).toFixed(4);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    clearMessages();

    const amountNum = parseFloat(amount);
    
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (amountNum < 100) {
      setError("Minimum investment is ₹100");
      return;
    }

    if (amountNum > 500000) {
      setError("Maximum single purchase limit is ₹5,00,000");
      return;
    }

    // Simulate gold purchase
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const goldGrams = calculateGoldGrams(amountNum);
      setSuccess(`Successfully purchased ${goldGrams}g of digital gold for ₹${amountNum.toLocaleString("en-IN")}! ✨`);
      setAmount("");
    }, 1800);
  };

  const quickAmounts = [100, 500, 1000, 5000, 10000];

  return (
    <Layout>
      <PageHeader
        icon="✨"
        title="Buy Digital Gold"
        subtitle="Start your gold investment journey from just ₹100"
      />

      <div className="max-w-lg mx-auto">
        {/* Gold Price Card */}
        <GlassCard hover className="mb-6 animate-fade-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Live Gold Price</p>
              <p className="text-2xl font-bold text-primary glow-text">
                ₹{goldPricePerGram.toLocaleString("en-IN")}/g
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Your Holdings</p>
              <p className="text-xl font-semibold">{currentHoldings}g</p>
              <p className="text-xs text-muted-foreground">
                ≈ ₹{(currentHoldings * goldPricePerGram).toLocaleString("en-IN")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs text-success">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span>Market Open • Updated just now</span>
          </div>
        </GlassCard>

        {/* Buy Form */}
        <GlassCard className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Amount Input - ID for automation */}
            <FormInput
              id="amount"
              label="Investment Amount"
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

            {/* Gold Preview */}
            {amount && parseFloat(amount) >= 100 && (
              <div className="p-4 rounded-lg bg-accent/30 border border-primary/20 animate-scale-in">
                <p className="text-sm text-muted-foreground">You will receive:</p>
                <p className="text-xl font-bold text-primary">
                  {calculateGoldGrams(parseFloat(amount))}g of 24K Gold ✨
                </p>
              </div>
            )}

            {/* Quick Amount Buttons */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Quick invest:</p>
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

            {/* Buy Button - ID for automation */}
            <GradientButton
              id="buyGoldBtn"
              type="submit"
              fullWidth
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  Processing...
                </span>
              ) : (
                "Buy Gold Now ✨"
              )}
            </GradientButton>
          </form>
        </GlassCard>

        {/* Benefits */}
        <div className="mt-6 grid grid-cols-3 gap-3 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <GlassCard className="text-center p-4">
            <p className="text-2xl mb-1">🔐</p>
            <p className="text-xs font-medium">99.99% Pure</p>
          </GlassCard>
          <GlassCard className="text-center p-4">
            <p className="text-2xl mb-1">🏦</p>
            <p className="text-xs font-medium">Insured</p>
          </GlassCard>
          <GlassCard className="text-center p-4">
            <p className="text-2xl mb-1">🚚</p>
            <p className="text-xs font-medium">Delivery</p>
          </GlassCard>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground animate-fade-up" style={{ animationDelay: "0.4s" }}>
          💡 Tip: Gold is a great way to diversify your savings
        </p>
      </div>
    </Layout>
  );
};

export default BuyGold;
