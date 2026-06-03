import { SMB_OFFERING } from "../data/offeringContent";
import { TransformationOfferingPage } from "./TransformationOfferingPage";

export function AiForSmbsPage() {
  return <TransformationOfferingPage offering={SMB_OFFERING} variant="smb" />;
}
