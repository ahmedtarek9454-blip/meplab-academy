/** wa.me digits for a saved phone (Egyptian 01… → 201…); null when it cannot be a full number */
export function waDigits(phone?: string | null): string | null {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('01') && d.length === 11) d = '2' + d;
  if (/^1[0125]\d{8}$/.test(d)) d = '20' + d;
  return d.length >= 10 && !d.startsWith('0') ? d : null;
}

export const FILES_PAGE = 'https://meplab.net/monthly-project/files';

/** the message Hamada sends from his own WhatsApp to everyone who holds a seat */
export const SEAT_MESSAGE = `أهلا يا هندسة مكانك اتحجز في مشروع غرفة طلمبات الحريق
ده لينك المشروع ${FILES_PAGE}
ادخل بنفس الحساب اللي حجزت بيه ولو وقفت في حاجة ابعتلي`;
