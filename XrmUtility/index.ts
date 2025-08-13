import { IInputs, IOutputs } from "./generated/ManifestTypes";

import * as React from "react";
import UtilityToggle, { UtilityToggleProps } from "./UtilityToggle";
import { handleNavigation, navigateProps } from "./navigationUtils";

export class XrmUtility implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;

    private context: ComponentFramework.Context<IInputs>;
    private _outputValue: string;
    private _utlityOption: string;
    private _currentToggle: boolean;
    private _navigateProps: navigateProps;

    /**
     * Empty constructor.
     */
    constructor() {
        // Empty
    }

    /**
     * Used to initialize the control instance. Controls can kick off remote server calls and other initialization actions here.
     * Data-set values are not initialized here, use updateView.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to property names defined in the manifest, as well as utility functions.
     * @param notifyOutputChanged A callback method to alert the framework that the control has new outputs ready to be retrieved asynchronously.
     * @param state A piece of data that persists in one session for a single user. Can be set at any point in a controls life cycle by calling 'setControlState' in the Mode interface.
     */
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;

        // this._utlityOption = context.parameters.utlityOption?.raw ?? "appId"
        // this._outputValue = this.handleXrmUtility()
    }

    /**
     * Called when any value in the property bag has changed. This includes field values, data-sets, global values such as container height and width, offline status, control metadata values such as label, visible, etc.
     * @param context The entire property bag available to control via Context Object; It contains values as set up by the customizer mapped to names defined in the manifest, as well as utility functions
     * @returns ReactElement root react element for the control
     
     */
    private handleXrmUtility(): string {

    if (typeof Xrm !== "undefined") {
        const globalContext = Xrm.Utility.getGlobalContext();

        if (this._utlityOption === "getClientUrl") {
            return   globalContext.getCurrentAppUrl() 
        } else if (this._utlityOption === "appId") {
             return  globalContext.getCurrentAppUrl().split("=")[1]
        }  else if (this._utlityOption === "navigate") {
            return 
            if (this._navigateProps) {
                   
                handleNavigation(this._navigateProps, this.context)
                .then((e) => {
                        // console.log(e);
                        return e;  
                    }).catch((error) => {
                        console.error("Error in handleNavigation:", error);
                    })
             )
        }else 
            return "no Option satisified"
        
    } else {
        console.error("Xrm is not defined.");
        return "Xrm is not defined."; // Default message when Xrm is not available
        }
    }
    
    private navigate(): void{
        console.log("navigate called");
    }
    
     
     
    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {

        this._utlityOption = context.parameters.utlityOption?.raw ?? ""

        const props: UtilityToggleProps = {
            label: context.parameters.label?.raw ?? " ",
            toggleValue: context.parameters.toogle?.raw ?? false,
            onChange: (newToogle) => {  
                
                this._currentToggle = newToogle as boolean;
                this._outputValue = this.handleXrmUtility() 
                 console.log("this._outputValue :", this._outputValue   );  
                
                this.notifyOutputChanged();
            }
         };
        return React.createElement(
            UtilityToggle, props
         
        );
    }

    /**
     * It is called by the framework prior to a control receiving new data.
     * @returns an object based on nomenclature defined in manifest, expecting object[s] for property marked as "bound" or "output"
     */
    public getOutputs(): IOutputs {
        return {
            OutputValue: this._outputValue,
            toogle: this._currentToggle
            
         };
    }

    /**
     * Called when the control is to be removed from the DOM tree. Controls should use this call for cleanup.
     * i.e. cancelling any pending remote calls, removing listeners, etc.
     */
    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
