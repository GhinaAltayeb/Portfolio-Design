import { NavLink } from "react-router-dom";

const links = [
    { label: "Home", href: "/" },
    { label: "About Me", href: "/about" },
    { label: "Contact", href: "/contact" },
]

export default function Navbar() {
    return (
        <>
            <nav
                className="px-12 md:px-24 py-6  bg-primary w-full h-[100px] inset-0 z-40 font-semibold
                        flex flex-wrap items-center justify-between border border-b-gray/10"
            >
                <NavLink
                    to="/"
                    className="text-gray text-medium font-bold capitalize  hover:text-secondary transition"
                >
                    SaulDesign
                </NavLink>
                <div className="flex items-center gap-12">
                    {links.map((link) => (
                        <NavLink
                            to={link.href}
                            key={link.href}
                            className="text-gray text-noraml font-normal capitalize  hover:text-secondary transition"
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </>
    );
}
