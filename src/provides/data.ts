import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";
import subject from "../mock/subjects.ts"

export const dataProvider: DataProvider = {
    getList: async <TData extends BaseRecord = BaseRecord>({ resource }
        : GetListParams): Promise<GetListResponse<TData>> => {
            if (resource !== "subjects") {
                return {
                    data: [] as TData[],
                    total: 0
                }
            }

            return {
                data: subject as unknown as TData[],
                total: subject.length,
            }
        },

    getOne: async () => {throw new Error("this function is not present in the mock")},
    create: async () => {throw new Error("this function is not present in the mock")},
    update: async () => {throw new Error("this function is not present in the mock")},
    deleteOne: async () => {throw new Error("this function is not present in the mock")},

    getApiUrl: () => '',
}