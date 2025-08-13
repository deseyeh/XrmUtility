/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { IInputs } from "./generated/ManifestTypes"


/**
 * entityId and recordId are the same. they are just used separately in naming.
 * entityId is for entityrecord, while recordId is for custom 
 * I intentionally retain this to maintain Microsoft's navigateTo parameter
 */
 export interface navigateProps {
        id?: number
        label?: string
        entityName?: string
        action: "openForm" | "custom" | "openUrl"|"entityrecord" | "entitylist" | "webresource" |"dashboard",
        pageType?: "entityrecord" | "entitylist" | "webresource" |"custom" |"dashboard" 
        recordId?: string
        entityId?: string
        url?: string
        formId?: string
        useQuickCreateForm?: boolean
        windowPosition?: 1 | 2 | undefined
        height?: number
        width?: number
        title?: string
        target?: 1 | 2
        customPageName?: string
        viewId?: string
        viewType?: "savedquery" | "userquery"
        dashboardId?: string
    }
 
 
 
   export const handleNavigation = async (
    selectedItem: navigateProps,
    context: ComponentFramework.Context<IInputs>,
    id?: number,
   ): Promise<string> => {
    
        console.log(id + " selected ", selectedItem);
        const {
            action, entityName, formId, useQuickCreateForm, windowPosition,
            height, width, title, url, target, customPageName, recordId, entityId,
            viewId, viewType, dashboardId
        } = selectedItem;

       
        const navigationOption = { target: target, height: height, width: width, position: windowPosition, title: title };

    try {
        switch (action) {
            case "openForm": {
                const formDetail = await context.navigation.openForm({
                    entityName: entityName ?? "",
                    formId,
                    height,
                    width,
                    useQuickCreateForm,
                    windowPosition
                });
                return formDetail?.savedEntityReference?.length > 0
                    ? JSON.stringify(formDetail.savedEntityReference[0])
                    : "openForm: No form detail or form exited";
            }
            case "openUrl":
                 
                context.navigation.openUrl(url!);
                return "URL opened";
            
            case "custom":
                await Xrm.Navigation.navigateTo(
                    { pageType: "custom", name: customPageName ?? " ", entityName, recordId },
                    { ...navigationOption, target: target ?? 1 }
                );
                return "Success";
            case "entityrecord": {
                console.log("entityrecord: ", entityName, entityId);
                const formDetail = await Xrm.Navigation.navigateTo(
                    { pageType: "entityrecord", entityName: entityName ?? "", entityId: entityId, formId },
                    { ...navigationOption, target: target ?? 1 }
                );
                return formDetail?.savedEntityReference?.length > 0
                    ? JSON.stringify(formDetail.savedEntityReference[0])
                    : "entityrecord: No form detail or form exited";
            }
            case "entitylist":
                await Xrm.Navigation.navigateTo(
                    { pageType: "entitylist", entityName: entityName ?? "", viewId, viewType: viewType ?? undefined },
                    { ...navigationOption, target: target ?? 1 }
                );
                return "Success";
            case "dashboard":
                await Xrm.Navigation.navigateTo(
                    { pageType: "dashboard", dashboardId: dashboardId ?? "" },
                    { ...navigationOption, target: target ?? 1 }
                );
                return "Success";
            default:
                return "Unknown action";
        }
    } catch (error) {
        console.error("Navigation Error:", error);
        return `Error: ${(error as Error).message}`;
    }
};
