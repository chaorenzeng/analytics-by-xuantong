declare class EasAnalyticsAPI {
    constructor(param: object)
    init():void
    track(eventName:string, attributes:object, time:any, callback:any):void
    userSet(attributes:object, time:any, callback:any):void
    userSetOnce(attributes:object, time:any, callback:any):void
    userAdd(attributes:object, time:any, callback:any):void
    userAppend(attributes:object, time:any, callback:any):void
    userUniqAppend(attributes:object, time:any, callback:any):void
    userUnset(attribute:object | string, time:any, callback:any):void
    setOpenid(openid:string):void
    setVisitor(visitor:string):void
    setLogStatus(status:boolean):void
    login(account:string):void
    logout():void
    setSuperProperties(props:object):void
    getTime(callback:any):void
    getAttrInfo(callback:any):void
    getRegion():string
    getFid():string
    trackPayEvent(eas_pay_amount:number, eas_original_amount:number,eas_sku:string,eas_pay_type:string, eas_orderid:string, eas_order_type:number, eas_pay_reason:string, eas_pay_method:string, eas_pay_status:number, props:object, time:any, callback:any):void
    trackAdLoadEvent(eas_ad_union_type:string, eas_ad_placement_id:string, eas_ad_source_id:string, eas_ad_type:string, eas_advertiser_type:string, time:any, callback:any):void
    trackAdShowEvent(eas_ad_union_type:string, eas_ad_placement_id:string, eas_ad_source_id:string, eas_ad_type:string, eas_advertiser_type:string, eas_ad_ecpm:number, eas_ad_currency:string, time:any, callback:any):void
    trackAdClickEvent(eas_ad_union_type:string, eas_ad_placement_id:string, eas_ad_source_id:string, eas_ad_type:string, eas_advertiser_type:string, eas_ad_ecpm:number, eas_ad_currency:string, time:any, callback:any):void
    trackAdPlayStartEvent(eas_ad_union_type:string, eas_ad_placement_id:string, eas_ad_source_id:string, eas_ad_type:string, eas_advertiser_type:string, eas_ad_ecpm:number, eas_ad_currency:string, time:any, callback:any):void
    trackAdPlayEndEvent(eas_ad_union_type:string, eas_ad_placement_id:string, eas_ad_source_id:string, eas_ad_type:string, eas_advertiser_type:string, eas_ad_ecpm:number, eas_ad_currency:string, eas_ad_duration:number, eas_ad_isplayover:boolean, time:any, callback:any):void
    trackABtestPath(path:string, attributes:object, time:any, callback:any):void
}
