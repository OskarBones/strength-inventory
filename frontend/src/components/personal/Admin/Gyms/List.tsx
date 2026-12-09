import { type RefObject, useEffect, useRef } from 'react';

import { type UseMutationOptions } from '@tanstack/react-query';

import ListSearchAndButtons from '../ListSearchAndButtons';

interface ListProps {
  scrollTopRef: RefObject<number>
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
  data: { id: string, visible: boolean, name: string }[] | undefined
  selectedGymId: string
  setSelectedGymId: React.Dispatch<React.SetStateAction<string>>
  setFormMode: React.Dispatch<React.SetStateAction<string>>
  deleteMutationOptions: Omit<
    UseMutationOptions<void, Error, string>,
    'mutationKey'
  >
}

export default function List ({
  scrollTopRef,
  search,
  setSearch,
  data,
  selectedGymId,
  setSelectedGymId,
  setFormMode,
  deleteMutationOptions
}: ListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  // reference [2]
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = scrollTopRef.current;
    }
  });

  let filteredGyms: {
    id: string,
    visible: boolean,
    name: string
  }[] | undefined = data;
  if (search !== '' && data) {
    filteredGyms = data.filter((gym) => {
      return (
        gym.name.toLowerCase().includes(search.toLowerCase())
        || gym.id === selectedGymId);
    })
      .sort((a, b) => (a.name.toLowerCase() > b.name.toLowerCase()
        ? 1
        : -1));
  }

  return (
    <div className='flex flex-1 flex-col gap-1 rounded-sm overflow-y-scroll'>
      <ListSearchAndButtons
        searchPlaceholder='name'
        search={search}
        setSearch={setSearch}
        selectedItemId={selectedGymId}
        setSelectedItemId={setSelectedGymId}
        setFormMode={setFormMode}
        deleteMutationOptions={deleteMutationOptions}
      />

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
          overflow-y-scroll overflow-x-scroll'
        onScroll={(event) => {
          scrollTopRef.current = event.currentTarget.scrollTop;
        }}
      >
        {filteredGyms && filteredGyms.length > 0
          ? (
            <ul className='min-w-full text-sm'>
              {filteredGyms.map((gym) => (
                <li key={gym.id}>
                  <button
                    aria-pressed={gym.id === selectedGymId}
                    className={`
                      flex px-1 min-w-full whitespace-nowrap
                      aria-pressed:bg-gray-300 dark:aria-pressed:bg-gray-600
                      aria-pressed:font-semibold
                      ${!gym.visible
                  ? `bg-red-300 dark:bg-red-700
                    aria-pressed:bg-red dark:aria-pressed:bg-red-dark`
                  : ''
                }`}
                    onClick={() => {
                      setSelectedGymId(gym.id);
                    }}
                    onDoubleClick={() => {
                      setSelectedGymId(gym.id);
                      setFormMode('edit');
                    }}
                  >
                    <p>{gym.name}</p>
                  </button>
                </li>
              ))}
            </ul>
          )
          : (
            <ul className='text-sm'>
              <li className='px-1'>no search results</li>
            </ul>
          )}
      </div>
    </div>
  );
}
