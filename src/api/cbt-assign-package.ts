import { errorApiFunction } from "@/lib/error"
import { ApiManager } from "./api-manager"
import { manageCbtAssignPackage } from "@/interfaces/dto/cbt-assign-package.dto"

export const FetchFindManyCbtAssignPackageByCbtBatchId = async ({cbtBatchId}: {cbtBatchId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-assign-package/find-many-by-batch-id/${cbtBatchId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const FetchFindManyCbtAssignPackageForManagePurpose = async ({cbtBatchId}: {cbtBatchId: string}) => {
    try {
        const fetch = await ApiManager(`/cbt-assign-package/find-many-for-manage-purpose/${cbtBatchId}`)

        return fetch.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}

export const ManageCbtAssignPackage = async ({cbtBatchId, data}: {cbtBatchId: string, data: manageCbtAssignPackage[]}) => {
    try {
        const manage = await ApiManager(`/cbt-assign-package/manage-many/${cbtBatchId}`, {
            method: 'PATCH',
            data: data
        })

        return manage.data
    } catch (error) {
        errorApiFunction({error: error})
    }
}