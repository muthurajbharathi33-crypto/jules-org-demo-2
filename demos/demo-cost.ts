import { lambda } from "../infra/aws/lambda";
import { msk } from "../infra/eventing/msk";
 
console.log("🔴 DEMO: Cloud Cost Waste");
console.log("Lambda:", lambda);
console.log("MSK:", msk);
