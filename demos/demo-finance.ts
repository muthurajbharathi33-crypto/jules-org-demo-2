import { charge } from "../services/payment-service/charge.js";
import { refund } from "../services/refund-service/refund.js";
 
console.log("🔴 DEMO: Financial Mismatch");
console.log("Charged:", charge(100));
console.log("Refunded:", refund(100));
