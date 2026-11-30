"use strict";

// Rates use decimals. Coupon, yield and frequency share the same time convention.
const FinanceModels = {
  annuityFactor(rate, periods) {
    return rate === 0 ? periods : -Math.expm1(-periods * Math.log1p(rate)) / rate;
  },
  bond(face, coupon, years, yieldRate, frequency = 1) {
    const periods = years * frequency;
    const rate = yieldRate / frequency;
    const coupons = face * coupon / frequency * this.annuityFactor(rate, periods);
    const principal = face * (1 + rate) ** -periods;
    return { coupons, principal, price: coupons + principal, periods, rate };
  },
  yield(price, face, coupon, years, frequency = 1) {
    let lower = -0.5;
    let upper = 1;
    for (let i = 0; i < 100; i++) {
      const midpoint = (lower + upper) / 2;
      if (this.bond(face, coupon, years, midpoint, frequency).price > price) lower = midpoint;
      else upper = midpoint;
    }
    return (lower + upper) / 2;
  },
  dividends(first, earlyGrowth, years, lateGrowth, required) {
    const flows = Array.from({ length: years }, (_, i) => first * (1 + earlyGrowth) ** i);
    const early = flows.reduce((sum, cash, i) => sum + cash / (1 + required) ** (i + 1), 0);
    if (required <= lateGrowth) return { flows, early, terminal: null, present: null, value: null };
    const next = flows[years - 1] * (1 + lateGrowth);
    const terminal = next / (required - lateGrowth);
    const present = terminal / (1 + required) ** years;
    return { flows, next, early, terminal, present, value: early + present };
  },
  wacc(years, price, tax) {
    const debt = this.bond(120, .15, years, .08).price;
    const equity = 300 * price;
    const preferred = 56;
    const total = debt + equity + preferred;
    const amounts = [debt, equity, preferred];
    const costs = [.08 * (1 - tax), .05 + 1.4 * .12, 10 / 56];
    const weights = amounts.map(value => value / total);
    const contributions = weights.map((weight, i) => weight * costs[i]);
    return { debt, equity, preferred, total, costs, weights, contributions, rate: contributions.reduce((a,b) => a+b, 0) };
  },
  capitalMM(debt, taxed) {
    const tax = taxed ? .3 : 0;
    const unlevered = 2000 * (1 - tax) / .15;
    const shield = tax * debt;
    const value = unlevered + shield;
    const equity = value - debt;
    const re = .15 + debt / equity * (.15 - .10) * (1 - tax);
    const wacc = debt / value * .10 * (1 - tax) + equity / value * re;
    const interest = .10 * debt;
    const income = (2000 - interest) * (1 - tax);
    return { tax, unlevered, shield, value, equity, re, wacc, interest, income, total: interest + income };
  }
};
globalThis.FinanceModels = FinanceModels;
if (typeof module !== "undefined") module.exports = FinanceModels;
