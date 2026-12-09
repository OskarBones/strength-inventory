import { type RefObject, useEffect, useRef } from 'react';

import { FaStoreSlash } from 'react-icons/fa6';
import { LuEqualApproximately } from 'react-icons/lu';
import { type UseMutationOptions } from '@tanstack/react-query';

import ListSearchAndButtons from '../ListSearchAndButtons';

import { type Equipment } from '@strength-inventory/schemas';

interface ListProps {
  scrollTopRef: RefObject<number>
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
  equipment: Equipment[] | undefined
  selectedPieceId: string
  setSelectedPieceId: React.Dispatch<React.SetStateAction<string>>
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
  equipment,
  selectedPieceId,
  setSelectedPieceId,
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

  let filteredEquipment: {
    id: string,
    visible: boolean,
    name: string,
    generic: boolean,
    outOfProduction: boolean
  }[] | undefined = equipment;
  if (search !== '' && equipment) {
    filteredEquipment = equipment.filter((piece) => {
      return (
        piece.name.toLowerCase().includes(search.toLowerCase())
        || piece.subcategory.toLowerCase().includes(search.toLowerCase())
        || piece.manufacturer.toLowerCase().includes(search.toLowerCase()));
    }).map(({ id, visible, name, generic, outOfProduction }) => {
      return {
        id: id,
        visible: visible,
        name: name,
        generic: generic,
        outOfProduction: outOfProduction
      };
    })
      .sort((a, b) => (a.name.toLowerCase() > b.name.toLowerCase()
        ? 1
        : -1));
  }

  return (
    <div className='flex flex-1 flex-col gap-1 rounded-sm overflow-y-scroll'>
      <ListSearchAndButtons
        searchPlaceholder='name, subcategory or manufacturer'
        search={search}
        setSearch={setSearch}
        selectedItemId={selectedPieceId}
        setSelectedItemId={setSelectedPieceId}
        setFormMode={setFormMode}
        deleteMutationOptions={deleteMutationOptions}
      />

      <div className='flex gap-5 ml-1'>
        <p className='flex gap-1 items-center text-sm'>
          <span
            className='flex rounded-sm bg-red-300 dark:bg-red-700 w-4 h-4'
          /> hidden
        </p>
        <p className='flex gap-1 items-center text-sm'>
          <FaStoreSlash /> out of production
        </p>
        <p className='flex gap-1 items-center text-sm'>
          <LuEqualApproximately /> generic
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
        {filteredEquipment && filteredEquipment.length > 0
          ? (
            <ul className='min-w-full text-sm'>
              {filteredEquipment.map((piece) => (
                <li key={piece.id}>
                  <button
                    aria-pressed={piece.id === selectedPieceId}
                    className={`
                      flex items-center gap-1
                      px-1 min-w-full whitespace-nowrap
                      aria-pressed:bg-gray-300 dark:aria-pressed:bg-gray-600
                      aria-pressed:font-semibold
                      ${!piece.visible
                  ? `bg-red-300 dark:bg-red-700
                    aria-pressed:bg-red dark:aria-pressed:bg-red-dark`
                  : ''
                }`}
                    onClick={() => {
                      setSelectedPieceId(piece.id);
                    }}
                    onDoubleClick={() => {
                      setSelectedPieceId(piece.id);
                      setFormMode('edit');
                    }}
                  >
                    <p className='flex gap-1 w-10'>
                      <span className='flex justify-center w-1/2'>
                        {piece.outOfProduction
                          ? <FaStoreSlash />
                          : null}
                      </span>
                      <span className='flex justify-center w-1/2'>
                        {piece.generic
                          ? <LuEqualApproximately />
                          : null}
                      </span>
                    </p>
                    <p>{piece.name}</p>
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
