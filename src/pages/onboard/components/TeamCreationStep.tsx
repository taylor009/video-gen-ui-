import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { PostMembersRequest } from '@/services/auth0Service.ts';
import { UserProfile } from '@auth0/nextjs-auth0/client';

interface TeamCreationStepProps {
  teamName: string;
  setTeamName: (value: string) => void;
  nextStep: () => void;
  createOrganization: (name: string) => Promise<{ id: string }>;
  addMember: (orgId: string, data: PostMembersRequest) => Promise<void>;
  updateUser: (userId: string, data: object) => Promise<void>;
  user: UserProfile | undefined;
}

const TeamCreationStep: React.FC<TeamCreationStepProps> = ({
  teamName,
  setTeamName,
  nextStep,
  createOrganization,
  addMember,
  updateUser,
  user,
}) => {
  const [loading, setLoading] = useState(false);
  const [orgId, setOrgId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTeamName(teamName.toLowerCase());
  }, [teamName, setTeamName]);

  const handleCreateOrganization = async () => {
    if (!user || !user.sub) {
      console.error(
        'User is not defined or does not have a valid sub property',
      );
      setError('User is not defined or does not have a valid sub property');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const organizationResponse = await createOrganization(teamName);
      const currentOrgId = organizationResponse.id;
      setOrgId(currentOrgId);
      await handleAddMember(currentOrgId, teamName);
    } catch (error) {
      console.error('Failed to create organization', error);
      setError('Failed to create organization. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (
    currentOrgId: string,
    currentOrgName: string,
  ) => {
    if (!user || !user.sub) {
      console.error(
        'User is not defined or does not have a valid sub property',
      );
      setError('User is not defined or does not have a valid sub property');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const postData: PostMembersRequest = {
        members: [user.sub],
      };

      await addMember(currentOrgId, postData);

      const updatedUser = {
        user_metadata: {
          organizationId: currentOrgId,
          organizationName: currentOrgName,
        },
      };

      try {
        await updateUser(user.sub, updatedUser);
      } catch (updateError) {
        console.error('Failed to update user', updateError);
        // Handle update user failure gracefully without blocking the next step
      }

      nextStep();
    } catch (error) {
      console.error('Failed to add members', error);
      setError('Failed to add members. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='space-y-6'>
      <h1
        className='text-4xl font-bold text-center mb-4'
        style={{ color: 'var(--foreground-color)' }}
      >
        Create Your Team
      </h1>
      <input
        className='w-full p-3 text-lg border-gray-300 rounded-md backdrop-blur-md'
        placeholder='Team Name'
        value={teamName}
        style={{
          color: 'var(--foreground-color)',
          backgroundColor: 'var(--background-color)',
        }}
        onChange={(e) => setTeamName(e.target.value.toLowerCase())}
      />
      {error && <p className='text-red-500'>{error}</p>}
      <button
        className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-full'
        onClick={
          orgId
            ? () => handleAddMember(orgId, teamName)
            : handleCreateOrganization
        }
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Next'}
      </button>
      {error && orgId && (
        <button
          className='px-6 py-3 bg-gradient-to-r from-teal-500 to-green-400 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 w-full mt-2'
          onClick={() => handleAddMember(orgId, teamName)}
        >
          Retry Adding Members
        </button>
      )}
    </div>
  );
};

TeamCreationStep.propTypes = {
  teamName: PropTypes.string.isRequired,
  setTeamName: PropTypes.func.isRequired,
  nextStep: PropTypes.func.isRequired,
  createOrganization: PropTypes.func.isRequired,
  addMember: PropTypes.func.isRequired,
  updateUser: PropTypes.func.isRequired,
  user: PropTypes.shape({
    sub: PropTypes.string,
  }),
};

export default TeamCreationStep;
