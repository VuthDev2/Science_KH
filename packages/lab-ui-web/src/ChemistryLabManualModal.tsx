// Thin compatibility wrapper delegating to SubjectLabManualModal
import type { LabLocale } from "@lab-core/types";
import { SubjectLabManualModal } from "./SubjectLabManualModal";

export function ChemistryLabManualModal({
  isOpen,
  onClose,
  locale,
}: {
  isOpen: boolean;
  onClose: () => void;
  locale: LabLocale;
}) {
  return (
    <SubjectLabManualModal
      subject="chemistry"
      isOpen={isOpen}
      onClose={onClose}
      locale={locale}
    />
  );
}
