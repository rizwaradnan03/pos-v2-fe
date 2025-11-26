import { LoadingStateTable } from "@/components/state/loading-state"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useEffect, useState } from "react"

export const DynamicTablePagination = ({
    header,
    data,
    isLoading,
    caption,
    actions
}: {
    header: { key: string, title: string }[],
    data: Record<string, any>[],
    isLoading: boolean,
    caption?: string,
    actions?: {type: "function" | "children", funcs?: () => void, children?: (row: Record<string, any>, mappedProps: Record<string, any>) => React.ReactNode, params: {key: string, props: string}[]}[]
}) => {
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [totalPage, setTotalPage] = useState<number>(1)
    const rowsPerPage = 3

    const getNestedValue = (obj: any, path: string) => {
        return path.split(".").reduce((acc, key) => acc?.[key], obj)
    }

    useEffect(() => {
        setTotalPage(Math.ceil(data.length / rowsPerPage))
        setCurrentPage(1)
    }, [data])

    const startIndex = (currentPage - 1) * rowsPerPage
    const paginatedData = data.slice(startIndex, startIndex + rowsPerPage)

    return (
        <>
            <Table>
                {caption && (
                    <TableCaption>{caption}</TableCaption>
                )}
                <TableHeader>
                    <TableRow>
                        <TableHead>No</TableHead>
                        {header.map((h, index) => (
                            <TableHead key={index}>{h.title}</TableHead>
                        ))}
                        <TableHead>Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {!isLoading ? (
                        paginatedData.length > 0 ? (
                            paginatedData.map((row, indexD) => (
                                <TableRow key={indexD}>
                                    <TableCell>{startIndex + indexD + 1}</TableCell>
                                    {header.map((h, indexH) => (
                                        <TableCell key={indexH}>
                                            {getNestedValue(row, h.key) ?? "-"}
                                        </TableCell>
                                    ))}
                                    {actions && (
                                        actions.map((act, indexOfAct) => {
                                            const mappedProps = act.params.reduce((acc, p) => {
                                                acc[p.props] = getNestedValue(row, p.key)
                                                return acc
                                            }, {} as Record<string, any>)

                                            return (
                                                <TableCell key={indexOfAct}>
                                                    {act.type === "children" && act.children ? act.children(row, mappedProps) : null}
                                                </TableCell>
                                            )
                                        })
                                    )}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={actions ? (header.length + 2) : (header.length + 1)}
                                    className="text-center"
                                >
                                    Tidak ada data
                                </TableCell>
                            </TableRow>
                        )
                    ) : (
                        <LoadingStateTable />
                    )}
                </TableBody>
            </Table>

            <div className="flex items-center justify-between mt-4">
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                >
                    Prev
                </button>
                <span>
                    Page {currentPage} of {totalPage}
                </span>
                <button
                    className="px-3 py-1 border rounded disabled:opacity-50"
                    disabled={currentPage === totalPage}
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPage))}
                >
                    Next
                </button>
            </div>
        </>
    )
}
