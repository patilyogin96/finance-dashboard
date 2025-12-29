import { Navigate } from "react-router-dom"
import { useFeatureFlags } from "./FeatureFlagContext"
import type { JSX } from "react"

type Props = {
    flag: string,
    element: JSX.Element,
    fallback?: string
}
const FeatureRouteProtector = ({ flag, element, fallback = "/" }: Props) => {
      const flags = useFeatureFlags(); 

    if (!flags[flag]) {
        return <Navigate to={fallback} replace />

    }
    return element
}

export default FeatureRouteProtector