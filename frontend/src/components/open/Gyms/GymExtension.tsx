import GymFacilities from './GymFacilities';
import GymMemberships from './GymMemberships/Index';
import GymOpeningHours from './GymOpeningHours/Index';

import type { GymFrontendGet } from '@strength-inventory/schemas/frontend';

interface GymEntryExtensionProps {
  activeExtension: string | null
  gym: GymFrontendGet
}

export default function GymExtension (
  { activeExtension, gym }: GymEntryExtensionProps
) {
  if (!activeExtension) {
    return null;
  }

  if (activeExtension === 'facilities') {
    return (
      <GymFacilities gym={gym} />
    );
  }

  if (activeExtension === 'memberships') {
    return (
      <GymMemberships gym={gym} />
    );
  }

  if (activeExtension === 'opening hours') {
    return (
      <GymOpeningHours gym={gym} />
    );
  }
}
