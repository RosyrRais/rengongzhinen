import { useState, useEffect } from 'react';

const host = '/go/api';

export interface UserInfo {
  username: string;
  email: string;
  phone: string;
  realName: string;
  department: string;
  position: string;
  birthday: string;
  gender: 'male' | 'female' | 'other';
  bio: string;
}

export const useProfile = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${host}/user-info/1`);
      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }
      const data = JSON.parse((await response.json()).data);
      console.log('===data===', data);
      setUserInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return { userInfo, loading, error, refetch: fetchProfile };
};

export const useUpdateProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = async (userInfo: Partial<UserInfo>) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${host}/user-info/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: JSON.stringify(userInfo) }),
      });
      if (!response.ok) {
        throw new Error('Failed to update profile');
      }
      const data = await response.json();
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateProfile, loading, error };
};
