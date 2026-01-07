import { emitOrder } from "../services/order-service/emit.js";
import { consume } from "../services/analytics-service/consume.js";
 
console.log("🔴 DEMO: Contract Drift");
const event = emitOrder();
console.log("Event:", event);
console.log("Analytics revenue:", consume(event));
