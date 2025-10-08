import { withAuth } from 'next-auth/middleware';

export default withAuth({
  pages: {
    signIn: '/login',
  },
});

export const config = {
  matcher: ['/dashboard/:path*', '/holdings/:path*', '/cash/:path*', '/events/:path*', '/deliveries/:path*', '/reports/:path*', '/admin/:path*'],
};
