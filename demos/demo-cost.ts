import { lambda } from "../infra/aws/lambda.js";
import { msk } from "../infra/eventing/msk.js";
 
console.log("🔴 DEMO: Cloud Cost Waste");
console.log("Lambda:", lambda);
console.log("MSK:", msk);
