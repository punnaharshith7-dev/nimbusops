export const PROVIDERS=['AWS','Azure','GCP'];
export const STATUSES=['Active','Stopped','Warning'];
export const allowedFields=['name','provider','service','region','status','monthlyCost'];
export function validateResource(input,{partial=false}={}){
 if(!input||typeof input!=='object'||Array.isArray(input))return {error:'Expected a JSON object'};
 const unknown=Object.keys(input).filter(k=>!allowedFields.includes(k));
 if(unknown.length)return {error:'Unknown fields: '+unknown.join(', ')};
 if(!partial&&['name','provider','service','region','monthlyCost'].some(k=>input[k]===undefined))return {error:'Missing required fields'};
 if(partial&&!Object.keys(input).length)return {error:'Provide at least one field'};
 const value={};
 for(const k of ['name','service','region'])if(input[k]!==undefined){
  if(typeof input[k]!=='string'||!input[k].trim()||input[k].trim().length>100)return {error:k+' must be 1–100 characters'};
  value[k]=input[k].trim();
 }
 if(input.provider!==undefined){if(!PROVIDERS.includes(input.provider))return {error:'Invalid provider'};value.provider=input.provider}
 if(input.status!==undefined){if(!STATUSES.includes(input.status))return {error:'Invalid status'};value.status=input.status}
 if(input.monthlyCost!==undefined){if(typeof input.monthlyCost!=='number'||!Number.isFinite(input.monthlyCost)||input.monthlyCost<0||input.monthlyCost>1000000000)return {error:'monthlyCost must be a nonnegative finite number'};value.monthlyCost=input.monthlyCost}
 return {value};
}
