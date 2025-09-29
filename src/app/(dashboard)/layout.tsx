import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
    return (
        <div>
            <h1>topbar sidebar</h1>
            {children}
            <h2> bottom sidebar </h2>
        </div>
    )
}

export default Layout;
