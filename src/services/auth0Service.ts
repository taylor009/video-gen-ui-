import { api } from '@/utils/axiosHelperFunction.ts';
import { handleApiError } from '@/utils/axiosHelperFunction.ts';

// Function to get organizations
interface OrganizationData {
  name: string;
}

export const createOrganization = async (name: string) => {
  const data: OrganizationData = { name };
  try {
    const response = await api.post('/organizations', data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getOrganizations = async () => {
  try {
    const response = await api.get('/organizations');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteOrganization = async (orgId: string) => {
  try {
    const response = await api.delete(`/organizations/${orgId}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateOrganization = async (orgId: string, data: object) => {
  try {
    const response = await api.patch(`/organizations/${orgId}`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const sendInvitation = async (orgId: string, data: object) => {
  try {
    const response = await api.post(`/organizations/${orgId}/invitation`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export interface PostMembersRequest {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any | any;
  /**
   * List of user IDs to add to the organization as members.
   *
   */
  members: Array<string>;
}

export const addMember = async (orgId: string, data: PostMembersRequest) => {
  try {
    const response = await api.post(`/organizations/${orgId}/members`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteMember = async (orgId: string, userId: string) => {
  try {
    const response = await api.delete(`/organizations/${orgId}/members`, {
      data: { userId },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getMembers = async (orgId: string) => {
  try {
    const response = await api.get(`/organizations/${orgId}/members`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const addMemberRole = async (organizationId: string, roleId: string) => {
  try {
    const response = await api.post(
      `/organizations/${organizationId}/memberRoles`,
      roleId,
    );
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteMemberRole = async (organizationId: string) => {
  try {
    const response = await api.delete(
      `/organizations/${organizationId}/memberRoles`,
    );
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getAllUsers = async () => {
  try {
    const response = await api.get('/users/getAll');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateUser = async (id: string, data: object) => {
  try {
    const decodedUserId = decodeURIComponent(id);
    console.log('Decoded User ID:', decodedUserId);

    const response = await api.patch(`/users/${decodedUserId}`, data);
    return response.data;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Failed to update user:',
      error.response?.data || error.message,
    );
    handleApiError(error);
    throw error; // Re-throw the error after handling it
  }
};

export const getUserOrganizations = async (userId: string) => {
  try {
    const response = await api.get(`/users/${userId}/organizations`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteUser = async (userId: string) => {
  try {
    const response = await api.delete(`/users/${userId}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};
