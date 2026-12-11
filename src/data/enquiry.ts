export function kenyaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone:"Africa/Nairobi", year:"numeric",month:"2-digit",day:"2-digit" }).formatToParts(now);
  const part = (type:string) => parts.find(p=>p.type===type)?.value || "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}
export function validDate(value:string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0,10) === value;
}
export function validStay(checkIn:string,checkOut:string,today:string) {
  return validDate(checkIn) && validDate(checkOut) && checkIn >= today && checkOut > checkIn;
}
export function nextDay(value:string) { if (!validDate(value)) return ""; const date=new Date(value+"T00:00:00Z"); date.setUTCDate(date.getUTCDate()+1); return date.toISOString().slice(0,10); }
export function guestCount(value:string, fallback:number, min:number) { if (!/^\d+$/.test(value)) return fallback; const n=Number(value); return Number.isSafeInteger(n)&&n>=min&&n<=100?n:fallback; }
