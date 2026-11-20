"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, Sparkles, Check, CreditCard, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const RECHARGE_PLANS = [
  { amount: 100, extra: 0, tag: "Basic" },
  { amount: 250, extra: 25, tag: "+10% Extra" },
  { amount: 500, extra: 100, tag: "+20% Extra (Popular)", popular: true },
  { amount: 1000, extra: 300, tag: "+30% Extra (Best Value)" },
  { amount: 2000, extra: 800, tag: "+40% Extra" },
];

export default function WalletRechargeModal() {
  const { isRechargeModalOpen, closeRechargeModal, walletBalance, addMoneyToWallet } = useAuth();
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isRechargeModalOpen) return null;

  const currentPlan = RECHARGE_PLANS.find((p) => p.amount === selectedAmount);
  const extraBonus = currentPlan ? currentPlan.extra : 0;
  const effectiveAmount = customAmount ? Number(customAmount) : selectedAmount;
  const totalCredited = effectiveAmount + extraBonus;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (effectiveAmount <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      addMoneyToWallet(totalCredited);
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        closeRechargeModal();
      }, 1500);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeRechargeModal}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-surface-elevated/95 border border-primary/30 rounded-3xl p-5 sm:p-8 shadow-[0_0_50px_rgba(229,133,59,0.25)] text-foreground overflow-y-auto max-h-[92vh] z-10"
        >
          {/* Close button */}
          <button
            onClick={closeRechargeModal}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Current balance card */}
          <div className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-white/10 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-text-secondary">Current Balance</p>
                <p className="text-xl font-bold text-white">₹{walletBalance}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-[11px] text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
                <Sparkles className="w-3 h-3" />
                100% Safe & Secure
              </span>
            </div>
          </div>

          <h4 className="font-serif text-xl text-white mb-2">Recharge Wallet</h4>
          <p className="text-xs text-text-secondary mb-4">
            Select an amount to recharge and get instant extra bonus credits for live chat & calls.
          </p>

          {isSuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
                <Check className="w-7 h-7" />
              </div>
              <h5 className="text-lg font-semibold text-white">Recharge Successful!</h5>
              <p className="text-sm text-text-secondary">₹{totalCredited} has been added to your wallet.</p>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-5">
              {/* Preset Cards */}
              <div className="grid grid-cols-3 gap-2.5">
                {RECHARGE_PLANS.map((plan) => {
                  const isSelected = selectedAmount === plan.amount && !customAmount;
                  return (
                    <button
                      key={plan.amount}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(plan.amount);
                        setCustomAmount("");
                      }}
                      className={`relative p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(229,133,59,0.3)]"
                          : "bg-surface border-white/10 hover:border-white/20"
                      }`}
                    >
                      {plan.popular && (
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-accent text-background text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">
                          Popular
                        </span>
                      )}
                      <span className="text-base font-bold text-white">₹{plan.amount}</span>
                      <span className="text-[10px] text-accent mt-1 leading-tight">{plan.tag}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom amount */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
                  Or enter custom amount (₹)
                </label>
                <input
                  type="number"
                  min="50"
                  max="50000"
                  placeholder="Enter amount (min ₹50)"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                  }}
                  className="w-full px-4 py-2.5 bg-surface border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-primary"
                />
              </div>

              {/* Summary */}
              <div className="p-3 bg-surface/50 rounded-xl border border-white/5 space-y-1.5 text-xs">
                <div className="flex justify-between text-text-secondary">
                  <span>Recharge Amount</span>
                  <span>₹{effectiveAmount}</span>
                </div>
                {extraBonus > 0 && (
                  <div className="flex justify-between text-accent font-medium">
                    <span>Bonus Credits</span>
                    <span>+₹{extraBonus}</span>
                  </div>
                )}
                <div className="border-t border-white/10 pt-1.5 flex justify-between font-bold text-white text-sm">
                  <span>Total Wallet Credit</span>
                  <span className="text-primary">₹{totalCredited}</span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={isProcessing || effectiveAmount <= 0}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-xl text-sm shadow-[0_0_20px_rgba(229,133,59,0.3)] hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <CreditCard className="w-4 h-4" />
                <span>{isProcessing ? "Processing Payment..." : `Proceed to Pay ₹${effectiveAmount}`}</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-text-secondary">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>UPI, Cards, NetBanking, Paytm & GPay supported</span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
