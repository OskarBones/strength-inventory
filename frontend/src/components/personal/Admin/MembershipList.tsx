// used by
// - Memberships/List
// - GymMemberships/List
// - GymMemberships/Form

import { use } from 'react';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FaRegAddressCard } from 'react-icons/fa6';
import { GiMeshNetwork } from 'react-icons/gi';
import { IoAddCircleOutline } from 'react-icons/io5';
import { MdOutlinePlaylistAddCheckCircle } from 'react-icons/md';

import { AuthContext, IconContext, NotificationDispatchContext }
  from '@/utils/contexts';
import { postGymMembership } from '@/utils/api';

import type { Membership } from '@strength-inventory/schemas';

interface MembershipListProps {
  adminMode: boolean
  memberships: Membership[]
  filterType: string
  setFormMode: React.Dispatch<React.SetStateAction<string>>
  highlightChainMemberships: boolean
  setSelectedMembershipId: React.Dispatch<React.SetStateAction<string>>
  addedMembershipIds: string[] | undefined
  gymId: string
}

export default function MembershipList ({
  /* adminMode === true when this component
  is being used by Memberships/List.
  Further below, adminMode is used to determine
  how to display memberships with visibility = false. */
  adminMode,
  memberships,
  filterType,
  setFormMode,
  highlightChainMemberships,
  setSelectedMembershipId,
  /* addedMembershipIds is only defined when this component
  is being used by GymMemberships/Form.
  In that case, chain memberships are being added
  to a gym, which explains the conditionals further below. */
  addedMembershipIds,
  /* gymId !== '' only when this component
  is being used by GymMemberships/Form. */
  gymId
}: MembershipListProps) {
  const auth = use(AuthContext);
  const iconMode = use(IconContext);
  const dispatch = use(NotificationDispatchContext);

  const queryClient = useQueryClient();

  const addToGymMutation = useMutation({
    mutationFn: ({ gymId, membershipId }:
      { gymId: string, membershipId: string }) =>
      postGymMembership({
        gymId: gymId,
        membershipId: membershipId,
        refresh: auth.refresh,
        logout: auth.logout
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries(
        { queryKey: ['gymMemberships', gymId] }
      );
      setFormMode('hidden');
      setTimeout(() => {
        dispatch({ type: 'success', message: 'membership added' });
      }, 150);
    }
  });

  if (memberships.length === 0) {
    return (
      <div className='min-w-full bg-background dark:bg-background-dark'>
        <p className='p-1 text-center'>
          the selected {filterType} does not have memberships
        </p>
        <hr />
        <button
          className='
            flex flex-col min-w-full p-1
            hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer'
          onClick={() => {
            setFormMode('create');
          }}
        >
          add new membership
        </button>
        <hr />
      </div>
    );
  }

  memberships.sort((a, b) => (a.name.toLowerCase() > b.name.toLowerCase()
    ? 1
    : -1));

  return (
    <ul
      className='flex-1 min-w-full'
    >
      <hr />
      {memberships.map((membership) => (
        <li
          key={membership.id}
          hidden={!adminMode && !membership.visible}
          className='flex flex-col min-w-full'
        >
          <button
            disabled={addedMembershipIds?.includes(membership.id)}
            className={`
              flex gap-1 min-w-full p-1 cursor-pointer
              enabled:hover:bg-gray-300 enabled:dark:hover:bg-gray-600
              disabled:cursor-default
              ${!membership.visible
          ? `bg-red-300 dark:bg-red-700
            enabled:hover:bg-red enabled:dark:hover:bg-red-dark`
          : ''
        }`}
            onClick={() => {
              if (!addedMembershipIds) {
                setFormMode('edit');
                setSelectedMembershipId(membership.id);
              } else {
                addToGymMutation
                  .mutate({ gymId: gymId, membershipId: membership.id });
              }
            }}
          >
            {addedMembershipIds?.includes(membership.id)
              ? (
                <MdOutlinePlaylistAddCheckCircle
                  className='
                    self-center text-green-dark dark:text-green text-4xl'
                />
              )
              : null}

            {highlightChainMemberships && membership.chain
              ? (
                <GiMeshNetwork
                  className='
                    self-center text-green-dark dark:text-green text-4xl'
                />
              )
              : null}

            <div className='flex flex-col'>
              <h3 className='flex truncate'>{membership.name}</h3>
              <div className='flex text-xs'>
                <div className='flex w-32'>
                  <span className='flex mr-1'>
                    {membership.feeCurrency} {membership.membershipFee}
                  </span>
                  {!membership.visits
                    ? membership.validity > 1
                      ? (
                        <span>
                          / {membership.validity} {membership.validityUnit}s
                        </span>
                      )
                      : (
                        <span>
                          / {membership.validity} {membership.validityUnit}
                        </span>
                      )
                    : membership.visits > 1
                      ? (
                        <span>
                          / {membership.visits} visits
                        </span>
                      )
                      : (
                        <span>
                          / {membership.visits} visit
                        </span>
                      )}
                </div>

                {!membership.visits
                  ? membership.commitment
                    ? membership.commitment > 1
                      ? (
                        <span className='flex truncate'>
                          {/* eslint-disable-next-line @stylistic/max-len */}
                          commitment: {membership.commitment} {membership.commitmentUnit}s
                        </span>
                      )
                      : (
                        <span className='flex truncate'>
                          {/* eslint-disable-next-line @stylistic/max-len */}
                          commitment: {membership.commitment} {membership.commitmentUnit}
                        </span>
                      )
                    : null
                  : membership.validity > 1
                    ? (
                      <span>
                        {/* eslint-disable-next-line @stylistic/max-len */}
                        validity: {membership.validity} {membership.validityUnit}s
                      </span>
                    )
                    : (
                      <span>
                        {/* eslint-disable-next-line @stylistic/max-len */}
                        validity: {membership.validity} {membership.validityUnit}
                      </span>
                    )}
              </div>
            </div>
          </button>
          <hr />
        </li>
      ))}

      {addedMembershipIds === undefined
        ? (
          <li>
            <button
              className='
                flex flex-col min-w-full p-1
                hover:bg-gray-300 dark:hover:bg-gray-600 cursor-pointer'
              onClick={() => {
                setSelectedMembershipId('');
                setFormMode('create');
              }}
            >
              {iconMode
                ? (
                  <span className='flex justify-center gap-1 text-2xl'>
                    <IoAddCircleOutline /> <FaRegAddressCard />
                  </span>
                )
                : 'add new membership'}
            </button>
            <hr />
          </li>
        )
        : null}
    </ul>
  );
}
