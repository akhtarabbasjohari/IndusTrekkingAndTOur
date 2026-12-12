import 'server-only';
export async function recordNotificationObservation(s:{rpc:(name:string,args:{p_kind:string;p_count:number})=>PromiseLike<unknown>},kind:'search'|'analytics'|'groq_test',count:0|1){try{await s.rpc('indus_notification_observe',{p_kind:kind,p_count:count});}catch{/* Do not disrupt a working integration. */}}
