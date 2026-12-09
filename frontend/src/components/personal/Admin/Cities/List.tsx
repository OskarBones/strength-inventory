import { type RefObject, use, useEffect, useRef, useState } from 'react';

import { TbEdit, TbPlus, TbTrashX } from 'react-icons/tb';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FaRegClone } from 'react-icons/fa6';

import { AuthContext, IconContext, NotificationDispatchContext }
  from '@/utils/contexts';
import { deleteCity } from '@/utils/api';

import { type CityFrontendGet } from '@strength-inventory/schemas/frontend';

interface ListProps {
  scrollTopRef: RefObject<number>
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
  cities: CityFrontendGet[]
  selectedCityId: string
  setSelectedCityId: React.Dispatch<React.SetStateAction<string>>
  setFormMode: React.Dispatch<React.SetStateAction<string>>
}

export default function List ({
  scrollTopRef,
  search,
  setSearch,
  cities,
  selectedCityId,
  setSelectedCityId,
  setFormMode
}: ListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  // reference [2]
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = scrollTopRef.current;
    }
  });

  const auth = use(AuthContext);
  const iconMode = use(IconContext);
  const dispatch = use(NotificationDispatchContext);

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      deleteCity({ id: id, refresh: auth.refresh, logout: auth.logout }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['cities'] });
      setSelectedCityId('');
      dispatch({ type: 'success', message: 'city deleted' });
    }
  });

  // used to manage the enablement of the delete button
  const [selectedCityDistricts, setSelectedCityDistricts] = useState(
    cities.find((city) => city.id === selectedCityId)?.districts
  );

  let filteredCities: CityFrontendGet[] = cities;
  if (search) {
    filteredCities = cities.filter((city) => {
      return (
        city.name.toLowerCase().includes(search.toLowerCase())
        || city.id === selectedCityId);
    });
  }

  return (
    <div className='flex flex-1 flex-col gap-1 rounded-sm overflow-y-scroll'>
      {/* Due to the need to disable the delete button,
      ListSearchAndButtons component is not used here
      unlike in the other similar admin lists.
      However, aside from the button behavior,
      this part of the code remains a clone of ListSearchAndButtons. */}
      <input
        type='text'
        value={search}
        placeholder='name'
        autoFocus
        autoComplete='off'
        className='rounded-sm bg-background dark:bg-background-dark pl-1'
        onChange={(event) => {
          setSearch(event.target.value);
        }}
      />
      <div className='flex gap-1 justify-around'>
        <button
          className='list-button'
          onClick={() => {
            setSelectedCityId('');
            setFormMode('create');
          }}
        >
          {iconMode
            ? <TbPlus className='text-xl md:text-2xl' />
            : 'create'}
        </button>
        <button
          disabled={!selectedCityId}
          className='list-button'
          onClick={() => {
            setFormMode('create');
          }}
        >
          {iconMode
            ? <FaRegClone className='my-0.5 text-base md:text-xl' />
            : 'clone'}
        </button>
        <button
          disabled={!selectedCityId}
          className='list-button'
          onClick={() => {
            setFormMode('edit');
          }}
        >
          {iconMode
            ? <TbEdit className='text-xl md:text-2xl' />
            : 'edit'}
        </button>
        <button
          disabled={!selectedCityId
            || !selectedCityDistricts || selectedCityDistricts.length > 0}
          className='list-button'
          onClick={() => {
            deleteMutation.mutate(selectedCityId);
          }}
        >
          {iconMode
            ? <TbTrashX className='text-xl md:text-2xl' />
            : 'delete'}
        </button>
      </div>

      <div className='flex gap-5 ml-1'>
        <p className='flex gap-1 items-center text-sm'>
          <span
            className='flex rounded-sm bg-red-300 dark:bg-red-700 w-4 h-4'
          /> hidden
        </p>
      </div>

      <div
        ref={listRef}
        className='
          flex flex-1 bg-background dark:bg-background-dark
          overflow-y-scroll'
        onScroll={(event) => {
          scrollTopRef.current = event.currentTarget.scrollTop;
        }}
      >
        <ul className='flex flex-col w-full text-sm'>
          {filteredCities.map((city) => (
            <li key={city.id}>
              <button
                aria-pressed={city.id === selectedCityId}
                className={`
                  flex justify-between px-1 w-full
                  aria-pressed:bg-gray-300 dark:aria-pressed:bg-gray-600
                  aria-pressed:font-semibold
                  ${!city.visible
              ? `bg-red-300 dark:bg-red-700
        aria-pressed:bg-red dark:aria-pressed:bg-red-dark`
              : ''
            }`}
                onClick={() => {
                  setSelectedCityId(city.id);
                  setSelectedCityDistricts(city.districts);
                }}
                onDoubleClick={() => {
                  setSelectedCityId(city.id);
                  setFormMode('edit');
                }}
              >
                <p className='flex-1 min-w-0 truncate text-left'>
                  {city.name}
                </p>
                <p className='w-25 text-end'>
                  ({city.districts.length} districts)
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
