"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, Check, CreditCard, ShieldCheck } from "lucide-react";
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
          className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-2xl text-slate-900 overflow-y-auto max-h-[92vh] z-10"
        >
          {/* Close button */}
          <button
            onClick={closeRechargeModal}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Current balance card */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-700">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-500">Current Balance</p>
                <p className="text-xl font-bold text-slate-900">₹{walletBalance}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                100% Safe & Secure
              </span>
            </div>
          </div>

          <h4 className="font-serif text-xl text-slate-900 font-bold mb-2">Recharge Wallet</h4>
          <p className="text-xs text-slate-600 mb-4">
            Select an amount to recharge and get instant extra bonus credits for live chat & calls.
          </p>

          {isSuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-300">
                <Check className="w-7 h-7" />
              </div>
              <h5 className="text-lg font-bold text-slate-900">Recharge Successful!</h5>
              <p className="text-sm text-slate-600">₹{totalCredited} has been added to your wallet.</p>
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
                      className={`relative h-20 p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? "bg-amber-50 border-amber-500 shadow-sm"
                          : "bg-slate-50 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {plan.popular && (
                        <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase shadow-sm">
                          Popular
                        </span>
                      )}
                      <span className="text-base font-bold text-slate-900">₹{plan.amount}</span>
                      <span className="text-[10px] text-amber-700 font-medium mt-1 leading-tight">{plan.tag}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom amount */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-600 mb-1.5 font-semibold">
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
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
                />
              </div>

              {/* Summary */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Recharge Amount</span>
                  <span className="font-semibold text-slate-900">₹{effectiveAmount}</span>
                </div>
                {extraBonus > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Bonus Credits</span>
                    <span>+₹{extraBonus}</span>
                  </div>
                )}
                <div className="border-t border-slate-200 pt-1.5 flex justify-between font-bold text-slate-900 text-sm">
                  <span>Total Wallet Credit</span>
                  <span className="text-amber-600">₹{totalCredited}</span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={isProcessing || effectiveAmount <= 0}
                className="w-full h-12 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold rounded-xl text-sm shadow-md active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <CreditCard className="w-4 h-4" />
                <span>{isProcessing ? "Processing Payment..." : `Proceed to Pay ₹${effectiveAmount}`}</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>UPI, Cards, NetBanking, Paytm & GPay supported</span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
