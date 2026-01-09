import { type CommonFilterType } from "@contants";

export type UserFilterType = CommonFilterType & {
    status: "ALL" | boolean
}