import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { authApi } from '../api/auth.api';
import { tokenStore } from '../store/token.store';

/**
 * Route guard for /admin/* pages. Requires a logged-in user whose `role`
 * is "admin". Fails closed: if the backend hasn't started returning a
 * `role` field yet (it doesn't, as of this base project), every user is
 * treated as non-admin and redirected away — nobody gets in by accident.
 *
 * NOTE for the backend teammate: `/auth/me` needs to include `role` on
 * the User model for this guard to actually let an admin account through.
 */
export const AdminRoute = ({ children }: { children: React.ReactElement }) => {
  const [status, setStatus] = useState<'checking' | 'allowed' | 'denied'>('checking');
  const token = tokenStore.get();

  useEffect(() => {
    if (!token) {
      setStatus('denied');
      return;
    }
    authApi
      .getMe()
      .then((res) => {
        setStatus(res.data?.role === 'admin' ? 'allowed' : 'denied');
      })
      .catch(() => setStatus('denied'));
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;
  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Đang kiểm tra quyền truy cập…
      </div>
    );
  }
  if (status === 'denied') return <Navigate to="/" replace />;
  return children;
};
