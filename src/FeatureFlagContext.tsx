import {  createContext, useContext } from "react";
import { defaultFlags, type IFeatureFlag } from "./lib/featureFlag";

const FeatureFlagContext = createContext<IFeatureFlag>(defaultFlags)


export const FeatureFlagContextProvider = ({children}:{children: React.ReactNode })=>{
 const flags:IFeatureFlag = defaultFlags

    return(
        <FeatureFlagContext.Provider value={flags}>
            {children}
        </FeatureFlagContext.Provider>
    )

}
export const useFeatureFlags = () => useContext(FeatureFlagContext);

