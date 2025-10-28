import Link from "next/link";
import ThemeButton from "../ThemeButton";

export const Header = () => {
    return (
        <header className="border-secondaryBlack flex h-16 items-center justify-between border-b-2 bg-background px-4 md:h-20 md:px-8">
            <Link 
            href={"/"}
            className="text-2xl font-bold text-primary-foreground hover:cursor-pointer md:text-3xl"
            >
                <h1 className="text-2xl font-bold text-primary">Next.js + tRPC</h1>
            </Link>
            <ThemeButton />
        </header>
    )
}