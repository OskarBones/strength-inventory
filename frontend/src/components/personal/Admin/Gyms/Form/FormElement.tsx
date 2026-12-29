import { FaEye, FaRegAddressCard } from 'react-icons/fa6';
import { TbClock, TbClockFilled } from 'react-icons/tb';
import { BsPeople } from 'react-icons/bs';
import { CgGym } from 'react-icons/cg';

import OpeningHoursDayInput from './OpeningHoursDayInput';
import VisibleButton from '../../VisibleButton';

import type { CityFrontendGet, GymFrontendGet }
  from '@strength-inventory/schemas/frontend';

import {
  type District,
  LOCATION_MAX_LEN,
  STREET_NO_MAX_LEN
} from '@strength-inventory/schemas';

interface FormElementProps {
  dispatchAction: (payload: FormData) => void
  gym: {
    visible: boolean;
    name: string;
    chain: string;
    street: string;
    streetNumber: string;
    district: string;
    city: string;
    country: string;
    latitude: string;
    longitude: string;
    url: string;
    location: string;
    squatPositions: string,
    benchPresses: string,
    smiths: string,
    trapBars: string,
    strengthMachines: string,
    adjustableCableStations: string,
    fixedCableStations: string,
    veryLightPlates: boolean,
    cardioMachines: string,
    groupClasses: boolean,
    builtInLocksInLockers: boolean,
    coffee: boolean,
    snacks: boolean,
    massageChair: boolean,
    facilitiesVisible: boolean;
    membershipsVisible: boolean;
    openingHoursVisible: boolean;
    notes: string;
  },
  formMode: string,
  setGym: React.Dispatch<React.SetStateAction<{
    visible: boolean;
    name: string;
    chain: string;
    street: string;
    streetNumber: string;
    district: string;
    city: string;
    country: string;
    latitude: string;
    longitude: string;
    url: string;
    location: string;
    squatPositions: string,
    benchPresses: string,
    smiths: string,
    trapBars: string,
    strengthMachines: string,
    adjustableCableStations: string,
    fixedCableStations: string,
    veryLightPlates: boolean,
    cardioMachines: string,
    groupClasses: boolean,
    builtInLocksInLockers: boolean,
    coffee: boolean,
    snacks: boolean,
    massageChair: boolean,
    facilitiesVisible: boolean;
    membershipsVisible: boolean;
    openingHoursVisible: boolean;
    notes: string;
  }>>,
  cities: CityFrontendGet[],
  filteredDistricts: District[],
  iconMode: boolean,
  selectedGym: GymFrontendGet | undefined,
  setHoursChanged: React.Dispatch<React.SetStateAction<boolean>>,
  isPending: boolean
}

