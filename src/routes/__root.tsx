import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const RootLayout = () => {
  return <>
  <div>
    <Link to='/'>
     Home
    </Link>
    <Link to='/films'>
     Films
    </Link>
  </div>
  <hr/>
  <Outlet/>
  <TanStackRouterDevtools />
  </>;
};

export const Route = createRootRoute({ component: RootLayout })
