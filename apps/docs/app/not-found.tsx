import React from 'react';
import { SpecimenShell } from '@/components/specimen/SpecimenShell';
import { NotFoundExperience } from '@/components/shell/NotFoundExperience';

export default function NotFound() {
  return (
    <SpecimenShell active="specimen">
      <NotFoundExperience />
    </SpecimenShell>
  );
}
