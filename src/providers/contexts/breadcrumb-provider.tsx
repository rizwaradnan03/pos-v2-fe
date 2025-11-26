import { BreadCrumbContext } from "@/contexts/breadcrumb-context";
import { useState } from "react"

interface BreadCrumbInterface {
    title: string;
    url: string
}

export const BreadCrumbProvider = ({ children }: { children: React.ReactNode }) => {
    const [lists, setLists] = useState<BreadCrumbInterface[]>([])

    return (
        <BreadCrumbContext.Provider value={{lists, setLists}}>
            {children}
        </BreadCrumbContext.Provider>
    )
}
