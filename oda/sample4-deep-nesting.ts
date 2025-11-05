export interface Invoice {
  id: number;
  customerId: number;
  amount: number;
  dueDate: string;
  isPaid: boolean;
  items: Array<{
    productId: number;
    quantity: number;
    unitPrice: number;
  }>;
  discount?: {
    type: "percentage" | "fixed";
    value: number;
    expiryDate: string;
  };
  customer?: {
    type: "individual" | "corporate";
    creditRating: number;
    membershipLevel: "bronze" | "silver" | "gold" | "platinum";
  };
}

export class InvoiceProcessor {
  calculateFinalAmount(invoice: Invoice): number {
    let finalAmount = 0;

    if (invoice.items && invoice.items.length > 0) {
      for (let i = 0; i < invoice.items.length; i++) {
        if (invoice.items[i].quantity > 0) {
          if (invoice.items[i].unitPrice > 0) {
            const itemTotal =
              invoice.items[i].quantity * invoice.items[i].unitPrice;
            if (invoice.discount) {
              if (new Date(invoice.discount.expiryDate) > new Date()) {
                if (invoice.discount.type === "percentage") {
                  if (
                    invoice.discount.value > 0 &&
                    invoice.discount.value <= 100
                  ) {
                    const discountedAmount =
                      itemTotal * (1 - invoice.discount.value / 100);
                    if (invoice.customer) {
                      if (invoice.customer.type === "corporate") {
                        if (invoice.customer.creditRating >= 80) {
                          if (invoice.customer.membershipLevel === "platinum") {
                            finalAmount += discountedAmount * 0.9;
                          } else if (
                            invoice.customer.membershipLevel === "gold"
                          ) {
                            finalAmount += discountedAmount * 0.95;
                          } else {
                            finalAmount += discountedAmount;
                          }
                        } else {
                          finalAmount += discountedAmount;
                        }
                      } else {
                        finalAmount += discountedAmount;
                      }
                    } else {
                      finalAmount += discountedAmount;
                    }
                  } else {
                    finalAmount += itemTotal;
                  }
                } else if (invoice.discount.type === "fixed") {
                  const discountedAmount = itemTotal - invoice.discount.value;
                  if (discountedAmount > 0) {
                    if (invoice.customer) {
                      if (invoice.customer.membershipLevel === "platinum") {
                        finalAmount += discountedAmount * 0.9;
                      } else {
                        finalAmount += discountedAmount;
                      }
                    } else {
                      finalAmount += discountedAmount;
                    }
                  }
                } else {
                  finalAmount += itemTotal;
                }
              } else {
                finalAmount += itemTotal;
              }
            } else {
              finalAmount += itemTotal;
            }
          }
        }
      }
    }

    return finalAmount;
  }

  determinePaymentStatus(invoice: Invoice): string {
    if (invoice.isPaid) {
      return "支払済";
    } else {
      const today = new Date();
      const dueDate = new Date(invoice.dueDate);
      if (today > dueDate) {
        const daysOverdue = Math.floor(
          (today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (daysOverdue > 30) {
          if (invoice.customer) {
            if (invoice.customer.creditRating < 50) {
              if (invoice.amount > 100000) {
                return "重度延滞・法的措置検討";
              } else {
                return "重度延滞・督促強化";
              }
            } else {
              if (invoice.amount > 500000) {
                return "延滞・支払計画要相談";
              } else {
                return "延滞・督促中";
              }
            }
          } else {
            return "延滞・顧客情報なし";
          }
        } else if (daysOverdue > 14) {
          if (invoice.customer) {
            if (
              invoice.customer.membershipLevel === "platinum" ||
              invoice.customer.membershipLevel === "gold"
            ) {
              return "軽度延滞・リマインダー送信";
            } else {
              return "軽度延滞・督促中";
            }
          } else {
            return "軽度延滞";
          }
        } else {
          return "期限超過・初回通知";
        }
      } else {
        const daysUntilDue = Math.floor(
          (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (daysUntilDue <= 3) {
          if (invoice.amount > 100000) {
            if (invoice.customer) {
              if (invoice.customer.type === "corporate") {
                return "支払期限間近・重要顧客リマインダー";
              } else {
                return "支払期限間近・リマインダー";
              }
            } else {
              return "支払期限間近";
            }
          } else {
            return "支払期限間近・通常";
          }
        } else if (daysUntilDue <= 7) {
          return "支払期限1週間以内";
        } else {
          return "支払期限まで余裕あり";
        }
      }
    }
  }

  shouldSendReminder(invoice: Invoice): boolean {
    if (!invoice.isPaid) {
      const today = new Date();
      const dueDate = new Date(invoice.dueDate);
      if (today < dueDate) {
        const daysUntilDue = Math.floor(
          (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (daysUntilDue <= 7) {
          if (invoice.customer) {
            if (invoice.customer.type === "corporate") {
              if (invoice.amount > 50000) {
                if (
                  invoice.customer.membershipLevel === "platinum" ||
                  invoice.customer.membershipLevel === "gold"
                ) {
                  if (invoice.customer.creditRating >= 70) {
                    return true;
                  } else {
                    return false;
                  }
                } else {
                  return true;
                }
              } else {
                return false;
              }
            } else {
              if (invoice.amount > 10000) {
                return true;
              } else {
                return false;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else {
        return true;
      }
    } else {
      return false;
    }
  }
}
