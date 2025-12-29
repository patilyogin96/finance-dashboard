export interface IFeatureFlag {
    DASHBOARD_ENABLED: boolean;
    STOCKS_ENABLED: boolean;
    CRYPTO_ENABLED: boolean;
    SETTINGS_ENABLED: boolean;
    EXPENSES_ENABLED:boolean;
    [key: string]: boolean

}


export const defaultFlags: IFeatureFlag = {
    DASHBOARD_ENABLED: true,
    STOCKS_ENABLED: true,
    CRYPTO_ENABLED: false,
    EXPENSES_ENABLED:true,
    SETTINGS_ENABLED: false
} 