export default function FormElement (
  {
    dispatchAction,
    gym,
    formMode,
    setGym,
    cities,
    filteredDistricts,
    iconMode,
    selectedGym,
    setHoursChanged,
    isPending
  }: FormElementProps
) {
  return (
    <form
      action={dispatchAction}
      autoComplete='off'
      className='flex flex-col gap-4'
    >
      <div className='flex flex-col gap-1'>
        <VisibleButton
          visible={gym.visible}
          onClick={() => {
            setGym({ ...gym, visible: !gym.visible });
          }}
        />

        <div className='flex flex-col'>
          <label htmlFor='name'>name*</label>
          <input
            id='name'
            name='name'
            type='text'
            value={gym.name}
            required
            autoFocus={formMode === 'create'}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, name: event.target.value });
            }}
          />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='chain'>chain</label>
          <input
            id='chain'
            name='chain'
            type='text'
            value={gym.chain}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, chain: event.target.value });
            }}
          />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='city'>city*</label>
          <select
            id='city'
            name='city'
            value={gym.city}
            required
            className='form-input cursor-pointer'
            onChange={(event) => {
              const selectedCity = cities
                .find((city) => city.name === event.target.value);
              // truthy when the -- please select -- option is not selected
              if (selectedCity) {
                setGym({
                  ...gym,
                  city: event.target.value,
                  country: selectedCity.country,
                  district: ''
                });
              } else {
                setGym({
                  ...gym,
                  city: '',
                  country: '',
                  district: ''
                });
              }
            }}
          >
            <option value=''>-- please select a city --</option>
            {cities.map((city) => (
              <option key={city.id} value={city.name}>{city.name}</option>
            ))}
          </select>
        </div>

        <div className='flex flex-col'>
          <label htmlFor='district'>district*</label>
          <select
            id='district'
            name='district'
            value={gym.district}
            disabled={gym.city === ''}
            required
            className='form-input enabled:cursor-pointer'
            onChange={(event) => {
              setGym({ ...gym, district: event.target.value });
            }}
          >
            <option value=''>
              {gym.city
                ? '-- please select a district --'
                : '-- please select a city --'}
            </option>
            {filteredDistricts.map((district) => (
              <option key={district.name} value={district.name}>
                {district.name}
              </option>
            ))}
          </select>
        </div>

        <div className='flex flex-col'>
          <label htmlFor='street'>street*</label>
          <input
            id='street'
            name='street'
            type='text'
            value={gym.street}
            required
            maxLength={LOCATION_MAX_LEN}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, street: event.target.value });
            }}
          />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='streetNumber'>street number*</label>
          <input
            id='streetNumber'
            name='streetNumber'
            type='text'
            value={gym.streetNumber}
            required
            maxLength={STREET_NO_MAX_LEN}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, streetNumber: event.target.value });
            }}
          />
        </div>

        <div className='flex gap-3'>
          <div className='flex flex-col'>
            <label htmlFor='latitude'>latitude*</label>
            <input
              id='latitude'
              name='latitude'
              type='number'
              value={gym.latitude}
              placeholder='D.DDDDD'
              required
              min={-90}
              max={90}
              step={0.00001}
              className='form-input w-22'
              onChange={(event) => {
                setGym({ ...gym, latitude: event.target.value });
              }}
            />
          </div>

          <div className='flex flex-col'>
            <label htmlFor='longitude'>longitude*</label>
            <input
              id='longitude'
              name='longitude'
              type='number'
              value={gym.longitude}
              placeholder='D.DDDDD'
              required
              min={-180}
              max={180}
              step={0.00001}
              className='form-input w-22'
              onChange={(event) => {
                setGym({ ...gym, longitude: event.target.value });
              }}
            />
          </div>
        </div>

        <div className='flex flex-col'>
          <label htmlFor='url'>url</label>
          <input
            id='url'
            name='url'
            type='url'
            value={gym.url}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, url: event.target.value });
            }}
          />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='location'>location link</label>
          <input
            id='location'
            name='location'
            type='url'
            value={gym.location}
            required
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, location: event.target.value });
            }}
          />
        </div>

        <div className='flex flex-col'>
          <label htmlFor='notes'>notes</label>
          <textarea
            id='notes'
            name='notes'
            value={gym.notes}
            className='form-input'
            onChange={(event) => {
              setGym({ ...gym, notes: event.target.value });
            }}
          />
        </div>

        <p>* = required</p>
      </div>

      <div className='flex flex-col'>
        <h4 className='text-sm font-bold'>facilities</h4>

        <div className='flex'>
          <div className='flex flex-col gap-0.5 px-0.5 w-1/2'>
            <div className='flex gap-1 items-center'>
              <label
                htmlFor='squatPositions'
                className='facilities-label'
              >
                squat positions
              </label>
              <input
                id='squatPositions'
                name='squatPositions'
                type='number'
                value={gym.squatPositions}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, squatPositions: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='benchPresses'
                className='facilities-label'
              >
                bench presses
              </label>
              <input
                id='benchPresses'
                name='benchPresses'
                type='number'
                value={gym.benchPresses}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, benchPresses: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='smiths'
                className='facilities-label'
              >
                smiths
              </label>
              <input
                id='smiths'
                name='smiths'
                type='number'
                value={gym.smiths}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, smiths: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='trapBars'
                className='facilities-label'
              >
                trap bars
              </label>
              <input
                id='trapBars'
                name='trapBars'
                type='number'
                value={gym.trapBars}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, trapBars: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='strengthMachines'
                className='facilities-label'
              >
                strength machines
              </label>
              <input
                id='strengthMachines'
                name='strengthMachines'
                type='number'
                value={gym.strengthMachines}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, strengthMachines: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='adjustableCableStations'
                className='facilities-label'
              >
                adjustable cable stations
              </label>
              <input
                id='adjustableCableStations'
                name='adjustableCableStations'
                type='number'
                value={gym.adjustableCableStations}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({
                    ...gym,
                    adjustableCableStations: event.target.value
                  });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='fixedCableStations'
                className='facilities-label'
              >
                fixed cable stations
              </label>
              <input
                id='fixedCableStations'
                name='fixedCableStations'
                type='number'
                value={gym.fixedCableStations}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, fixedCableStations: event.target.value });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='cardioMachines'
                className='facilities-label'
              >
                cardio machines
              </label>
              <input
                id='cardioMachines'
                name='cardioMachines'
                type='number'
                value={gym.cardioMachines}
                min={0}
                step={1}
                className='form-input facilities-number-input'
                onChange={(event) => {
                  setGym({ ...gym, cardioMachines: event.target.value });
                }}
              />
            </div>
          </div>

          <div className='flex flex-col gap-0.5 px-0.5 w-1/2'>
            <div className='flex gap-1 items-center'>
              <label
                htmlFor='veryLightPlates'
                className='facilities-label'
              >
                very light plates
              </label>
              <input
                id='veryLightPlates'
                name='veryLightPlates'
                type='checkbox'
                value='veryLightPlates'
                checked={gym.veryLightPlates}
                onChange={() => {
                  setGym({ ...gym, veryLightPlates: !gym.veryLightPlates });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='groupClasses'
                className='facilities-label'
              >
                group classes
              </label>
              <input
                id='groupClasses'
                name='groupClasses'
                type='checkbox'
                value='groupClasses'
                checked={gym.groupClasses}
                onChange={() => {
                  setGym({ ...gym, groupClasses: !gym.groupClasses });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='builtInLocksInLockers'
                className='facilities-label'
              >
                built-in locks in lockers
              </label>
              <input
                id='builtInLocksInLockers'
                name='builtInLocksInLockers'
                type='checkbox'
                value='builtInLocksInLockers'
                checked={gym.builtInLocksInLockers}
                onChange={() => {
                  setGym({
                    ...gym,
                    builtInLocksInLockers: !gym.builtInLocksInLockers
                  });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='coffee'
                className='facilities-label'
              >
                coffee
              </label>
              <input
                id='coffee'
                name='coffee'
                type='checkbox'
                value='coffee'
                checked={gym.coffee}
                onChange={() => {
                  setGym({ ...gym, coffee: !gym.coffee });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='snacks'
                className='facilities-label'
              >
                snacks
              </label>
              <input
                id='snacks'
                name='snacks'
                type='checkbox'
                value='snacks'
                checked={gym.snacks}
                onChange={() => {
                  setGym({ ...gym, snacks: !gym.snacks });
                }}
              />
            </div>

            <div className='flex gap-1 items-center'>
              <label
                htmlFor='massageChair'
                className='facilities-label'
              >
                massage chair
              </label>
              <input
                id='massageChair'
                name='massageChair'
                type='checkbox'
                value='massageChair'
                checked={gym.massageChair}
                onChange={() => {
                  setGym({ ...gym, massageChair: !gym.massageChair });
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <h4>
          {iconMode
            ? <TbClockFilled className='text-xl' />
            : (
              <span className='text-sm font-bold'>
                regular opening hours
              </span>
            )}
        </h4>

        <div className='flex flex-col gap-1'>
          <h5>
            {iconMode
              ? <BsPeople className='text-base' />
              : 'everyone'}
          </h5>
          <div className='flex flex-col md:flex-row gap-1 md:gap-2.5'>
            <div className='flex flex-col gap-1'>
              <OpeningHoursDayInput
                group='everyone'
                day='MO'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='everyone'
                day='TU'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='everyone'
                day='WE'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='everyone'
                day='TH'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
            </div>
            <div className='flex flex-col justify-center gap-1'>
              <OpeningHoursDayInput
                group='everyone'
                day='FR'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='everyone'
                day='SA'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='everyone'
                day='SU'
                editedHours={selectedGym?.openingHoursEveryone}
                setHoursChanged={setHoursChanged}
              />
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-1'>
          <h5>
            {iconMode
              ? <FaRegAddressCard className='text-base' />
              : 'members'}
          </h5>
          <div className='flex flex-col md:flex-row gap-1 md:gap-2.5'>
            <div className='flex flex-col gap-1'>
              <OpeningHoursDayInput
                group='members'
                day='MO'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='members'
                day='TU'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='members'
                day='WE'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='members'
                day='TH'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
            </div>
            <div className='flex flex-col justify-center gap-1'>
              <OpeningHoursDayInput
                group='members'
                day='FR'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='members'
                day='SA'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
              <OpeningHoursDayInput
                group='members'
                day='SU'
                editedHours={selectedGym?.openingHoursMembers}
                setHoursChanged={setHoursChanged}
              />
            </div>
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-1'>
        <h4>
          {iconMode
            ? <FaEye className='text-xl' />
            : <span className='text-sm font-bold'>visibility toggles</span>}
        </h4>
        <div className='flex gap-1'>
          <label
            htmlFor='facilitiesVisible'
            hidden={formMode === 'create'}
          >
            {iconMode
              ? <span className='flex w-5 text-base'><CgGym /></span>
              : <span className='flex w-35'>facilities visible</span>}
          </label>
          <input
            id='facilitiesVisible'
            name='facilitiesVisible'
            type='checkbox'
            value='visible'
            checked={gym.facilitiesVisible}
            hidden={formMode === 'create'}
            onChange={() => {
              setGym({ ...gym, facilitiesVisible: !gym.facilitiesVisible });
            }}
          />
        </div>
        <div className='flex gap-1'>
          <label
            htmlFor='membershipsVisible'
            hidden={formMode === 'create'}
          >
            {iconMode
              ? (
                <span className='flex w-5 text-base'>
                  <FaRegAddressCard />
                </span>
              )
              : <span className='flex w-35'>memberships visible</span>}
          </label>
          <input
            id='membershipsVisible'
            name='membershipsVisible'
            type='checkbox'
            value='visible'
            checked={gym.membershipsVisible}
            hidden={formMode === 'create'}
            onChange={() => {
              setGym({
                ...gym,
                membershipsVisible: !gym.membershipsVisible
              });
            }}
          />
        </div>
        <div className='flex gap-1'>
          <label htmlFor='openingHoursVisible'>
            {iconMode
              ? <span className='flex w-5 text-base'><TbClock /></span>
              : <span className='flex w-35'>opening hours visible</span>}
          </label>
          <input
            id='openingHoursVisible'
            name='openingHoursVisible'
            type='checkbox'
            value='visible'
            checked={gym.openingHoursVisible}
            onChange={() => {
              setGym({
                ...gym,
                openingHoursVisible: !gym.openingHoursVisible
              });
            }}
          />
        </div>
      </div>
      {/* actual submit button below <OpeningHoursExceptions /> */}
      <input
        type='submit'
        id='submit-form'
        disabled={isPending}
        className='hidden'
      />
    </form>
  );
}
