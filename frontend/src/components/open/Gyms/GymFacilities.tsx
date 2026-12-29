import { type GymFrontendGet } from '@strength-inventory/schemas/frontend';

function NumberValue ({ label, count }: { label: string, count: number }) {
  return (
    <li className='flex justify-between gap-2'>
      <span className=''>{label}</span>
      <span>{count}</span>
    </li>
  );
}

function BooleanValue ({ label, bool }: { label: string, bool: boolean }) {
  return (
    <li className='flex justify-between gap-2'>
      <span className='flex'>{label}</span>
      {bool
        ? 'yes'
        : 'no'}
    </li>
  );
}

export default function GymFacilities ({ gym }: { gym: GymFrontendGet }) {
  return (
    <div
      id={`${gym.id}-facilities`}
      className='flex flex-col border-x border-b px-2 py-3 text-sm'
    >
      <h4 className='sr-only'>facilities at {gym.name}</h4>
      <div className='flex gap-3 justify-evenly'>
        <ul className='flex flex-1 flex-col max-w-50'>
          <NumberValue label='squat positions' count={gym.squatPositions} />
          <NumberValue label='bench presses' count={gym.benchPresses} />
          <NumberValue label='smiths' count={gym.smiths} />
          <NumberValue label='strength machines' count={gym.strengthMachines} />
          <NumberValue
            label='adjustable cable stations'
            count={gym.adjustableCableStations}
          />
          <NumberValue
            label='fixed cable stations' count={gym.fixedCableStations}
          />
          <NumberValue label='trap bars' count={gym.trapBars} />
          <NumberValue label='cardio machines' count={gym.cardioMachines} />
        </ul>
        <ul className='flex flex-1 flex-col max-w-50'>
          <BooleanValue label='very light plates' bool={gym.veryLightPlates} />
          <BooleanValue label='group classes' bool={gym.groupClasses} />
          <BooleanValue
            label='built-in locks in lockers'
            bool={gym.builtInLocksInLockers}
          />
          <BooleanValue label='coffee' bool={gym.coffee} />
          <BooleanValue label='snacks' bool={gym.snacks} />
          <BooleanValue label='massage chair' bool={gym.massageChair} />
        </ul>
      </div>
    </div>
  );
}
