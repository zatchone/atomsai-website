import { ENTERPRISE_OFFERING } from "../data/offeringContent";
import { TransformationOfferingPage } from "./TransformationOfferingPage";

export function AiForEnterprisesPage() {
  return <TransformationOfferingPage offering={ENTERPRISE_OFFERING} variant="enterprise" />;
}
