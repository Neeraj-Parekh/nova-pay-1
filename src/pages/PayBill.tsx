import { useState, FormEvent } from "react";
import Layout from "@/components/NovaPay/Layout";
import GlassCard from "@/components/NovaPay/GlassCard";
import PageHeader from "@/components/NovaPay/PageHeader";
import FormInput from "@/components/NovaPay/FormInput";
import FormSelect from "@/components/NovaPay/FormSelect";
import GradientButton from "@/components/NovaPay/GradientButton";
import MessageDisplay from "@/components/NovaPay/MessageDisplay";

const billerOptions = [
  { value: "electricity_state", label: "⚡ Electricity - State Grid" },
  { value: "electricity_city", label: "⚡ Electricity - City Power" },
  { value: "broadband_fiber", label: "🌐 Broadband - FiberNet" },
  { value: "broadband_speed", label: "🌐 Broadband - SpeedLink" },
  { value: "water_municipal", label: "💧 Water - Municipal Supply" },
  { value: "gas_city", label: "🔥 Gas - City Gas Co." },
];

const PayBill = () => {
  const [biller, setBiller] = useState("");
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
    if (!biller) {
      setError("Please select a biller to continue");
      return;
    }

    if (!accountNumber || accountNumber.length < 6) {
      setError("Please enter a valid account number (min 6 characters)");
      return;
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (amountNum > 50000) {
      setError("Maximum bill payment limit is ₹50,000 per transaction");
      return;
    }

    // Simulate payment processing
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const billerLabel = billerOptions.find((b) => b.value === biller)?.label || biller;
      setSuccess(`Payment of ₹${amountNum.toLocaleString("en-IN")} to ${billerLabel} was successful! 🎉`);
      
      // Reset form
      setBiller("");
      setAccountNumber("");
      setAmount("");
    }, 1500);
  };

  return (
    <Layout>
      <PageHeader
        icon="💡"
        title="Pay Bills"
        subtitle="Quick and easy bill payments for all your utilities"
      />

      <div className="max-w-lg mx-auto">
        <GlassCard className="animate-fade-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Biller Selection - ID for automation */}
            <FormSelect
              id="biller"
              label="Select Biller"
              icon="🏢"
              options={billerOptions}
              value={biller}
              onChange={(e) => {
                setBiller(e.target.value);
                clearMessages();
              }}
            />

            {/* Account Number - ID for automation */}
            <FormInput
              id="accountNumber"
              label="Account / Consumer Number"
              icon="🔢"
              type="text"
              placeholder="Enter your account number"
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
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                clearMessages();
              }}
            />

            <div className="glow-divider" />

            {/* Message Display */}
            <MessageDisplay error={error} success={success} />

            {/* Pay Button - ID for automation */}
            <GradientButton
              id="payBtn"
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
                "Pay Now 💳"
              )}
            </GradientButton>
          </form>
        </GlassCard>

        {/* Info Card */}
        <div className="mt-6 text-center text-sm text-muted-foreground animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <p>🔒 All transactions are secure and encrypted</p>
          <p className="mt-1">Payments are processed instantly 24/7</p>
        </div>
      </div>
    </Layout>
  );
};

export default PayBill;
